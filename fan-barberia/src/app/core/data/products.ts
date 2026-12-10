import { Category, Product } from '../models/product';

const img = (id: string): string => `images/products/${id}.jpg`;

export const CATEGORIES: Category[] = [
  {
    id: 'perfumes',
    name: 'Perfumes',
    tagline: 'Estelas que se recuerdan',
    description:
      'Perfumes árabes de alta concentración: dulces, amaderados, especiados y con una fijación que se nota.',
    image: img('fan-barberia-seleccion'),
  },
  {
    id: 'colonias',
    name: 'Colonias',
    tagline: 'Frescura para cada día',
    description:
      'Colonias frescas, cítricas y aromáticas de ANAQA. Perfectas para el uso diario, después de la ducha o del afeitado.',
    image: img('cologne-06'),
  },
  {
    id: 'styling',
    name: 'Styling',
    tagline: 'Textura, fijación y brillo',
    description:
      'Ceras, polvos texturizantes y pomadas para construir el peinado con control absoluto y un acabado profesional.',
    image: img('wax-03'),
  },
  {
    id: 'cabello',
    name: 'Cabello',
    tagline: 'Rituales de cuidado',
    description:
      'Espumas, cremas de rizos, acondicionadores y lacas para mantener el pelo sano, definido y con movimiento.',
    image: img('two-phase-conditioner'),
  },
  {
    id: 'barba',
    name: 'Barba',
    tagline: 'Nutrición y carácter',
    description:
      'Aceites y champús específicos para barba y bigote. Suavidad, nutrición y un aroma limpio todos los días.',
    image: img('beard-oil'),
  },
  {
    id: 'afeitado',
    name: 'Afeitado',
    tagline: 'El acabado perfecto',
    description:
      'After shaves que calman la piel y productos de mantenimiento para alargar la vida de tus máquinas de afeitar.',
    image: img('after-shave-01'),
  },
];

const perfumeFeatures = [
  'Eau de parfum 100 ml',
  'Alta concentración',
  'Fijación 8-10 h',
  'Apto para hombre y mujer',
];

