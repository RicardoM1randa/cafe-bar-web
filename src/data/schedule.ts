export type ScheduleTone = 'house' | 'sports' | 'coffee';

export interface WeeklyHighlight {
  id: string;
  dayLabel: string;
  timeRange: string;
  title: string;
  subtitle: string;
  description: string;
  badge: string;
  tone: ScheduleTone;
}

/**
 * Centralized weekly lineup for Kafé Tule.
 * Edit this file each week to update featured Friday DJs or NFL/NBA matchups.
 */
export const WEEKLY_SCHEDULE_META = {
  weekLabel: 'Programación de esta semana',
  headline: 'Tardes que se alargan sin prisa',
  intro:
    'Cuando baja el sol en San Salvador, las luces se suavizan. Pantallas discretas con buen sonido para disfrutar un juego sin gritos y viernes dedicados al house cálido en vivo.',
  featuredFriday: {
    label: 'Todos los viernes · 6:30 p. m. — 11:30 p. m.',
    title: 'Coffee & House Sessions',
    guestLine: 'Selección local en vinilo y digital: soulful, deep y organic house',
    description:
      'Nuestro ritual semanal para cerrar la semana entre espresso martinis, cold brew y sets cálidos de DJs salvadoreños. Entrada libre, volumen ideal para conversar y sentir el groove.',
    ctaLabel: '¿Eres DJ? Postúlate aquí',
    ctaHref: '#contacto?topic=dj',
  },
} as const;

export const WEEKLY_HIGHLIGHTS: WeeklyHighlight[] = [
  {
    id: 'wed-nba',
    dayLabel: 'Miércoles',
    timeRange: '7:00 p. m. — 10:00 p. m.',
    title: 'Noche de NBA en barra',
    subtitle: 'Doble cartelera en ambiente calmado',
    description:
      'Partidos seleccionados en pantalla con volumen balanceado, cerveza artesanal de barril y tablas para compartir sin el ruido de un sport bar tradicional.',
    badge: 'NBA',
    tone: 'sports',
  },
  {
    id: 'thu-nfl',
    dayLabel: 'Jueves',
    timeRange: '6:15 p. m. — 10:00 p. m.',
    title: 'Thursday Night & Coctelería',
    subtitle: 'NFL en vivo + barra de café y clásicos',
    description:
      'Acompaña el juego del jueves con un Carajillo de panela o nuestro Negroni ahumado en canela. Mesas amplias para venir en pareja o con amigos.',
    badge: 'NFL',
    tone: 'sports',
  },
  {
    id: 'fri-house',
    dayLabel: 'Viernes',
    timeRange: '6:30 p. m. — 11:30 p. m.',
    title: 'Coffee & House',
    subtitle: 'DJ invitado en cabina abierta',
    description:
      'House cálido, melódico y orgánico. Barra completa de espresso de noche, coctelería de autor y buena conversación hasta la medianoche.',
    badge: 'DJ en vivo',
    tone: 'house',
  },
  {
    id: 'sun-games',
    dayLabel: 'Domingo',
    timeRange: '12:00 m. — 7:30 p. m.',
    title: 'Domingo de Filtrados & NFL',
    subtitle: 'Tarde lenta de café de origen y partidos',
    description:
      'Empieza con un V60 de Pacamara y quédate para los juegos de la tarde. Ambiente familiar, café recién molido y panadería de la casa.',
    badge: 'NFL · Chill',
    tone: 'coffee',
  },
];
