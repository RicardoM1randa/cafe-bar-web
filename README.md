# Kafé Tule — Website (MVP)

Modern, warm editorial website for **Kafé Tule**, a specialty coffee shop & relaxed café-bar in El Salvador inspired by ancestral *tule* fibers woven into traditional *petates*.

## Architecture & Tech Stack

- **Framework:** [Astro](https://astro.build/) (`output: 'static'`) for fast, SEO-friendly static pages ready for Vercel, Netlify, or Cloudflare Pages.
- **Styling:** [Tailwind CSS v4](https://tailwindcss.com/) with custom brand color tokens (`#EFE8DA` warm cream, `#241C18` deep espresso, `#B85D3B` terracotta, `#1D3B5E` Salvadoran indigo) and subtle woven *petate* geometric SVG patterns.
- **Interactive Island (React):** Strictly one React island (`src/components/menu/LiveMenu.tsx`) dedicated to the real-time menu powered by Supabase Realtime.
- **Contact & DJ Applications:** Static HTML form with lightweight vanilla JS enhancement submitting to [Web3Forms](https://web3forms.com/), including an anti-spam honeypot and conditional fields for local DJs applying to Friday *Coffee & House* sessions.

## Project Structure

```text
├── public/
│   ├── favicon.svg              # Woven diamond brand icon
│   └── images/
│       ├── hero.jpg             # Hero editorial photo (replace with venue photo)
│       ├── craft.jpg            # Essence / tule & pour-over photo
│       └── evening.jpg          # Friday Coffee & House evening vibe photo
├── supabase/
│   ├── schema.sql               # menu_items table, trigger, RLS policies, Realtime setup
│   └── seed.sql                 # Initial USD menu items across all 3 categories
├── src/
│   ├── components/
│   │   ├── Header.astro
│   │   ├── Hero.astro
│   │   ├── EssenceSection.astro
│   │   ├── ScheduleSection.astro
│   │   ├── LocationSection.astro
│   │   ├── ContactSection.astro
│   │   ├── Footer.astro
│   │   ├── PetateDivider.astro
│   │   └── menu/
│   │       └── LiveMenu.tsx     # Sole React island (real-time menu)
│   ├── data/
│   │   ├── site.ts              # Centralized address, hours, links, and image paths
│   │   ├── schedule.ts          # Weekly Coffee & House + NFL/NBA lineup
│   │   └── fallbackMenu.ts      # Sample menu used when Supabase env vars are unset
│   ├── layouts/
│   │   └── Layout.astro
│   ├── lib/
│   │   └── supabase.ts          # Singleton browser client & row normalizer
│   ├── pages/
│   │   └── index.astro
│   ├── styles/
│   │   └── global.css
│   └── types/
│       └── menu.ts
└── .env.example
```

## Quick Start

1. **Install dependencies:**

   ```bash
   npm install
   ```

2. **Configure environment variables:**

   Copy `.env.example` to `.env` and fill in your public keys (both are optional during local preview — the site gracefully falls back to bundled sample data and form demo mode):

   ```bash
   cp .env.example .env
   ```

3. **Run locally:**

   ```bash
   npm run dev
   ```

4. **Build for static production:**

   ```bash
   npm run build
   npm run preview
   ```

## Setting Up the Real-Time Menu (Supabase)

1. Create a new Supabase project.
2. Open the **SQL Editor** and run [`supabase/schema.sql`](supabase/schema.sql).
   - Creates `public.menu_items` with USD pricing, optional JSONB `price_variants` (e.g. `8 oz / 12 oz` or `Copa / Botella`), `tags`, `is_available`, and `sort_order`.
   - Configures Row Level Security (RLS): public `SELECT` for `anon`, while `INSERT`, `UPDATE`, and `DELETE` require an `authenticated` user (ready for a Phase 2 `/admin` panel).
   - Enables `supabase_realtime` publication and `REPLICA IDENTITY FULL` on `public.menu_items`.
3. Optionally run [`supabase/seed.sql`](supabase/seed.sql) to populate initial sample items.
4. Copy your **Project URL** and **Anon Public Key** into `.env`:

   ```env
   PUBLIC_SUPABASE_URL=https://your-project-id.supabase.co
   PUBLIC_SUPABASE_ANON_KEY=your-public-anon-key
   ```

5. Edit prices or toggle `is_available` directly from the Supabase Table Editor — connected visitors will see updates live without refreshing.

## Setting Up the Contact & DJ Form (Web3Forms)

1. Request a free access key at [web3forms.com](https://web3forms.com/) using the inbox where you want to receive messages and DJ submissions.
2. Add it to `.env`:

   ```env
   PUBLIC_WEB3FORMS_ACCESS_KEY=your-web3forms-access-key
   ```

## Customizing Content & Images

- **Hours, address, maps, WhatsApp & Instagram:** Edit [`src/data/site.ts`](src/data/site.ts).
- **Weekly schedule (Coffee & House, NFL/NBA):** Edit [`src/data/schedule.ts`](src/data/schedule.ts).
- **Editorial photography:** Replace `public/images/hero.jpg`, `public/images/craft.jpg`, and `public/images/evening.jpg` with real venue photos using the same filenames (or update paths in `src/data/site.ts`).

## Deployment

Because Astro is configured with `output: 'static'`, you can deploy `dist/` to **Vercel**, **Netlify**, or **Cloudflare Pages**:

- **Build command:** `npm run build`
- **Output directory:** `dist`
- **Environment variables:** Set `PUBLIC_SUPABASE_URL`, `PUBLIC_SUPABASE_ANON_KEY`, and `PUBLIC_WEB3FORMS_ACCESS_KEY` in your hosting provider's dashboard.