export const PERFUMES: Product[] = [
  {
    id: 'seleccion-fan-barberia',
    name: 'Selección FAN Barbería',
    brand: 'FAN Barbería',
    category: 'perfumes',
    price: 10,
    image: img('fan-barberia-seleccion'),
    gallery: [img('fan-barberia-seleccion')],
    shortDescription:
      'Nuestra selección de seis fragancias con el sello de la casa: Sauvage, Bleu de Chanel, Scandal Homme, Legend y Escada Taj.',
    description:
      'El estuche que resume el gusto de FAN Barbería. Seis perfumes presentados en frascos de cristal con la etiqueta de la casa: las inspiraciones de Sauvage, Bleu de Chanel, Scandal Homme, Legend y Escada Taj, elegidas por su estela, su versatilidad y su acogida entre nuestros clientes. Frescos, amaderados, dulces y especiados: un fondo de armario completo para cada momento del día. Escríbenos por WhatsApp y te ayudamos a elegir la combinación que mejor te encaja.',
    features: [
      'Estuche de seis fragancias',
      'Inspiraciones de perfumes de autor',
      'Frascos de cristal con etiqueta FAN Barbería',
      'Selección personalizable por WhatsApp',
    ],
    notes: {
      top: 'Cítricos, especias y notas aromáticas',
      heart: 'Maderas, flores y acordes dulces',
      base: 'Ámbar, vainilla y almizcle',
    },
    size: '6 frascos',
    sku: 'FAN-PER-000',
    rating: 5,
    reviews: 34,
    badge: 'Nuevo',
    isNew: true,
    featured: true,
  },
  {
    id: 'khamrah-dukhan',
    name: 'Khamrah Dukhan',
    brand: 'Lattafa',
    category: 'perfumes',
    price: 32,
    image: img('khamrah-dukhan'),
    gallery: [img('khamrah-dukhan')],
    shortDescription:
      'La versión ahumada del icono de Lattafa: dátiles, especias e incienso con una estela magnética.',
    description:
      'Khamrah Dukhan reinterpreta el icono de Lattafa con un velo de humo y resinas. Un eau de parfum oriental especiado, cálido y unisex que abre con canela y bergamota, evoluciona hacia dátiles y praliné y se asienta sobre incienso, ámbar y vainilla. Una fragancia de noche, envolvente y difícil de olvidar.',
    features: perfumeFeatures,
    notes: {
      top: 'Canela, nuez moscada, bergamota',
      heart: 'Dátiles, praliné, tuberosa',
      base: 'Incienso, ámbar, benjuí, vainilla',
    },
    size: '100 ml',
    sku: 'FAN-PER-001',
    rating: 4.9,
    reviews: 126,
    badge: 'Nuevo',
    isNew: true,
  },
  {
    id: 'eclaire-banoffi',
    name: 'Eclaire Banoffi',
    brand: 'Lattafa',
    category: 'perfumes',
    price: 30,
    image: img('eclaire-banoffi'),
    gallery: [img('eclaire-banoffi')],
    shortDescription:
      'Plátano, caramelo y nata: un gourmand cremoso, dulce y adictivo que huele a postre recién hecho.',
    description:
      'Un postre olfativo en toda regla. Eclaire Banoffi combina la cremosidad del plátano y la nata con un caramelo salado y un fondo de vainilla y haba tonka. Dulce sin saturar, cálido y reconfortante: perfecto para quienes buscan una fragancia gourmand con personalidad.',
    features: perfumeFeatures,
    notes: {
      top: 'Bergamota, limón, caramelo',
      heart: 'Plátano, nata, flor de azahar',
      base: 'Vainilla, haba tonka, sándalo',
    },
    size: '100 ml',
    sku: 'FAN-PER-002',
    rating: 4.9,
    reviews: 98,
    badge: 'Best seller',
    featured: true,
  },
  {
    id: 'yara-candy',
    name: 'Yara Candy',
    brand: 'Lattafa',
    category: 'perfumes',
    price: 22,
    image: img('yara-candy'),
    gallery: [img('yara-candy')],
    shortDescription:
      'Frutas tropicales, caramelo y vainilla en un gourmand luminoso, dulce y juvenil.',
    description:
      'Yara Candy es la cara más luminosa y juvenil de la familia Yara. Frutas tropicales y mandarina sobre un corazón de caramelo y flores blancas, con una base de vainilla y musk que deja un rastro dulce y limpio. Ideal para el día a día.',
    features: perfumeFeatures,
    notes: {
      top: 'Mandarina, frutas tropicales',
      heart: 'Flor de azahar, gardenia, caramelo',
      base: 'Vainilla, musk, sándalo',
    },
    size: '100 ml',
    sku: 'FAN-PER-003',
    rating: 4.8,
    reviews: 74,
    badge: 'Nuevo',
    isNew: true,
  },
  {
    id: 'yara',
    name: 'Yara',
    brand: 'Lattafa',
    category: 'perfumes',
    price: 22,
    image: img('yara'),
    gallery: [img('yara')],
    shortDescription:
      'El floral frutal más reconocible de Lattafa: naranja, orquídea, vainilla y musk.',
    description:
      'El floral frutal que convirtió a Lattafa en un referente. Yara abre con naranja, pera y mandarina, despliega orquídea y heliotropo y descansa sobre vainilla, musk y sándalo. Femenino, cremoso y fácil de llevar en cualquier estación.',
    features: perfumeFeatures,
    notes: {
      top: 'Naranja, pera, mandarina',
      heart: 'Orquídea, heliotropo, gardenia',
      base: 'Vainilla, musk, sándalo',
    },
    size: '100 ml',
    sku: 'FAN-PER-004',
    rating: 4.9,
    reviews: 212,
    badge: 'Best seller',
    featured: true,
  },
  {
    id: 'khamrah-qahwa',
    name: 'Khamrah Qahwa',
    brand: 'Lattafa',
    category: 'perfumes',
    price: 32,
    image: img('khamrah-qahwa'),
    gallery: [img('khamrah-qahwa')],
    shortDescription:
      'Café especiado, dátiles y vainilla: el lado más cálido y adictivo de la familia Khamrah.',
    description:
      'Khamrah Qahwa añade una taza de café especiado al universo Khamrah. Canela, cardamomo y jengibre dan paso a un corazón de café, dátiles y praliné, sostenido por vainilla, ámbar y benjuí. Cálido, adictivo y con una estela generosa.',
    features: perfumeFeatures,
    notes: {
      top: 'Canela, cardamomo, jengibre',
      heart: 'Café, dátiles, praliné',
      base: 'Vainilla, ámbar, benjuí, musk',
    },
    size: '100 ml',
    sku: 'FAN-PER-005',
    rating: 4.9,
    reviews: 143,
    badge: 'Nuevo',
    isNew: true,
  },
  {
    id: 'khamrah',
    name: 'Khamrah',
    brand: 'Lattafa',
    category: 'perfumes',
    price: 32,
    image: img('khamrah'),
    gallery: [img('khamrah')],
    shortDescription:
      'El oriental especiado que lo cambió todo: canela, dátiles, praliné y vainilla.',
    description:
      'El oriental especiado que redefinió la perfumería árabe accesible. Canela y nuez moscada reciben a los dátiles y el praliné, mientras la vainilla, el ámbar y el benjuí firman un fondo dulce y resinoso. Un clásico moderno para climas fríos y ocasiones especiales.',
    features: perfumeFeatures,
    notes: {
      top: 'Canela, nuez moscada, bergamota',
      heart: 'Dátiles, praliné, tuberosa',
      base: 'Vainilla, ámbar, benjuí',
    },
    size: '100 ml',
    sku: 'FAN-PER-006',
    rating: 4.9,
    reviews: 326,
    badge: 'Icono',
    featured: true,
  },
  {
    id: 'asad-elixir',
    name: 'Asad Elixir',
    brand: 'Lattafa',
    category: 'perfumes',
    price: 22,
    image: img('asad-elixir'),
    gallery: [img('asad-elixir')],
    shortDescription:
      'Cuero, tabaco y ámbar para una presencia magnética, oscura y nocturna.',
    description:
      'Asad Elixir es pura intensidad: pimienta negra y bergamota abren un corazón de cuero, iris y canela que se funde con ámbar, vainilla y maderas. Un aroma masculino, oscuro y magnético, pensado para dejar huella.',
    features: perfumeFeatures,
    notes: {
      top: 'Pimienta negra, bergamota, tabaco',
      heart: 'Cuero, iris, canela',
      base: 'Ámbar, vainilla, maderas',
    },
    size: '100 ml',
    sku: 'FAN-PER-007',
    rating: 4.8,
    reviews: 87,
    badge: 'Intenso',
  },
  {
    id: 'yara-tous',
    name: 'Yara Tous',
    brand: 'Lattafa',
    category: 'perfumes',
    price: 22,
    image: img('yara-tous'),
    gallery: [img('yara-tous')],
    shortDescription:
      'Tropical, floral y cremoso: piña, jazmín y coco sobre un fondo de vainilla.',
    description:
      'Yara Tous es un viaje tropical dentro de la familia Yara. Piña y maracuyá aportan jugosidad, el jazmín y la flor de tiaré suavizan el conjunto y el coco, la vainilla y el sándalo lo envuelven en cremosidad. Alegre, femenino y veraniego.',
    features: perfumeFeatures,
    notes: {
      top: 'Piña, maracuyá, mandarina',
      heart: 'Jazmín, flor de tiaré, coco',
      base: 'Vainilla, musk, sándalo',
    },
    size: '100 ml',
    sku: 'FAN-PER-008',
    rating: 4.8,
    reviews: 61,
  },
  {
    id: 'yara-moi',
    name: 'Yara Moi',
    brand: 'Lattafa',
    category: 'perfumes',
    price: 22,
    image: img('yara-moi'),
    gallery: [img('yara-moi')],
    shortDescription:
      'Flores blancas, pera y caramelo. Dulce, limpio y envolvente.',
    description:
      'Yara Moi apuesta por la elegancia limpia: pera y mandarina sobre un corazón de jazmín, nardo y gardenia, con un fondo de vainilla, caramelo y sándalo. Un floral gourmand suave, luminoso y muy versátil.',
    features: perfumeFeatures,
    notes: {
      top: 'Pera, mandarina, jengibre',
      heart: 'Jazmín, nardo, gardenia',
      base: 'Vainilla, caramelo, sándalo',
    },
    size: '100 ml',
    sku: 'FAN-PER-009',
    rating: 4.8,
    reviews: 69,
  },
  {
    id: 'afnan-9pm',
    name: '9pm',
    brand: 'Afnan',
    category: 'perfumes',
    price: 32,
    image: img('afnan-9pm'),
    gallery: [img('afnan-9pm')],
    shortDescription:
      'Manzana, canela y vainilla: el adictivo icono de Afnan para cada noche.',
    description:
      '9pm es el icono nocturno de Afnan. Manzana y canela se encuentran con lavanda y flor de azahar, mientras vainilla, ámbar, haba tonka y ámbar gris construyen un fondo cálido y seductor. El perfume que todo el mundo pregunta.',
    features: perfumeFeatures,
    notes: {
      top: 'Manzana, canela, lavanda',
      heart: 'Flor de azahar, lirio de los valles',
      base: 'Vainilla, ámbar, haba tonka, ámbar gris',
    },
    size: '100 ml',
    sku: 'FAN-PER-010',
    rating: 4.9,
    reviews: 254,
    badge: 'Best seller',
    featured: true,
  },
  {
    id: 'afnan-9pm-elixir',
    name: '9pm Elixir',
    brand: 'Afnan',
    category: 'perfumes',
    price: 32,
    image: img('afnan-9pm-elixir'),
    gallery: [img('afnan-9pm-elixir')],
    shortDescription:
      'Más intenso, más especiado, más 9pm. La versión elixir de larga estela.',
    description:
      'La versión elixir de 9pm sube la intensidad sin perder el ADN dulce que lo hizo famoso. Canela, bergamota y cardamomo abren paso a lavanda, flor de azahar y praliné, con vainilla, ámbar y maderas en el fondo. Más profundo, más duradero, más noche.',
    features: perfumeFeatures,
    notes: {
      top: 'Canela, bergamota, cardamomo',
      heart: 'Lavanda, flor de azahar, praliné',
      base: 'Vainilla, ámbar, haba tonka, maderas',
    },
    size: '100 ml',
    sku: 'FAN-PER-011',
    rating: 4.9,
    reviews: 112,
    badge: 'Nuevo',
    featured: true,
    isNew: true,
  },
  {
    id: 'afnan-9pm-rebel',
    name: '9pm Rebel',
    brand: 'Afnan',
    category: 'perfumes',
    price: 32,
    image: img('afnan-9pm-rebel'),
    gallery: [img('afnan-9pm-rebel')],
    shortDescription:
      'Frutal y chispeante, con el ADN dulce de 9pm y un giro más fresco.',
    description:
      '9pm Rebel conserva la dulzura adictiva de la familia y le suma un arranque frutal y chispeante. Piña, bergamota y manzana verde se cruzan con lavanda y geranio, sobre una base de vainilla, musk y ámbar. Juvenil, fresco y con carácter.',
    features: perfumeFeatures,
    notes: {
      top: 'Piña, bergamota, manzana verde',
      heart: 'Lavanda, geranio, jazmín',
      base: 'Vainilla, musk, ámbar',
    },
    size: '100 ml',
    sku: 'FAN-PER-012',
    rating: 4.7,
    reviews: 58,
  },
  {
    id: 'ameerat-al-arab',
    name: 'Ameerat Al Arab',
    brand: 'Asdaaf',
    category: 'perfumes',
    price: 22,
    image: img('ameerat-al-arab'),
    gallery: [img('ameerat-al-arab')],
    shortDescription:
      'Un oriental floral con oud suave, rosa y ámbar. Elegancia atemporal.',
    description:
      'Ameerat Al Arab es un oriental floral de inspiración árabe clásica. Azafrán y bergamota introducen rosa, jazmín y un oud suave, que reposan sobre ámbar, sándalo y musk. Elegante, equilibrado y perfecto para ocasiones especiales.',
    features: perfumeFeatures,
    notes: {
      top: 'Bergamota, azafrán, pimienta',
      heart: 'Rosa, jazmín, oud',
      base: 'Ámbar, sándalo, musk',
    },
    size: '100 ml',
    sku: 'FAN-PER-013',
    rating: 4.7,
    reviews: 44,
    badge: 'Clásico',
  },
  {
    id: 'eclaire-pistache',
    name: 'Eclaire Pistache',
    brand: 'Lattafa',
    category: 'perfumes',
    price: 30,
    image: img('eclaire-pistache'),
    gallery: [img('eclaire-pistache')],
    shortDescription:
      'Pistacho, nata y vainilla: un gourmand cremoso que huele a gloria.',
    description:
      'La familia Eclaire se rinde al pistacho. Una apertura de pistacho y almendra da paso a nata, heliotropo y flor de azahar, con un fondo de vainilla, caramelo y sándalo. Cremoso, goloso y sofisticado, sin perder la elegancia.',
    features: perfumeFeatures,
    notes: {
      top: 'Pistacho, almendra, bergamota',
      heart: 'Nata, heliotropo, flor de azahar',
      base: 'Vainilla, caramelo, sándalo, musk',
    },
    size: '100 ml',
    sku: 'FAN-PER-014',
    rating: 4.8,
    reviews: 81,
    badge: 'Nuevo',
    isNew: true,
  },
];

