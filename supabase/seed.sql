-- Kafé Tule — Sample Menu Seed Data (USD pricing for El Salvador)
-- Run this after supabase/schema.sql to populate initial catalog items.

insert into public.menu_items (
  name,
  description,
  category,
  price,
  price_variants,
  tags,
  is_available,
  sort_order
)
values
  -- Specialty Coffee
  (
    'Espresso de Altura (Apaneca)',
    'Extracción doble de Bourbon lavado de finca salvadoreña con notas de panela, cacao y mandarina.',
    'specialty_coffee',
    2.75,
    null,
    array['Origen local'],
    true,
    10
  ),
  (
    'Cortado Tule',
    'Espresso doble equilibrado con leche vaporizada sedosa en proporción 1:1. Servido en cerámica artesanal.',
    'specialty_coffee',
    3.50,
    null,
    array['Favorito'],
    true,
    20
  ),
  (
    'Latte de la Casa',
    'Espresso suave con microespuma aterciopelada. Disponible con leche entera, deslactosada o avena.',
    'specialty_coffee',
    3.75,
    '[{"label": "8 oz", "price": 3.75}, {"label": "12 oz", "price": 4.50}]'::jsonb,
    array['Caliente o frío'],
    true,
    30
  ),
  (
    'Filtrado V60 — Pacamara Natural',
    'Método manual servido en jarra de vidrio. Perfil limpio con aroma floral, frutos rojos y final dulce.',
    'specialty_coffee',
    4.75,
    null,
    array['Origen local', 'Método manual'],
    true,
    40
  ),
  (
    'Cold Brew de Naranja & Cardamomo',
    'Maceración lenta de 18 horas sobre hielo cristalino, infusionado con piel de naranja fresca y toque de cardamomo.',
    'specialty_coffee',
    4.25,
    '[{"label": "12 oz", "price": 4.25}, {"label": "16 oz", "price": 5.00}]'::jsonb,
    array['Frío', 'Favorito'],
    true,
    50
  ),
  (
    'Espresso Tonic de Flor de Jamaica',
    'Agua tónica artesanal, reducción ligera de jamaica y shot de espresso frío servido al momento.',
    'specialty_coffee',
    4.50,
    null,
    array['Frío'],
    true,
    60
  ),
  (
    'Matcha Ceremonial con Avena',
    'Matcha japonés batido a mano con leche de avena cremosa y un toque sutil de miel de abeja.',
    'specialty_coffee',
    4.75,
    '[{"label": "8 oz", "price": 4.75}, {"label": "12 oz", "price": 5.50}]'::jsonb,
    array['Caliente o frío', 'Sin café'],
    false,
    70
  ),

  -- Bar & Cocktails
  (
    'Tule Espresso Martini',
    'Nuestro clásico de viernes: vodka infusionado en vainilla, licor de café artesanal y espresso recién extraído.',
    'bar_cocktails',
    9.00,
    null,
    array['Favorito', 'Coffee & House'],
    true,
    10
  ),
  (
    'Carajillo de Panela y Naranja',
    'Licor 43, espresso doble agitado en frío, sirope de atado de dulce y twist cítrico.',
    'bar_cocktails',
    8.50,
    null,
    array['Frío'],
    true,
    20
  ),
  (
    'Negroni Ahumado en Canela',
    'Gin botánico, vermut rojo y bitter italiano servidos sobre hielo tallado con aroma sutil de canela.',
    'bar_cocktails',
    9.50,
    null,
    array['Clásico'],
    true,
    30
  ),
  (
    'Añil Spritz',
    'Gin floral, infusión azul de clitoria ternatea, limón pérsico y prosecco seco. Inspirado en el índigo salvadoreño.',
    'bar_cocktails',
    8.75,
    null,
    array['De la casa', 'Frío'],
    true,
    40
  ),
  (
    'Cerveza Artesanal Local de Barril',
    'Rotación semanal de cervecerías independientes de El Salvador (Lager crujiente o Pale Ale cítrica).',
    'bar_cocktails',
    5.00,
    '[{"label": "Pinta", "price": 5.00}, {"label": "Jarra", "price": 16.50}]'::jsonb,
    array['Origen local'],
    true,
    50
  ),
  (
    'Vino de la Casa (Tinto o Blanco)',
    'Selección fresca y ligera para acompañar la tarde o un partido tranquilo en barra.',
    'bar_cocktails',
    7.00,
    '[{"label": "Copa", "price": 7.00}, {"label": "Botella", "price": 28.00}]'::jsonb,
    array['Tarde / Noche'],
    true,
    60
  ),
  (
    'Cold Brew Negroni (Sin Alcohol)',
    'Destilado botánico 0.0%, bitter sin alcohol y nuestro cold brew de la casa sobre hielo grande.',
    'bar_cocktails',
    6.25,
    null,
    array['Sin alcohol', 'Frío'],
    false,
    70
  ),

  -- Bakery, Brunch & Snacks
  (
    'Tostada de Masa Madre y Aguacate',
    'Pan campesino tostado en mantequilla, aguacate machacado con limón, rábano encurtido, semillas de pepitoria y aceite de oliva.',
    'food_snacks',
    6.75,
    null,
    array['Vegetariano', 'Favorito'],
    true,
    10
  ),
  (
    'Sándwich Caliente de Loroco y Quesillo',
    'Pan brioche artesanal a la plancha con quesillo fundido, flor de loroco salteada y mantequilla de ajo.',
    'food_snacks',
    7.50,
    null,
    array['Origen local'],
    true,
    20
  ),
  (
    'Croissant de Almendra y Café',
    'Hojaldre horneado cada mañana relleno de crema frangipane ligera y glaseado sutil de espresso.',
    'food_snacks',
    4.25,
    null,
    array['Horneado diario'],
    true,
    30
  ),
  (
    'Pan de Plátano con Mantequilla de Panela',
    'Rebanada tibia de banana bread casero con nueces tostadas y mantequilla batida de panela.',
    'food_snacks',
    4.00,
    null,
    array['Favorito'],
    true,
    40
  ),
  (
    'Tabla del Petate para Compartir',
    'Selección de quesos artesanales, aceitunas marinadas, hummus de garbanzo tostado, fruta de temporada y pan de masa madre.',
    'food_snacks',
    13.50,
    '[{"label": "Para 2", "price": 13.50}, {"label": "Para 4", "price": 23.00}]'::jsonb,
    array['Para compartir'],
    true,
    50
  ),
  (
    'Papas Rústicas con Alioli de Chipotle',
    'Gajos crocantes con romero y sal marina acompañados de alioli casero suavemente ahumado.',
    'food_snacks',
    5.75,
    null,
    array['Para picar'],
    true,
    60
  ),
  (
    'Cinnamon Roll de Cardamomo',
    'Rollo tibio de fermentación lenta con mantequilla tostada, canela y cardamomo recién molido.',
    'food_snacks',
    4.50,
    null,
    array['Horneado diario'],
    false,
    70
  );
