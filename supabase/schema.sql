-- Kafé Tule — Real-Time Menu Schema & RLS Policies (Supabase / PostgreSQL)
-- Run this script in the Supabase SQL Editor before running supabase/seed.sql.
-- Prepared for Phase 2 /admin: public read-only access for anon, authenticated write access.

create extension if not exists pgcrypto;

-- 1. Main menu_items table
create table if not exists public.menu_items (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  description text not null default '',
  category text not null check (
    category in ('specialty_coffee', 'bar_cocktails', 'food_snacks')
  ),
  -- Base price in USD. Used when price_variants is null or empty.
  price numeric(6, 2) not null check (price >= 0),
  -- Optional JSON array of size/format price variants:
  -- e.g. [{"label": "8 oz", "price": 3.50}, {"label": "12 oz", "price": 4.25}]
  price_variants jsonb,
  -- Optional display tags in Spanish, e.g. {'Frío', 'Favorito', 'Sin cafeína'}
  tags text[] not null default '{}',
  is_available boolean not null default true,
  sort_order integer not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- Helpful composite index for ordered category queries
create index if not exists idx_menu_items_category_sort
  on public.menu_items (category, sort_order, name);

-- 2. Automatic updated_at trigger
create or replace function public.set_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

drop trigger if exists trg_menu_items_updated_at on public.menu_items;
create trigger trg_menu_items_updated_at
  before update on public.menu_items
  for each row
  execute function public.set_updated_at();

-- 3. Row Level Security (RLS)
alter table public.menu_items enable row level security;

-- Public visitors (anon) and authenticated users can read the menu
drop policy if exists "Public can read menu items" on public.menu_items;
create policy "Public can read menu items"
  on public.menu_items
  for select
  to anon, authenticated
  using (true);

-- Phase 2 /admin readiness: only authenticated staff users can create, edit, or delete items.
-- If you later add multi-role auth, tighten this check with auth.jwt() -> 'app_metadata' ->> 'role' = 'admin'.
drop policy if exists "Authenticated admins can insert menu items" on public.menu_items;
create policy "Authenticated admins can insert menu items"
  on public.menu_items
  for insert
  to authenticated
  with check (true);

drop policy if exists "Authenticated admins can update menu items" on public.menu_items;
create policy "Authenticated admins can update menu items"
  on public.menu_items
  for update
  to authenticated
  using (true)
  with check (true);

drop policy if exists "Authenticated admins can delete menu items" on public.menu_items;
create policy "Authenticated admins can delete menu items"
  on public.menu_items
  for delete
  to authenticated
  using (true);

-- 4. Enable Realtime broadcasts on menu_items
-- REPLICA IDENTITY FULL ensures DELETE and UPDATE payloads include full row context.
alter table public.menu_items replica identity full;

do $$
begin
  if not exists (
    select 1
    from pg_publication_tables
    where pubname = 'supabase_realtime'
      and schemaname = 'public'
      and tablename = 'menu_items'
  ) then
    alter publication supabase_realtime add table public.menu_items;
  end if;
end $$;