const cologneFeatures = [
  'Eau de cologne 200 ml',
  'Apta para uso diario',
  'Frasco con pulverizador',
  'Aroma unisex',
];

const cologne400Features = [
  'Eau de cologne 400 ml',
  'Formato profesional de gran rendimiento',
  'Frasco con pulverizador de gatillo',
  'Apta para uso diario',
];

export const COLOGNES: Product[] = [
  {
    id: 'cologne-01',
    name: 'Colonia N°01 Saffron & Amber',
    brand: 'ANAQA',
    category: 'colonias',
    price: 7,
    image: img('cologne-01'),
    gallery: [img('cologne-01')],
    shortDescription:
      'Azafrán, jazmín y ámbar en una colonia cálida de gran presencia.',
    description:
      'Una colonia que se sale de lo habitual: el azafrán aporta un matiz especiado y noble, el jazmín suaviza y el ámbar y las maderas firman un fondo cálido. Fresca al aplicar, envolvente al secar. Ideal para quien quiere una colonia con carácter sin renunciar a la ligereza.',
    features: cologneFeatures,
    notes: {
      top: 'Azafrán, bergamota',
      heart: 'Jazmín, cuero',
      base: 'Ámbar, maderas, resina de abeto',
    },
    size: '200 ml',
    sku: 'FAN-COL-001',
    rating: 4.8,
    reviews: 52,
    badge: 'Intensa',
  },
  {
    id: 'cologne-02',
    name: 'Colonia N°02 Fresh Mint',
    brand: 'ANAQA',
    category: 'colonias',
    price: 7,
    image: img('cologne-02'),
    gallery: [img('cologne-02')],
    shortDescription:
      'Menta, lavanda y manzana: frescura limpia con un fondo cálido.',
    description:
      'Un clásico refrescante reinterpretado. La menta y la lavanda despiertan los sentidos, la manzana y la almendra añaden un toque jugoso y la vainilla, el cedro y el patchouli redondean el conjunto. Perfecta para después de la ducha y para el día a día.',
    features: cologneFeatures,
    notes: {
      top: 'Limón, lavanda, menta',
      heart: 'Manzana, almendra, canela',
      base: 'Vainilla, cedro, patchouli',
    },
    size: '200 ml',
    sku: 'FAN-COL-002',
    rating: 4.7,
    reviews: 46,
  },
  {
    id: 'cologne-03',
    name: 'Colonia N°03 Spicy Citrus',
    brand: 'ANAQA',
    category: 'colonias',
    price: 7,
    image: img('cologne-03'),
    gallery: [img('cologne-03')],
    shortDescription:
      'Pomelo y mandarina sanguina con un corazón especiado y un fondo de ámbar.',
    description:
      'Pomelo y mandarina sanguina con un corazón especiado. Una colonia vibrante, cítrica y ligeramente picante, con un fondo de vainilla, ámbar y maderas que le da profundidad. Para quienes buscan frescor con un giro inesperado.',
    features: cologneFeatures,
    notes: {
      top: 'Pomelo, menta, mandarina sanguina',
      heart: 'Canela, notas especiadas',
      base: 'Vainilla, ámbar, patchouli, maderas',
    },
    size: '200 ml',
    sku: 'FAN-COL-003',
    rating: 4.7,
    reviews: 39,
  },
  {
    id: 'cologne-04',
    name: 'Colonia N°04 Sicilian Citrus',
    brand: 'ANAQA',
    category: 'colonias',
    price: 7,
    image: img('cologne-04'),
    gallery: [img('cologne-04')],
    shortDescription:
      'Naranja siciliana, bergamota y limón sobre musk blanco y vainilla.',
    description:
      'Un homenaje a los cítricos del Mediterráneo: naranja siciliana, bergamota de Calabria y limón siciliano sobre un fondo de musk blanco, ámbar y vainilla de Madagascar. Soleada, limpia y fácil de llevar durante todo el año.',
    features: cologneFeatures,
    notes: {
      top: 'Naranja siciliana, bergamota de Calabria, limón siciliano',
      heart: 'Frutas, flores blancas',
      base: 'Musk blanco, ámbar, vainilla de Madagascar',
    },
    size: '200 ml',
    sku: 'FAN-COL-004',
    rating: 4.8,
    reviews: 58,
    badge: 'Favorita',
  },
  {
    id: 'cologne-05',
    name: 'Colonia N°05 White Musk',
    brand: 'ANAQA',
    category: 'colonias',
    price: 7,
    image: img('cologne-05'),
    gallery: [img('cologne-05')],
    shortDescription:
      'Fresca, limpia y envolvente: frutas frescas, flores blancas y musk.',
    description:
      'Fresca, limpia y envolvente. La naranja siciliana y las frutas frescas se suavizan con flores blancas, mientras el musk, el ámbar y la vainilla aportan una sensación de piel limpia. Una colonia versátil que funciona en cualquier estación.',
    features: cologneFeatures,
    notes: {
      top: 'Naranja siciliana, frutas frescas',
      heart: 'Flores blancas, notas frutales',
      base: 'Musk, ámbar, vainilla',
    },
    size: '200 ml',
    sku: 'FAN-COL-005',
    rating: 4.7,
    reviews: 41,
  },
  {
    id: 'cologne-06',
    name: 'Colonia N°06 Aqua Marine',
    brand: 'ANAQA',
    category: 'colonias',
    price: 7,
    image: img('cologne-06'),
    gallery: [img('cologne-06')],
    shortDescription:
      'Mandarina verde, jazmín de agua y sal: una brisa marina fresca y elegante.',
    description:
      'Mandarina verde, jazmín de agua y jengibre sobre un acorde salino. Un aroma acuático y luminoso, con un fondo de vainilla, ámbar gris, madera de cachemira y sándalo. Como una brisa de mar: fresca, elegante y adictiva.',
    features: cologneFeatures,
    notes: {
      top: 'Mandarina verde, jazmín de agua, jengibre',
      heart: 'Sal, notas florales',
      base: 'Vainilla, ámbar gris, madera de cachemira, sándalo',
    },
    size: '200 ml',
    sku: 'FAN-COL-006',
    rating: 4.9,
    reviews: 64,
    badge: 'Best seller',
    featured: true,
  },
  {
    id: 'cologne-07',
    name: 'Colonia N°07 Amber Spice',
    brand: 'ANAQA',
    category: 'colonias',
    price: 10,
    image: img('cologne-07'),
    gallery: [img('cologne-07')],
    shortDescription:
      'Cítricos y canela sobre ámbar y sándalo. Frescor con calidez oriental.',
    description:
      'Bergamota, limón y mandarina abren una colonia especiada y cálida. La canela y las especias dan paso a un fondo de ámbar, musk, patchouli y sándalo. Un equilibrio perfecto entre frescor cítrico y calidez oriental.',
    features: cologneFeatures,
    notes: {
      top: 'Bergamota, limón, mandarina',
      heart: 'Canela, especias',
      base: 'Ámbar, musk, patchouli, sándalo',
    },
    size: '200 ml',
    sku: 'FAN-COL-007',
    rating: 4.8,
    reviews: 37,
  },
  {
    id: 'cologne-08',
    name: 'Colonia N°08 Fruity Amber',
    brand: 'ANAQA',
    category: 'colonias',
    price: 7,
    image: img('cologne-08'),
    gallery: [img('cologne-08')],
    shortDescription:
      'Un cóctel de frutas rojas con fondo de vainilla, ámbar y patchouli.',
    description:
      'Un cóctel de frutas con fondo ámbar. Maracuyá, melocotón, pera, frambuesa y grosella negra aportan jugosidad, mientras el sándalo, la vainilla y el patchouli suavizan y fijan el aroma. Dulce, fresco y muy fácil de llevar.',
    features: cologneFeatures,
    notes: {
      top: 'Maracuyá, melocotón, pera, frambuesa, grosella negra',
      heart: 'Sándalo, jazmín',
      base: 'Vainilla, patchouli, ámbar',
    },
    size: '200 ml',
    sku: 'FAN-COL-008',
    rating: 4.8,
    reviews: 43,
    badge: 'Frutal',
  },
  {
    id: 'anqa-limitless',
    name: 'Limitless',
    brand: 'ANAQA',
    category: 'colonias',
    price: 9,
    image: img('anqa-limitless'),
    gallery: [img('anqa-limitless')],
    shortDescription:
      'Beyond the horizon: cítricos luminosos, aromáticas y un fondo amaderado sin límites.',
    description:
      'Limitless es la colonia de quien no se pone techo. Abre con bergamota y pomelo, se abre paso con lavanda y salvia y reposa sobre ámbar, maderas y musk. Fresca, limpia y con una estela que acompaña todo el día. Formato profesional de 400 ml con pulverizador de gatillo.',
    features: cologne400Features,
    notes: {
      top: 'Bergamota, pomelo, limón',
      heart: 'Lavanda, salvia, geranio',
      base: 'Ámbar, maderas, musk',
    },
    size: '400 ml',
    sku: 'FAN-COL-009',
    rating: 4.8,
    reviews: 47,
    badge: 'Nuevo',
    isNew: true,
  },
  {
    id: 'anqa-bleu-addict',
    name: 'Bleu Addict',
    brand: 'ANAQA',
    category: 'colonias',
    price: 9,
    image: img('anqa-bleu-addict'),
    gallery: [img('anqa-bleu-addict')],
    shortDescription:
      'Leave an impression: cítricos, jengibre e incienso en una colonia azul magnética.',
    description:
      'Bleu Addict deja huella. El pomelo, el limón y la menta encienden la salida, el jengibre y la nuez moscada aportan carácter y el incienso, el cedro y el sándalo construyen un fondo elegante y magnético. Una colonia masculina, versátil y difícil de olvidar. Formato profesional de 400 ml.',
    features: cologne400Features,
    notes: {
      top: 'Pomelo, limón, menta',
      heart: 'Jengibre, nuez moscada, jazmín',
      base: 'Incienso, cedro, sándalo, ámbar',
    },
    size: '400 ml',
    sku: 'FAN-COL-010',
    rating: 4.9,
    reviews: 63,
    badge: 'Favorita',
  },
  {
    id: 'anqa-or-blanc',
    name: 'Or Blanc',
    brand: 'ANAQA',
    category: 'colonias',
    price: 9,
    image: img('anqa-or-blanc'),
    gallery: [img('anqa-or-blanc')],
    shortDescription:
      'A whisper of gold: flores blancas, ámbar y vainilla en un abrazo luminoso.',
    description:
      'Or Blanc es un susurro de oro sobre la piel. La bergamota y la pera introducen un corazón de jazmín, iris y flor de azahar, que se funde con vainilla, ámbar blanco, sándalo y musk. Elegante, suave y luminosa, perfecta para el día a día. Formato profesional de 400 ml.',
    features: cologne400Features,
    notes: {
      top: 'Bergamota, pera, mandarina',
      heart: 'Jazmín, iris, flor de azahar',
      base: 'Vainilla, ámbar blanco, sándalo, musk',
    },
    size: '400 ml',
    sku: 'FAN-COL-011',
    rating: 4.8,
    reviews: 39,
  },
  {
    id: 'anqa-nuit-secrete',
    name: 'Nuit Secrète',
    brand: 'ANAQA',
    category: 'colonias',
    price: 9,
    image: img('anqa-nuit-secrete'),
    gallery: [img('anqa-nuit-secrete')],
    shortDescription:
      'Meet me after dark: rosa, incienso y ámbar para las horas que no se cuentan.',
    description:
      'Nuit Secrète está pensada para después del anochecer. La pimienta rosa y la bergamota abren paso a un corazón de rosa, cuero e incienso, sobre ámbar, vainilla, patchouli y musk. Cálida, envolvente y con un punto misterioso. Formato profesional de 400 ml.',
    features: cologne400Features,
    notes: {
      top: 'Pimienta rosa, bergamota',
      heart: 'Rosa, cuero, incienso',
      base: 'Ámbar, vainilla, patchouli, musk',
    },
    size: '400 ml',
    sku: 'FAN-COL-012',
    rating: 4.9,
    reviews: 51,
    badge: 'Intensa',
  },
  {
    id: 'anqa-vanilla-kiss',
    name: 'Vanilla Kiss',
    brand: 'ANAQA',
    category: 'colonias',
    price: 9,
    image: img('anqa-vanilla-kiss'),
    gallery: [img('anqa-vanilla-kiss')],
    shortDescription:
      'Come a little closer: vainilla cremosa, almendra y haba tonka.',
    description:
      'Vanilla Kiss invita a acercarse. La bergamota y la almendra endulzan la salida, la vainilla y el heliotropo envuelven el corazón y el haba tonka, el caramelo y el sándalo dejan un rastro goloso y cálido. Una colonia dulce, cremosa y adictiva. Formato profesional de 400 ml.',
    features: cologne400Features,
    notes: {
      top: 'Bergamota, almendra',
      heart: 'Vainilla, heliotropo, flor de azahar',
      base: 'Haba tonka, caramelo, sándalo, musk',
    },
    size: '400 ml',
    sku: 'FAN-COL-013',
    rating: 4.9,
    reviews: 57,
    badge: 'Nuevo',
    isNew: true,
  },
];

