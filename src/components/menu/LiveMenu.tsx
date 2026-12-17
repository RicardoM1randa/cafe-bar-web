import { useEffect, useMemo, useRef, useState } from 'react';
import { FALLBACK_MENU_ITEMS } from '../../data/fallbackMenu';
import {
  getSupabaseClient,
  normalizeMenuItemRow,
  sortMenuItems,
} from '../../lib/supabase';
import {
  MENU_CATEGORIES,
  type LiveConnectionStatus,
  type MenuCategoryId,
  type MenuItem,
  type MenuItemRow,
} from '../../types/menu';

const usdFormatter = new Intl.NumberFormat('en-US', {
  style: 'currency',
  currency: 'USD',
  minimumFractionDigits: 2,
});

function formatUsd(amount: number): string {
  return usdFormatter.format(amount);
}

/**
 * Single interactive React island for Kafé Tule's real-time menu.
 * Subscribes to Supabase Realtime changes on `public.menu_items` and falls back
 * gracefully to bundled sample items when credentials are not configured yet.
 */
export default function LiveMenu() {
  const [items, setItems] = useState<MenuItem[]>(() => sortMenuItems(FALLBACK_MENU_ITEMS));
  const [activeCategory, setActiveCategory] = useState<MenuCategoryId>('specialty_coffee');
  const [hideSoldOut, setHideSoldOut] = useState<boolean>(false);
  const [connectionStatus, setConnectionStatus] = useState<LiveConnectionStatus>('connecting');
  const [recentChangeId, setRecentChangeId] = useState<string | null>(null);
  const highlightTimeoutRef = useRef<number | null>(null);

  useEffect(() => {
    const supabase = getSupabaseClient();

    if (!supabase) {
      setConnectionStatus('fallback');
      return;
    }

    let isMounted = true;

    const triggerItemHighlight = (itemId: string) => {
      if (highlightTimeoutRef.current !== null) {
        window.clearTimeout(highlightTimeoutRef.current);
      }
      setRecentChangeId(itemId);
      highlightTimeoutRef.current = window.setTimeout(() => {
        setRecentChangeId(null);
      }, 2400);
    };

    async function fetchInitialMenu() {
      if (!supabase) return;

      const { data, error } = await supabase
        .from('menu_items')
        .select('id, name, description, category, price, price_variants, tags, is_available, sort_order, updated_at')
        .order('sort_order', { ascending: true })
        .order('name', { ascending: true });

      if (!isMounted) return;

      if (error || !data) {
        setConnectionStatus('error');
        return;
      }

      const normalized = (data as MenuItemRow[])
        .map(normalizeMenuItemRow)
        .filter((item): item is MenuItem => item !== null);

      if (normalized.length > 0) {
        setItems(sortMenuItems(normalized));
      }
    }

    fetchInitialMenu();

    const channel = supabase
      .channel('kafe-tule-menu-live')
      .on(
        'postgres_changes',
        { event: '*', schema: 'public', table: 'menu_items' },
        (payload) => {
          if (!isMounted) return;

          if (payload.eventType === 'DELETE') {
            const deletedId = String((payload.old as { id?: string })?.id ?? '');
            if (!deletedId) return;
            setItems((prev) => prev.filter((item) => item.id !== deletedId));
            return;
          }

          const incoming = normalizeMenuItemRow(payload.new as MenuItemRow);
          if (!incoming) return;

          setItems((prev) => {
            const exists = prev.some((item) => item.id === incoming.id);
            const next = exists
              ? prev.map((item) => (item.id === incoming.id ? incoming : item))
              : [...prev, incoming];
            return sortMenuItems(next);
          });

          triggerItemHighlight(incoming.id);
        },
      )
      .subscribe((status) => {
        if (!isMounted) return;
        if (status === 'SUBSCRIBED') {
          setConnectionStatus('live');
        } else if (status === 'CHANNEL_ERROR' || status === 'TIMED_OUT') {
          setConnectionStatus('error');
        }
      });

    return () => {
      isMounted = false;
      if (highlightTimeoutRef.current !== null) {
        window.clearTimeout(highlightTimeoutRef.current);
      }
      supabase.removeChannel(channel);
    };
  }, []);

  const currentCategoryMeta = useMemo(
    () => MENU_CATEGORIES.find((cat) => cat.id === activeCategory) ?? MENU_CATEGORIES[0],
    [activeCategory],
  );

  const categoryCounts = useMemo(() => {
    const counts: Record<MenuCategoryId, { total: number; available: number }> = {
      specialty_coffee: { total: 0, available: 0 },
      bar_cocktails: { total: 0, available: 0 },
      food_snacks: { total: 0, available: 0 },
    };

    for (const item of items) {
      counts[item.category].total += 1;
      if (item.isAvailable) {
        counts[item.category].available += 1;
      }
    }
    return counts;
  }, [items]);

  const visibleItems = useMemo(() => {
    return items.filter((item) => {
      if (item.category !== activeCategory) return false;
      if (hideSoldOut && !item.isAvailable) return false;
      return true;
    });
  }, [items, activeCategory, hideSoldOut]);

  const soldOutCountInCategory =
    categoryCounts[activeCategory].total - categoryCounts[activeCategory].available;

  const statusConfig: Record<
    LiveConnectionStatus,
    { label: string; dotClass: string; title: string }
  > = {
    live: {
      label: 'Menú en vivo',
      dotClass: 'bg-emerald-700',
      title: 'Conectado en tiempo real con la barra de Kafé Tule',
    },
    connecting: {
      label: 'Sincronizando...',
      dotClass: 'bg-amber-600',
      title: 'Conectando con la carta en tiempo real',
    },
    fallback: {
      label: 'Carta de muestra',
      dotClass: 'bg-terracotta',
      title: 'Mostrando menú de referencia. Configura Supabase en .env para activar tiempo real.',
    },
    error: {
      label: 'Carta en caché',
      dotClass: 'bg-terracotta',
      title: 'Mostrando carta local por interrupción temporal de red',
    },
  };

  const activeStatus = statusConfig[connectionStatus];

  return (
    <div className="rounded-2xl border border-espresso/14 bg-cream-soft shadow-[0_20px_50px_-34px_rgba(36,28,24,0.3)]">
      {/* Top Controls Bar */}
      <div className="flex flex-col gap-5 border-b border-espresso/12 px-5 py-6 sm:px-8 lg:flex-row lg:items-center lg:justify-between">
        <div
          role="tablist"
          aria-label="Categorías del menú"
          className="flex flex-wrap gap-2"
        >
          {MENU_CATEGORIES.map((category) => {
            const isSelected = category.id === activeCategory;
            const stats = categoryCounts[category.id];
            return (
              <button
                key={category.id}
                id={`menu-tab-${category.id}`}
                type="button"
                role="tab"
                aria-selected={isSelected}
                aria-controls={`menu-panel-${category.id}`}
                onClick={() => setActiveCategory(category.id)}
                className={[
                  'inline-flex cursor-pointer items-center gap-2 rounded-full px-4 py-2.5 text-sm font-medium transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-terracotta',
                  isSelected
                    ? 'bg-espresso text-cream shadow-xs'
                    : 'border border-espresso/15 bg-cream text-espresso/80 hover:border-espresso/35 hover:text-espresso',
                ].join(' ')}
              >
                <span>{category.label}</span>
                <span
                  className={[
                    'rounded-full px-1.5 py-0.5 text-[11px] tabular-nums',
                    isSelected ? 'bg-cream/15 text-cream/90' : 'bg-espresso/8 text-espresso-muted',
                  ].join(' ')}
                >
                  {stats.available}
                </span>
              </button>
            );
          })}
        </div>

        {/* Toggle + Live Status */}
        <div className="flex flex-wrap items-center justify-between gap-4 sm:justify-start lg:justify-end">
          <div
            className="inline-flex items-center gap-2 text-xs font-medium text-espresso-muted"
            title={activeStatus.title}
          >
            <span
              className={`h-2 w-2 rounded-full ${activeStatus.dotClass}`}
              aria-hidden="true"
            />
            <span id="live-menu-status">{activeStatus.label}</span>
          </div>

          <span className="hidden h-4 w-px bg-espresso/15 sm:inline-block" aria-hidden="true" />

          <button
            id="toggle-hide-sold-out"
            type="button"
            role="switch"
            aria-checked={hideSoldOut}
            onClick={() => setHideSoldOut((prev) => !prev)}
            className="inline-flex cursor-pointer items-center gap-2.5 text-xs font-semibold text-espresso transition-colors hover:text-terracotta focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-terracotta"
          >
            <span
              className={[
                'relative inline-flex h-5 w-9 shrink-0 items-center rounded-full transition-colors duration-200',
                hideSoldOut ? 'bg-terracotta' : 'bg-espresso/20',
              ].join(' ')}
              aria-hidden="true"
            >
              <span
                className={[
                  'inline-block h-3.5 w-3.5 transform rounded-full bg-cream-soft shadow-xs transition-transform duration-200',
                  hideSoldOut ? 'translate-x-4.5' : 'translate-x-1',
                ].join(' ')}
              />
            </span>
            <span>Ocultar agotados</span>
          </button>
        </div>
      </div>

      {/* Active Category Editorial Panel */}
      <div
        id={`menu-panel-${activeCategory}`}
        role="tabpanel"
        aria-labelledby={`menu-tab-${activeCategory}`}
        className="px-5 py-7 sm:px-8 sm:py-9"
      >
        <div className="flex flex-col justify-between gap-2 border-b border-espresso/15 pb-5 sm:flex-row sm:items-end">
          <div>
            <h3 className="font-serif text-2xl font-medium text-espresso sm:text-3xl">
              {currentCategoryMeta.label}
            </h3>
            <p className="mt-1 text-sm text-espresso-muted">
              {currentCategoryMeta.subtitle}
            </p>
          </div>
          <p className="text-xs font-semibold tracking-[0.14em] text-terracotta uppercase">
            {currentCategoryMeta.scheduleHint}
          </p>
        </div>

        {visibleItems.length === 0 ? (
          <div className="py-12 text-center">
            <p className="font-serif text-xl text-espresso">
              No hay productos disponibles en esta vista.
            </p>
            <p className="mt-2 text-sm text-espresso-muted">
              Desactiva el filtro «Ocultar agotados» para consultar toda la carta de esta sección.
            </p>
          </div>
        ) : (
          <ul className="mt-6 grid gap-x-12 gap-y-6 md:grid-cols-2">
            {visibleItems.map((item) => {
              const isHighlighted = recentChangeId === item.id;
              const hasVariants = item.priceVariants.length > 0;

              return (
                <li
                  key={item.id}
                  data-menu-item-id={item.id}
                  data-available={item.isAvailable ? 'true' : 'false'}
                  className={[
                    'flex flex-col justify-between border-b border-espresso/12 pb-5 transition-all duration-300',
                    !item.isAvailable ? 'opacity-55' : '',
                    isHighlighted ? 'rounded-lg bg-terracotta/10 px-3 pt-2 -mx-3' : '',
                  ].join(' ')}
                >
                  <div className="flex items-start justify-between gap-4">
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <h4 className="font-serif text-lg leading-snug font-medium text-espresso">
                          {item.name}
                        </h4>
                        {!item.isAvailable && (
                          <span className="inline-flex items-center rounded-full border border-terracotta/40 bg-terracotta/12 px-2.5 py-0.5 text-[11px] font-semibold tracking-wide text-terracotta-dark uppercase">
                            Agotado
                          </span>
                        )}
                      </div>

                      {item.description && (
                        <p className="mt-1.5 text-sm leading-relaxed text-espresso-muted">
                          {item.description}
                        </p>
                      )}

                      {item.tags.length > 0 && (
                        <div className="mt-2.5 flex flex-wrap gap-1.5">
                          {item.tags.map((tag) => (
                            <span
                              key={tag}
                              className="rounded-sm bg-espresso/6 px-2 py-0.5 text-[11px] font-medium text-espresso-muted"
                            >
                              {tag}
                            </span>
                          ))}
                        </div>
                      )}
                    </div>

                    {/* Price Column (Single USD or Multi-Variant) */}
                    <div className="shrink-0 text-right tabular-nums">
                      {hasVariants ? (
                        <div className="flex flex-col items-end gap-1">
                          {item.priceVariants.map((variant) => (
                            <div
                              key={variant.label}
                              className="flex items-baseline gap-1.5 text-sm"
                            >
                              <span className="text-[11px] font-medium tracking-wide text-espresso-muted uppercase">
                                {variant.label}
                              </span>
                              <span
                                className={[
                                  'font-semibold text-espresso',
                                  !item.isAvailable ? 'line-through decoration-espresso/40' : '',
                                ].join(' ')}
                              >
                                {formatUsd(variant.price)}
                              </span>
                            </div>
                          ))}
                        </div>
                      ) : (
                        <span
                          className={[
                            'font-serif text-lg font-medium text-espresso',
                            !item.isAvailable ? 'line-through decoration-espresso/40' : '',
                          ].join(' ')}
                        >
                          {formatUsd(item.price)}
                        </span>
                      )}
                    </div>
                  </div>
                </li>
              );
            })}
          </ul>
        )}

        {/* Editorial Menu Footnote */}
        <div className="mt-8 flex flex-col items-start justify-between gap-2 border-t border-espresso/10 pt-4 text-xs text-espresso-muted sm:flex-row sm:items-center">
          <p>
            Precios en dólares estadounidenses (USD). Pregunta en barra por leche de avena,
            deslactosada o granos invitados de temporada.
          </p>
          {soldOutCountInCategory > 0 && !hideSoldOut && (
            <p className="shrink-0 font-medium text-espresso/75">
              {soldOutCountInCategory === 1
                ? '1 producto agotado hoy en esta categoría'
                : `${soldOutCountInCategory} productos agotados hoy en esta categoría`}
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
