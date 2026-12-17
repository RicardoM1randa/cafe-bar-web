import type { MenuItem } from '../types/menu';

/**
 * Sample menu catalog used automatically when Supabase credentials are not configured yet.
 * Mirrors supabase/seed.sql so local previews and live production stay consistent.
 */
export const FALLBACK_MENU_ITEMS: MenuItem[] = [
  // Specialty Coffee
  {
    id: 'coffee-1',
    name: 'Espresso de Altura (Apaneca)',
    description:
      'Extracción doble de Bourbon lavado de finca salvadoreña con notas de panela, cacao y mandarina.',
    category: 'specialty_coffee',
    price: 2.75,
    priceVariants: [],
    tags: ['Origen local'],
    isAvailable: true,
    sortOrder: 10,
  },
  {
    id: 'coffee-2',
    name: 'Cortado Tule',
    description:
      'Espresso doble equilibrado con leche vaporizada sedosa en proporción 1:1. Servido en cerámica artesanal.',
    category: 'specialty_coffee',
    price: 3.5,
    priceVariants: [],
    tags: ['Favorito'],
    isAvailable: true,
    sortOrder: 20,
  },
  {
    id: 'coffee-3',
    name: 'Latte de la Casa',
    description:
      'Espresso suave con microespuma aterciopelada. Disponible con leche entera, deslactosada o avena.',
    category: 'specialty_coffee',
    price: 3.75,
    priceVariants: [
      { label: '8 oz', price: 3.75 },
      { label: '12 oz', price: 4.5 },
    ],
    tags: ['Caliente o frío'],
    isAvailable: true,
    sortOrder: 30,
  },
  {
    id: 'coffee-4',
    name: 'Filtrado V60 — Pacamara Natural',
    description:
      'Método manual servido en jarra de vidrio. Perfil limpio con aroma floral, frutos rojos y final dulce.',
    category: 'specialty_coffee',
    price: 4.75,
    priceVariants: [],
    tags: ['Origen local', 'Método manual'],
    isAvailable: true,
    sortOrder: 40,
  },
  {
    id: 'coffee-5',
    name: 'Cold Brew de Naranja & Cardamomo',
    description:
      'Maceración lenta de 18 horas sobre hielo cristalino, infusionado con piel de naranja fresca y toque de cardamomo.',
    category: 'specialty_coffee',
    price: 4.25,
    priceVariants: [
      { label: '12 oz', price: 4.25 },
      { label: '16 oz', price: 5.0 },
    ],
    tags: ['Frío', 'Favorito'],
    isAvailable: true,
    sortOrder: 50,
  },
  {
    id: 'coffee-6',
    name: 'Espresso Tonic de Flor de Jamaica',
    description:
      'Agua tónica artesanal, reducción ligera de jamaica y shot de espresso frío servido al momento.',
    category: 'specialty_coffee',
    price: 4.5,
    priceVariants: [],
    tags: ['Frío'],
    isAvailable: true,
    sortOrder: 60,
  },
  {
    id: 'coffee-7',
    name: 'Matcha Ceremonial con Avena',
    description:
      'Matcha japonés batido a mano con leche de avena cremosa y un toque sutil de miel de abeja.',
    category: 'specialty_coffee',
    price: 4.75,
    priceVariants: [
      { label: '8 oz', price: 4.75 },
      { label: '12 oz', price: 5.5 },
    ],
    tags: ['Caliente o frío', 'Sin café'],
    isAvailable: false,
    sortOrder: 70,
  },

  // Bar & Cocktails
  {
    id: 'bar-1',
    name: 'Tule Espresso Martini',
    description:
      'Nuestro clásico de viernes: vodka infusionado en vainilla, licor de café artesanal y espresso recién extraído.',
    category: 'bar_cocktails',
    price: 9.0,
    priceVariants: [],
    tags: ['Favorito', 'Coffee & House'],
    isAvailable: true,
    sortOrder: 10,
  },
  {
    id: 'bar-2',
    name: 'Carajillo de Panela y Naranja',
    description:
      'Licor 43, espresso doble agitado en frío, sirope de atado de dulce y twist cítrico.',
    category: 'bar_cocktails',
    price: 8.5,
    priceVariants: [],
    tags: ['Frío'],
    isAvailable: true,
    sortOrder: 20,
  },
  {
    id: 'bar-3',
    name: 'Negroni Ahumado en Canela',
    description:
      'Gin botánico, vermut rojo y bitter italiano servidos sobre hielo tallado con aroma sutil de canela.',
    category: 'bar_cocktails',
    price: 9.5,
    priceVariants: [],
    tags: ['Clásico'],
    isAvailable: true,
    sortOrder: 30,
  },
  {
    id: 'bar-4',
    name: 'Añil Spritz',
    description:
      'Gin floral, infusión azul de clitoria ternatea, limón pérsico y prosecco seco. Inspirado en el índigo salvadoreño.',
    category: 'bar_cocktails',
    price: 8.75,
    priceVariants: [],
    tags: ['De la casa', 'Frío'],
    isAvailable: true,
    sortOrder: 40,
  },
  {
    id: 'bar-5',
    name: 'Cerveza Artesanal Local de Barril',
    description:
      'Rotación semanal de cervecerías independientes de El Salvador (Lager crujiente o Pale Ale cítrica).',
    category: 'bar_cocktails',
    price: 5.0,
    priceVariants: [
      { label: 'Pinta', price: 5.0 },
      { label: 'Jarra', price: 16.5 },
    ],
    tags: ['Origen local'],
    isAvailable: true,
    sortOrder: 50,
  },
  {
    id: 'bar-6',
    name: 'Vino de la Casa (Tinto o Blanco)',
    description:
      'Selección fresca y ligera para acompañar la tarde o un partido tranquilo en barra.',
    category: 'bar_cocktails',
    price: 7.0,
    priceVariants: [
      { label: 'Copa', price: 7.0 },
      { label: 'Botella', price: 28.0 },
    ],
    tags: ['Tarde / Noche'],
    isAvailable: true,
    sortOrder: 60,
  },
  {
    id: 'bar-7',
    name: 'Cold Brew Negroni (Sin Alcohol)',
    description:
      'Destilado botánico 0.0%, bitter sin alcohol y nuestro cold brew de la casa sobre hielo grande.',
    category: 'bar_cocktails',
    price: 6.25,
    priceVariants: [],
    tags: ['Sin alcohol', 'Frío'],
    isAvailable: false,
    sortOrder: 70,
  },

  // Bakery, Brunch & Snacks
  {
    id: 'food-1',
    name: 'Tostada de Masa Madre y Aguacate',
    description:
      'Pan campesino tostado en mantequilla, aguacate machacado con limón, rábano encurtido, semillas de pepitoria y aceite de oliva.',
    category: 'food_snacks',
    price: 6.75,
    priceVariants: [],
    tags: ['Vegetariano', 'Favorito'],
    isAvailable: true,
    sortOrder: 10,
  },
  {
    id: 'food-2',
    name: 'Sándwich Caliente de Loroco y Quesillo',
    description:
      'Pan brioche artesanal a la plancha con quesillo fundido, flor de loroco salteada y mantequilla de ajo.',
    category: 'food_snacks',
    price: 7.5,
    priceVariants: [],
    tags: ['Origen local'],
    isAvailable: true,
    sortOrder: 20,
  },
  {
    id: 'food-3',
    name: 'Croissant de Almendra y Café',
    description:
      'Hojaldre horneado cada mañana relleno de crema frangipane ligera y glaseado sutil de espresso.',
    category: 'food_snacks',
    price: 4.25,
    priceVariants: [],
    tags: ['Horneado diario'],
    isAvailable: true,
    sortOrder: 30,
  },
  {
    id: 'food-4',
    name: 'Pan de Plátano con Mantequilla de Panela',
    description:
      'Rebanada tibia de banana bread casero con nueces tostadas y mantequilla batida de panela.',
    category: 'food_snacks',
    price: 4.0,
    priceVariants: [],
    tags: ['Favorito'],
    isAvailable: true,
    sortOrder: 40,
  },
  {
    id: 'food-5',
    name: 'Tabla del Petate para Compartir',
    description:
      'Selección de quesos artesanales, aceitunas marinadas, hummus de garbanzo tostado, fruta de temporada y pan de masa madre.',
    category: 'food_snacks',
    price: 13.5,
    priceVariants: [
      { label: 'Para 2', price: 13.5 },
      { label: 'Para 4', price: 23.0 },
    ],
    tags: ['Para compartir'],
    isAvailable: true,
    sortOrder: 50,
  },
  {
    id: 'food-6',
    name: 'Papas Rústicas con Alioli de Chipotle',
    description:
      'Gajos crocantes con romero y sal marina acompañados de alioli casero suavemente ahumado.',
    category: 'food_snacks',
    price: 5.75,
    priceVariants: [],
    tags: ['Para picar'],
    isAvailable: true,
    sortOrder: 60,
  },
  {
    id: 'food-7',
    name: 'Cinnamon Roll de Cardamomo',
    description:
      'Rollo tibio de fermentación lenta con mantequilla tostada, canela y cardamomo recién molido.',
    category: 'food_snacks',
    price: 4.5,
    priceVariants: [],
    tags: ['Horneado diario'],
    isAvailable: false,
    sortOrder: 70,
  },
];