const waxEditions = [
  { n: '01', tone: 'Coral', reviews: 48 },
  { n: '02', tone: 'Rosa', reviews: 35 },
  { n: '03', tone: 'Amarilla', reviews: 76 },
  { n: '04', tone: 'Menta', reviews: 31 },
  { n: '05', tone: 'Turquesa', reviews: 27 },
  { n: '06', tone: 'Oro', reviews: 54 },
  { n: '07', tone: 'Roja', reviews: 63 },
  { n: '08', tone: 'Naranja', reviews: 29 },
  { n: '10', tone: 'Gris', reviews: 22 },
];

export const WAXES: Product[] = waxEditions.map(({ n, tone, reviews }, index) => ({
  id: `wax-${n}`,
  name: `Cera Aqua N°${n} ${tone}`,
  brand: 'ANAQA',
  category: 'styling',
  price: 7,
  image: img(`wax-${n}`),
  gallery:
    n === '06' ? [img('wax-06'), img('wax-06-2')] : [img(`wax-${n}`)],
  shortDescription: `Cera de fijación fuerte y brillo intenso con acabado ${tone.toLowerCase()}. Moldea el peinado y se reestiliza con agua.`,
  description:
    `La Cera Aqua N°${n} de ANAQA está formulada para peinados que necesitan aguantar el día entero sin perder naturalidad. Su textura cremosa se trabaja fácilmente, aporta keratina y deja un acabado brillante y flexible. La edición ${tone.toLowerCase()} forma parte de la colección de colores de la casa: mismo rendimiento, distinta personalidad.`,
  features: [
    'Fijación fuerte',
    'Brillo alto',
    'Con keratina',
    'Base acuosa fácil de retirar',
  ],
  size: '100 ml',
  sku: `FAN-STY-${String(index + 1).padStart(3, '0')}`,
  rating: 4.8,
  reviews,
  badge: n === '03' ? 'Best seller' : n === '06' ? 'Edición' : undefined,
  featured: n === '03',
}));

