export type MenuCategoryId = 'specialty_coffee' | 'bar_cocktails' | 'food_snacks';

export interface PriceVariant {
  label: string;
  price: number;
}

export interface MenuItem {
  id: string;
  name: string;
  description: string;
  category: MenuCategoryId;
  price: number;
  priceVariants: PriceVariant[];
  tags: string[];
  isAvailable: boolean;
  sortOrder: number;
  updatedAt?: string;
}

/** Raw database shape matching public.menu_items in Supabase */
export interface MenuItemRow {
  id: string;
  name: string;
  description: string | null;
  category: string;
  price: number | string;
  price_variants: unknown;
  tags: string[] | null;
  is_available: boolean;
  sort_order: number | null;
  updated_at?: string | null;
}

export interface MenuCategoryMeta {
  id: MenuCategoryId;
  label: string;
  subtitle: string;
  scheduleHint: string;
}

export const MENU_CATEGORIES: MenuCategoryMeta[] = [
  {
    id: 'specialty_coffee',
    label: 'Café de especialidad',
    subtitle: 'Origen salvadoreño, métodos manuales y bebidas frías de barra.',
    scheduleHint: 'Todo el día',
  },
  {
    id: 'bar_cocktails',
    label: 'Bar y coctelería',
    subtitle: 'Cócteles de café, clásicos calmados, cervezas locales y vinos.',
    scheduleHint: 'Desde las 4:00 p. m.',
  },
  {
    id: 'food_snacks',
    label: 'Panadería, brunch y snacks',
    subtitle: 'Horneado de la mañana y platos ligeros para compartir en mesa.',
    scheduleHint: 'Hasta agotar existencias',
  },
];

export type LiveConnectionStatus = 'connecting' | 'live' | 'fallback' | 'error';
