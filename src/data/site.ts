export interface OpeningHourEntry {
  days: string;
  hours: string;
  note: string;
}

/**
 * Centralized venue metadata for Kafé Tule.
 * Update address, map URLs, opening hours, social handles, and image paths here.
 */
export const SITE_CONFIG = {
  brandName: 'Kafé Tule',
  shortName: 'Tule',
  tagline: 'Café de especialidad de día, café-bar tejido a fuego lento de noche.',
  seoTitle: 'Kafé Tule — Café de Especialidad & Café-Bar en El Salvador',
  seoDescription:
    'Un café-bar contemporáneo en San Salvador inspirado en el tejido del tule y el petate. Café de especialidad, espacio tranquilo para trabajar, partidos de NFL/NBA y viernes de Coffee & House.',
  location: {
    neighborhood: 'Colonia San Benito',
    addressLine: 'Calle La Reforma #214, Local 3',
    cityCountry: 'San Salvador, El Salvador',
    parkingNote: 'Parqueo disponible frente al local y seguridad en zona.',
    wifiNote: 'Wi-Fi de alta velocidad y mesas con tomas de corriente durante el día.',
    googleMapsUrl: 'https://maps.google.com/?q=Colonia+San+Benito+San+Salvador+El+Salvador',
    wazeUrl: 'https://waze.com/ul?q=Colonia%20San%20Benito%20San%20Salvador',
  },
  contact: {
    email: 'hola@kafetule.sv',
    whatsappDisplay: '+503 7012-3456',
    whatsappUrl: 'https://wa.me/50370123456?text=Hola%20Kaf%C3%A9%20Tule%2C%20quisiera%20m%C3%A1s%20informaci%C3%B3n',
    instagramHandle: '@kafetule.sv',
    instagramUrl: 'https://instagram.com/kafetule.sv',
  },
  hours: [
    {
      days: 'Martes a Jueves',
      hours: '7:30 a. m. — 10:00 p. m.',
      note: 'Café y espacio de trabajo de día · Barra y NBA/NFL por la noche',
    },
    {
      days: 'Viernes',
      hours: '7:30 a. m. — 12:00 a. m.',
      note: 'Sesión en vivo «Coffee & House» desde las 6:30 p. m.',
    },
    {
      days: 'Sábados',
      hours: '8:30 a. m. — 11:30 p. m.',
      note: 'Brunch relajado, métodos filtrados y coctelería de tarde-noche',
    },
    {
      days: 'Domingos',
      hours: '8:30 a. m. — 8:00 p. m.',
      note: 'Café de domingo y tardes tranquilas de NFL en pantalla',
    },
    {
      days: 'Lunes',
      hours: 'Cerrado',
      note: 'Descanso del equipo y tueste semanal',
    },
  ] satisfies OpeningHourEntry[],
  images: {
    hero: '/images/hero.jpg',
    craft: '/images/craft.jpg',
    evening: '/images/evening.jpg',
  },
  navigation: [
    { label: 'Esencia', href: '#esencia' },
    { label: 'Menú en vivo', href: '#menu' },
    { label: 'Cartelera', href: '#cartelera' },
    { label: 'Visítanos', href: '#ubicacion' },
    { label: 'Contacto', href: '#contacto' },
  ],
} as const;