const dustEditions = [
  {
    n: '01',
    tone: 'Onyx',
    visual: 'negro',
    reviews: 39,
    description:
      'El N°01 es el más discreto de la colección: trabaja el volumen sin dejar rastro de producto y mantiene un acabado mate muy natural.',
  },
  {
    n: '02',
    tone: 'Gold',
    visual: 'dorado',
    reviews: 31,
    description:
      'El N°02 añade un toque de calidez al envase y al aroma. Perfecto para dar cuerpo a peinados con raya y acabados pulidos.',
  },
  {
    n: '03',
    tone: 'Ivory',
    visual: 'blanco',
    reviews: 47,
    description:
      'El N°03 es el comodín de la casa: textura invisible, volumen inmediato y un acabado limpio que funciona con cualquier estilo.',
  },
  {
    n: '04',
    tone: 'Forest',
    visual: 'verde',
    reviews: 26,
    description:
      'El N°04 es ideal para cabellos que necesitan cuerpo desde la raíz. Una capa ligera transforma un peinado plano en uno con movimiento.',
  },
  {
    n: '05',
    tone: 'Aqua',
    visual: 'turquesa',
    reviews: 34,
    description:
      'El N°05 aporta frescura visual y una textura ligera que se trabaja con los dedos. Perfecto para looks desenfadados y efecto recién salido de la barbería.',
  },
];

