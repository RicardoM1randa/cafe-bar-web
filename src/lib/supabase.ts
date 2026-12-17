import { createClient, type SupabaseClient } from '@supabase/supabase-js';
import type { MenuCategoryId, MenuItem, MenuItemRow, PriceVariant } from '../types/menu';

const VALID_CATEGORIES = new Set<MenuCategoryId>([
  'specialty_coffee',
  'bar_cocktails',
  'food_snacks',
]);

let cachedClient: SupabaseClient | null | undefined;

/**
 * Checks whether valid public Supabase credentials are configured in the build environment.
 */
export function isSupabaseConfigured(): boolean {
  const url = import.meta.env.PUBLIC_SUPABASE_URL?.trim();
  const anonKey = import.meta.env.PUBLIC_SUPABASE_ANON_KEY?.trim();

  if (!url || !anonKey) return false;
  if (url.includes('your-project-id') || anonKey.includes('your-public-anon-key')) {
    return false;
  }

  return url.startsWith('https://') || url.startsWith('http://');
}

/**
 * Lazily returns a singleton browser Supabase client, or null when running in fallback mode.
 */
export function getSupabaseClient(): SupabaseClient | null {
  if (cachedClient !== undefined) {
    return cachedClient;
  }

  if (!isSupabaseConfigured()) {
    cachedClient = null;
    return cachedClient;
  }

  cachedClient = createClient(
    import.meta.env.PUBLIC_SUPABASE_URL.trim(),
    import.meta.env.PUBLIC_SUPABASE_ANON_KEY.trim(),
    {
      auth: {
        persistSession: false,
        autoRefreshToken: false,
      },
    },
  );

  return cachedClient;
}

/**
 * Safely parses JSONB price variants coming from Supabase.
 */
function parsePriceVariants(raw: unknown): PriceVariant[] {
  if (!Array.isArray(raw)) return [];

  return raw
    .map((entry) => {
      if (!entry || typeof entry !== 'object') return null;
      const record = entry as Record<string, unknown>;
      const label = typeof record.label === 'string' ? record.label.trim() : '';
      const price = Number(record.price);

      if (!label || !Number.isFinite(price) || price < 0) return null;
      return { label, price };
    })
    .filter((variant): variant is PriceVariant => variant !== null);
}

/**
 * Normalizes a raw Supabase menu_items row into the frontend MenuItem shape.
 */
export function normalizeMenuItemRow(row: MenuItemRow): MenuItem | null {
  const category = row.category as MenuCategoryId;
  if (!VALID_CATEGORIES.has(category)) return null;

  const numericPrice = Number(row.price);
  const price = Number.isFinite(numericPrice) && numericPrice >= 0 ? numericPrice : 0;

  return {
    id: String(row.id),
    name: String(row.name ?? '').trim(),
    description: String(row.description ?? '').trim(),
    category,
    price,
    priceVariants: parsePriceVariants(row.price_variants),
    tags: Array.isArray(row.tags) ? row.tags.filter((tag): tag is string => typeof tag === 'string' && tag.trim().length > 0) : [],
    isAvailable: Boolean(row.is_available),
    sortOrder: typeof row.sort_order === 'number' && Number.isFinite(row.sort_order) ? row.sort_order : 0,
    updatedAt: row.updated_at ?? undefined,
  };
}

/**
 * Deterministic comparator matching the SQL index (sort_order ASC, name ASC).
 */
export function sortMenuItems(items: MenuItem[]): MenuItem[] {
  return [...items].sort((a, b) => {
    if (a.sortOrder !== b.sortOrder) {
      return a.sortOrder - b.sortOrder;
    }
    return a.name.localeCompare(b.name, 'es');
  });
}