export const DUSTS: Product[] = dustEditions.map(
  ({ n, tone, visual, reviews, description }, index) => ({
    id: `dust-${n}`,
    name: `Polvo Texturizante N°${n} ${tone}`,
    brand: 'ANAQA',
    category: 'styling',
    price: 10,
    image: img(`dust-${n}`),
    gallery: [img(`dust-${n}`)],
    shortDescription: `Volumen instantáneo y textura mate en un envase ${visual}. La alternativa ligera a la cera.`,
    description:
      `El Polvo Texturizante N°${n} de ANAQA es la herramienta perfecta para dar cuerpo, textura y fijación sin apelmazar. Se aplica sobre el cabello seco, se masajea con los dedos y desaparece en el peinado. ${description}`,
    features: [
      'Volumen inmediato',
      'Acabado mate natural',
      'Fijación media',
      'Apto para pelo fino',
    ],
    size: '20 g',
    sku: `FAN-STY-${String(index + 20).padStart(3, '0')}`,
    rating: 4.7,
    reviews,
    badge: n === '03' ? 'Best seller' : undefined,
    featured: n === '03',
  }),
);

const luxuryJars = [
  { id: 'styling-luxury-red', name: 'Pomada Styling Luxury Roja', color: 'rojo', reviews: 44 },
  { id: 'styling-luxury-pink', name: 'Pomada Styling Luxury Rosa', color: 'rosa', reviews: 36 },
  { id: 'styling-luxury-white', name: 'Pomada Styling Luxury Blanca', color: 'blanco', reviews: 28 },
  { id: 'styling-luxury-blue', name: 'Pomada Styling Luxury Azul', color: 'azul', reviews: 33 },
  { id: 'styling-luxury-green', name: 'Pomada Styling Luxury Verde', color: 'verde', reviews: 25 },
];

export const STYLING_JARS: Product[] = [
  ...luxuryJars.map(({ id, name, color, reviews }, index) => ({
    id,
    name,
    brand: 'ANAQA',
    category: 'styling' as const,
    price: 7,
    image: img(id),
    gallery: [img(id)],
    shortDescription:
      'Pomada de fijación fuerte y acabado satinado en un envase premium con tapa dorada.',
    description:
      `La colección Styling Luxury de ANAQA combina rendimiento profesional y presencia. Esta edición en ${color} ofrece una fijación fuerte con un acabado satinado que se trabaja sin tirones y se reestiliza a lo largo del día. Su aroma elegante y su envase con tapa dorada hacen que no quieras guardarla en el cajón.`,
    features: ['Fijación fuerte', 'Acabado satinado', 'Aroma elegante', 'Envase premium'],
    size: '100 ml',
    sku: `FAN-STY-${String(index + 30).padStart(3, '0')}`,
    rating: 4.8,
    reviews,
  })),
  {
    id: 'styling-luxury-aqua-deluxe',
    name: 'Styling Luxury Aqua Deluxe N°04',
    brand: 'ANAQA',
    category: 'styling',
    price: 7,
    image: img('styling-luxury-aqua-deluxe'),
    gallery: [img('styling-luxury-aqua-deluxe')],
    shortDescription:
      'La cera premium de ANAQA: volumen alto, efecto ultra brillo y fijación fuerte.',
    description:
      'Styling Luxury Aqua Deluxe N°04 es la expresión más refinada de la línea de peinado de ANAQA. Una cera de base acuosa que aporta volumen alto y un efecto ultra brillo sin sensación pesada. Fijación fuerte y acabado flexible para peinados clásicos, pompadours y looks de alfombra.',
    features: [
      'Volumen alto',
      'Efecto ultra brillo',
      'Fijación fuerte',
      'Acabado flexible',
    ],
    size: '100 ml',
    sku: 'FAN-STY-036',
    rating: 4.9,
    reviews: 52,
    badge: 'Premium',
  },
];

export const HAIR_CARE: Product[] = [
  {
    id: 'grooming-mousse',
    name: 'Espuma Grooming N°01',
    brand: 'ANAQA',
    category: 'cabello',
    price: 8,
    image: img('grooming-mousse'),
    gallery: [img('grooming-mousse')],
    shortDescription:
      'Espuma ligera con keratina que aporta volumen, control y un acabado natural sin apelmazar.',
    description:
      'La Espuma Grooming N°01 de ANAQA está pensada para peinados con movimiento. Su textura aireada reparte el producto de forma uniforme, aporta cuerpo a la fibra y protege frente a la humedad. Ideal para cabellos finos o para fijar rizos sin rigidez.',
    features: [
      'Con keratina',
      'Volumen y control',
      'Protección anti-humedad',
      'Acabado natural',
    ],
    size: '200 ml',
    sku: 'FAN-HAI-001',
    rating: 4.7,
    reviews: 64,
  },
  {
    id: 'curl-milky-mousse',
    name: 'Espuma Lechosa Curl',
    brand: 'ANAQA',
    category: 'cabello',
    price: 10,
    image: img('curl-milky-mousse'),
    gallery: [img('curl-milky-mousse')],
    shortDescription:
      'Espuma cremosa para definir ondas y rizos con hidratación y cero rigidez.',
    description:
      'Curl Milky Mousse es una espuma de textura lechosa que define rizos y ondas mientras aporta hidratación ligera. Su fórmula con keratina ayuda a mantener la forma y controla el encrespamiento sin dejar el pelo duro. Aplica sobre cabello húmedo y deja secar al aire o con difusor.',
    features: [
      'Para rizos y ondas',
      'Hidratación ligera',
      'Definición flexible',
      'Aroma fresco',
    ],
    size: '200 ml',
    sku: 'FAN-HAI-002',
    rating: 4.8,
    reviews: 47,
    badge: 'Nuevo',
    isNew: true,
  },
  {
    id: 'curl-cream',
    name: 'Crema Definidora de Rizos N°01',
    brand: 'ANAQA',
    category: 'cabello',
    price: 10,
    image: img('anqa-curl-cream'),
    gallery: [img('anqa-curl-cream'), img('curl-cream'), img('curl-cream-2'), img('curl-cream-3')],
    shortDescription:
      'Manteca de karité y aceite de coco para definir, nutrir y controlar los rizos.',
    description:
      'Una crema rica en manteca de karité y aceite de coco que define la forma del rizo, aporta nutrición y reduce el encrespamiento. Su acabado flexible mantiene el movimiento natural y evita el efecto acartonado. Ideal para rizos medios y gruesos.',
    features: [
      'Manteca de karité',
      'Aceite de coco',
      'Definición y control',
      'Acabado flexible',
    ],
    size: '200 ml',
    sku: 'FAN-HAI-003',
    rating: 4.8,
    reviews: 55,
    badge: 'Best seller',
  },
  {
    id: 'sea-salt-spray',
    name: 'Spray de Sal Marina N°01',
    brand: 'ANAQA',
    category: 'cabello',
    price: 10,
    image: img('sea-salt-spray'),
    gallery: [img('sea-salt-spray')],
    shortDescription:
      'Textura de playa, volumen y movimiento con un acabado mate natural.',
    description:
      'El Spray de Sal Marina N°01 recrea el efecto del agua de mar: ondas despreocupadas, textura y volumen sin apelmazar. La sal marina aporta cuerpo y la keratina de la fórmula ayuda a mantener el cabello manejable. Perfecto para looks surferos y peinados con movimiento.',
    features: [
      'Textura surfera',
      'Volumen y cuerpo',
      'Acabado mate',
      'Aroma marino',
    ],
    size: '150 ml',
    sku: 'FAN-HAI-004',
    rating: 4.7,
    reviews: 42,
  },
  {
    id: 'two-phase-conditioner',
    name: 'Acondicionador Bifásico N°01',
    brand: 'ANAQA',
    category: 'cabello',
    price: 8,
    image: img('two-phase-conditioner'),
    gallery: [img('two-phase-conditioner'), img('two-phase-conditioner-2')],
    shortDescription:
      'Acondicionador sin aclarado con keratina para barba y cabello: suavidad y anti-encrespamiento.',
    description:
      'Dos fases, un solo gesto. El Acondicionador Bifásico N°01 combina la ligereza de un tratamiento sin aclarado con el poder de la keratina. Desenreda, suaviza y aporta brillo tanto al cabello como a la barba, controlando el encrespamiento sin dejar residuo graso. Agita antes de usar.',
    features: [
      'Con keratina',
      'Sin aclarado',
      'Para barba y cabello',
      'Acabado ligero',
    ],
    size: '250 ml',
    sku: 'FAN-HAI-005',
    rating: 4.9,
    reviews: 71,
    badge: 'Best seller',
  },
  {
    id: 'hair-spray-pro',
    name: 'Laca Styling Pro',
    brand: 'ANAQA',
    category: 'cabello',
    price: 7,
    image: img('hair-spray-pro'),
    gallery: [img('hair-spray-pro')],
    shortDescription:
      'Laca de fijación fuerte con acabado natural y cepillable.',
    description:
      'La Laca Styling Pro fija el peinado con firmeza y deja un acabado natural, sin brillos artificiales. Su pulverización fina cubre de forma uniforme y se cepilla fácilmente al final del día. Un básico de barbería para mantener todo en su sitio.',
    features: [
      'Fijación fuerte',
      'Acabado natural',
      'Cepillable',
      'Larga duración',
    ],
    size: '400 ml',
    sku: 'FAN-HAI-006',
    rating: 4.7,
    reviews: 38,
  },
  {
    id: 'stone-hair-spray-9',
    name: 'Laca Stone N°9',
    brand: 'ANAQA',
    category: 'cabello',
    price: 7,
    image: img('stone-hair-spray-9'),
    gallery: [img('stone-hair-spray-9')],
    shortDescription:
      'Fijación extrema para peinados que tienen que aguantar todo el día.',
    description:
      'Stone Hair Spray N°9 es la laca de máxima fijación de la casa. Su fórmula de secado rápido crea un soporte resistente a la humedad y al movimiento, manteniendo el peinado intacto durante horas. Para looks estructurados y ocasiones en las que no hay margen de error.',
    features: [
      'Fijación 9/10',
      'Resistencia alta',
      'Secado rápido',
      'Fácil de cepillar',
    ],
    size: '400 ml',
    sku: 'FAN-HAI-007',
    rating: 4.8,
    reviews: 49,
    badge: 'Fijación extrema',
  },
];

export const BEARD_CARE: Product[] = [
  {
    id: 'beard-oil',
    name: 'Aceite para Barba y Bigote Natural',
    brand: 'ANAQA',
    category: 'barba',
    price: 10,
    image: img('beard-oil'),
    gallery: [img('beard-oil'), img('beard-oil-2')],
    shortDescription:
      'Argán, oliva, jojoba y almendra dulce para una barba nutrida, suave y con brillo natural.',
    description:
      'Cuatro aceites vegetales en una textura ligera que se absorbe rápido, sin sensación grasa. El aceite para barba y bigote de ANAQA aporta nutrición, suaviza el vello y ayuda a mantener la piel del contorno hidratada. Uso diario: unas gotas sobre la palma y masajea de raíz a puntas.',
    features: [
      'Argán, oliva, jojoba y almendra',
      'Nutre y suaviza',
      'Absorción rápida',
      'Aroma natural',
    ],
    size: '100 ml',
    sku: 'FAN-BAR-001',
    rating: 4.9,
    reviews: 88,
    badge: 'Best seller',
    featured: true,
  },
  {
    id: 'beard-shampoo',
    name: 'Champú para Barba y Bigote',
    brand: 'ANAQA',
    category: 'barba',
    price: 8,
    image: img('beard-shampoo'),
    gallery: [img('beard-shampoo')],
    shortDescription:
      'Champú suave sin parabenos que limpia barba y bigote sin resecar.',
    description:
      'Fórmula específica para el vello facial: limpia en profundidad, respeta la piel y deja la barba manejable. Enriquecido con argán, oliva, jojoba y almendra dulce, y libre de parabenos. El primer paso del ritual para una barba con buen aspecto.',
    features: [
      'Sin parabenos',
      'Con aceites vegetales',
      'Limpia sin resecar',
      'Uso diario',
    ],
    size: '100 ml',
    sku: 'FAN-BAR-002',
    rating: 4.8,
    reviews: 53,
  },
];

export const SHAVE_CARE: Product[] = [
  {
    id: 'after-shave-01',
    name: 'After Shave Cream Cologne N°01',
    brand: 'ANAQA',
    category: 'afeitado',
    price: 10,
    image: img('anqa-after-shave-01'),
    gallery: [img('anqa-after-shave-01'), img('after-shave-01')],
    shortDescription:
      'Bálsamo after shave con aroma a azafrán, jazmín y ámbar. Calma y perfuma.',
    description:
      'Una crema after shave que combina el confort de un bálsamo con la elegancia de una colonia. Calma la piel después del afeitado, aporta hidratación y deja un aroma cálido de azafrán, jazmín y ámbar. Se absorbe rápido y no deja residuo graso.',
    features: [
      'Calma e hidrata',
      'Aroma azafrán y ámbar',
      'Textura cremosa',
      'Uso diario',
    ],
    notes: {
      top: 'Azafrán, jazmín',
      heart: 'Ámbar, maderas',
      base: 'Resina de abeto, cedro',
    },
    size: '100 ml',
    sku: 'FAN-AFE-001',
    rating: 4.8,
    reviews: 47,
    badge: 'Clásico',
  },
  {
    id: 'after-shave-02',
    name: 'After Shave Cream Cologne N°02',
    brand: 'ANAQA',
    category: 'afeitado',
    price: 10,
    image: img('anqa-after-shave-02'),
    gallery: [img('anqa-after-shave-02'), img('after-shave-02')],
    shortDescription:
      'After shave fresco y frutal que calma la piel con un fondo suave de vainilla y musk.',
    description:
      'La versión fresca del after shave de ANAQA. Notas de frutas y cítricos se suavizan con flores blancas y un fondo de vainilla, musk y ámbar. Calma, refresca e hidrata la piel después del afeitado con un aroma limpio y luminoso.',
    features: [
      'Fresco y frutal',
      'Calma la piel',
      'Hidratación ligera',
      'Uso diario',
    ],
    notes: {
      top: 'Frutas, cítricos, pera',
      heart: 'Flores blancas, lirio de los valles',
      base: 'Vainilla, musk, ámbar',
    },
    size: '100 ml',
    sku: 'FAN-AFE-002',
    rating: 4.8,
    reviews: 31,
    badge: 'Nuevo',
    isNew: true,
  },
  {
    id: 'shaver-cleaner',
    name: 'Shaver Cleaner 5 en 1',
    brand: 'ANAQA',
    category: 'afeitado',
    price: 5,
    image: img('shaver-cleaner'),
    gallery: [img('shaver-cleaner')],
    shortDescription:
      'Spray limpiador que limpia, lubrica y desinfecta cortapelos y máquinas de afeitar.',
    description:
      'Fórmula 5 en 1 con aroma a limón: limpia, lubrica, refresca, desinfecta y protege las cuchillas. Alarga la vida de la máquina y mantiene el corte preciso. Imprescindible para el mantenimiento de cortapelos, afeitadoras y máquinas de barbería.',
    features: [
      'Limpia y desinfecta',
      'Lubrica las cuchillas',
      'Aroma limón',
      'Uso profesional',
    ],
    size: '150 ml',
    sku: 'FAN-AFE-003',
    rating: 4.7,
    reviews: 29,
  },
];

export const PRODUCTS: Product[] = [
  ...PERFUMES,
  ...COLOGNES,
  ...WAXES,
  ...DUSTS,
  ...STYLING_JARS,
  ...HAIR_CARE,
  ...BEARD_CARE,
  ...SHAVE_CARE,
];

export const BRANDS: string[] = ['Lattafa', 'Afnan', 'Asdaaf', 'ANAQA'];

export const FEATURED_IDS: string[] = [
  'khamrah',
  'yara',
  'afnan-9pm',
  'afnan-9pm-elixir',
  'eclaire-banoffi',
  'beard-oil',
  'wax-03',
  'cologne-06',
];
