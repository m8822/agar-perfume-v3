import type { ConstellationNote, Product, SommelierStep } from '../types/catalog';

export const BRAND = {
  name: 'AGAR PERFUMES',
  shortName: 'AGAR PERFUME',
  tagline: 'Where Every Fragrance Tells a Story',
  taglineAr: 'لكل عطر حكاية، ولكل حكاية أثر.',
  origin: 'Dubai · United Arab Emirates',
  concentrationDescriptor: 'Dubai · Extrait de Parfum',
  shippingNote:
    'Shipping Across the GCC & All Arab Countries. Complimentary delivery across the UAE. Estimated delivery: 3 business days within the UAE and 5 to 7 business days across GCC countries.',
  copyright: '© 2026 AGAR Perfumes. All rights reserved.',
  contact: {
    emailPrimary: 'hello@agarperfume.ae',
    emailSecondary: 'agarperfumes@gmail.com',
    address: 'Dubai, United Arab Emirates'
  },
  assets: {
    logoGold: './images/logo-gold.png',
    favicon: './images/favicon-512.png',
    heroBanner: './images/hero-banner.jpg',
    packagingBag: './images/packaging-bag.jpg'
  }
} as const;

export const STORY = {
  eyebrow: 'The House · United Arab Emirates',
  headline: 'The expression of identity.',
  intro:
    'At AGAR PERFUME, we believe fragrance is more than just a scent. It is an expression of identity, a reflection of personal taste, and a memory that stays long after the moment has passed.',
  paragraphs: [
    'Inspired by the spirit of the United Arab Emirates, we are driven by a passion for creating luxury fragrance experiences defined by individuality, elegance, and attention to detail.',
    'Our collection brings together distinctive fragrance profiles, each with its own character and identity, giving everyone the opportunity to discover a scent that truly reflects who they are.',
    'At AGAR PERFUME, we believe everyone has a signature, and fragrance is one of the most beautiful ways to express it.'
  ],
  vision:
    'To become a distinctive name in the world of luxury perfumery, creating exceptional fragrance experiences that leave a lasting impression and become part of the identity of those who choose AGAR PERFUME.',
  mission:
    'Our mission is to create fragrances that reflect individuality and refined taste through distinctive compositions and diverse scent profiles, offering experiences that go beyond traditional perfumery.',
  experienceHeadline: 'Felt, and remembered.',
  experienceCopy:
    'Through a diverse collection of fragrance identities, we aim to give everyone the opportunity to discover their signature scent and express their individuality. Because the right fragrance is not simply worn; it is felt and remembered.',
  allOverSprayDescription:
    'Everyday freshness, the AGAR way. A refreshing fragrance touch designed to accompany you throughout the day — because elegance begins with everyday details.',
  values: [
    { number: '01', title: 'Luxury', description: 'Finding elegance in every detail.' },
    {
      number: '02',
      title: 'Individuality',
      description: 'Celebrating every personality through distinctive fragrances.'
    },
    {
      number: '03',
      title: 'Quality',
      description: 'Valuing the details that shape every fragrance experience.'
    },
    { number: '04', title: 'Authenticity', description: 'Staying true to our identity and vision.' },
    {
      number: '05',
      title: 'Creativity',
      description: 'Exploring unique compositions and memorable scent combinations.'
    }
  ],
  chapters: [
    {
      number: '01',
      key: 'blush' as const,
      name: 'Blush',
      audience: 'Women',
      motto: 'The art of being unforgettable',
      facetImage: './images/facets-blush.jpg',
      studioImage: './images/studio-blush.jpg',
      accentHex: '#C27466',
      primarySlug: 'blush'
    },
    {
      number: '02',
      key: 'cinder-intense' as const,
      name: 'Cinder Intense',
      audience: 'Men',
      motto: 'The warmth of darkness',
      facetImage: './images/facets-cinder-intense.jpg',
      studioImage: './images/studio-cinder-intense.jpg',
      accentHex: '#B8693C',
      primarySlug: 'cinder-intense'
    },
    {
      number: '03',
      key: 'cinder' as const,
      name: 'Cinder',
      audience: 'Men',
      motto: 'A presence felt. A memory that remains.',
      facetImage: './images/facets-cinder.jpg',
      studioImage: './images/studio-cinder.jpg',
      accentHex: '#9C6B43',
      primarySlug: 'cinder'
    },
    {
      number: '04',
      key: 'serein' as const,
      name: 'Serein',
      audience: 'Unisex',
      motto: 'The feeling of being exactly where you belong',
      facetImage: './images/facets-serein.jpg',
      studioImage: './images/studio-serein.jpg',
      accentHex: '#4A5D4E',
      primarySlug: 'serein'
    }
  ]
};

export const PRODUCTS: Product[] = [
  {
    id: 26,
    name: 'BLUSH-60ml',
    displayName: 'Blush',
    slug: 'blush',
    sku: 'AGAR-BLUSH-60',
    chapter: '01',
    chapterKey: 'blush',
    productType: 'Extrait de Parfum',
    category: 'Perfumes',
    categories: ['Perfumes', 'Women'],
    audience: 'Women',
    price: 280,
    currency: 'AED',
    volume: '60ml',
    inStock: true,
    tagline: 'The art of being unforgettable.',
    shortDescription:
      'A whisper of sweetness and elegance — juicy pear, delicate white florals, warm vanilla and amber.',
    description:
      'She walked into the room, leaving behind a whisper of sweetness and elegance. A touch of juicy pear, a bouquet of delicate white florals, and the warm embrace of vanilla and amber danced on her skin. She didn’t need to say a word. Her presence spoke for her, and her scent told a story no one would forget. BLUSH — The art of being unforgettable.',
    notes: {
      top: ['Juicy pear', 'Bergamot', 'Mandarin', 'Pink pepper'],
      heart: ['Tuberose', 'Ylang-ylang', 'Orange blossom', 'Jasmine', 'White florals'],
      base: ['Warm amber', 'Vanilla', 'White musk', 'Benzoin', 'Patchouli']
    },
    primaryImage: './images/agar-blush-60ml-1.jpg',
    facetImage: './images/facets-blush.jpg',
    studioImage: './images/studio-blush.jpg',
    images: [
      './images/agar-blush-60ml-1.jpg',
      './images/facets-blush.jpg',
      './images/agar-blush-60ml-2.jpg',
      './images/agar-blush-60ml-3.jpg',
      './images/studio-blush.jpg'
    ],
    auraLight: 'rgba(194, 116, 102, 0.24)',
    auraDark: 'rgba(216, 155, 98, 0.22)',
    accentHex: '#C27466',
    olfactoryFamily: 'Luminous Floral Amber',
    companionSlug: 'blush-100ml',
    evaporation: {
      top: [96, 76, 44, 18, 8, 4, 2, 0],
      heart: [28, 68, 92, 86, 66, 42, 22, 12],
      base: [10, 22, 42, 68, 84, 88, 76, 62],
      longevityLabel: '10–12 Hours',
      sillageLabel: 'Radiant Silk Trail',
      concentrationPercent: '28% Extrait',
      peakHour: 'Hour 2–5 (White Floral Heart)'
    },
    sommelierProfile: {
      atmospheres: ['sunlit-garden', 'velvet-evening'],
      times: ['morning', 'golden-hour', 'midday'],
      projections: ['balanced', 'commanding'],
      accords: ['pear-florals', 'amber-leather']
    }
  },
  {
    id: 27,
    name: 'CINDER INTENSE-60ml',
    displayName: 'Cinder Intense',
    slug: 'cinder-intense',
    sku: 'AGAR-CINDER-INTENSE-60',
    chapter: '02',
    chapterKey: 'cinder-intense',
    productType: 'Extrait de Parfum',
    category: 'Perfumes',
    categories: ['Perfumes', 'Men'],
    audience: 'Men',
    price: 320,
    currency: 'AED',
    volume: '60ml',
    inStock: true,
    tagline: 'Born from darkness, defined by power.',
    shortDescription:
      'Born from darkness, defined by power. Spicy cardamom, rich oud, dark tobacco and glowing incense.',
    description:
      'Born from darkness, defined by power. A bold fusion of spicy cardamom, rich oud, dark tobacco, and glowing incense, wrapped in warm amber, sensual leather, and smoky woods. Dark. Intense. Unforgettable. Not just a fragrance, but a presence that speaks without a word. The warmth of darkness.',
    notes: {
      top: ['Spicy cardamom', 'Black pepper', 'Aromatic herbs'],
      heart: ['Rich oud', 'Tobacco leaves', 'Warm incense'],
      base: ['Amber', 'Leather', 'Musk', 'Smoky woods']
    },
    primaryImage: './images/agar-cinder-intense-60ml-1.jpg',
    facetImage: './images/facets-cinder-intense.jpg',
    studioImage: './images/studio-cinder-intense.jpg',
    images: [
      './images/agar-cinder-intense-60ml-1.jpg',
      './images/facets-cinder-intense.jpg',
      './images/agar-cinder-intense-60ml-2.jpg',
      './images/agar-cinder-intense-60ml-3.jpg',
      './images/studio-cinder-intense.jpg'
    ],
    auraLight: 'rgba(181, 106, 76, 0.28)',
    auraDark: 'rgba(216, 155, 98, 0.30)',
    accentHex: '#B56A4C',
    olfactoryFamily: 'Smoked Oud & Spiced Leather',
    evaporation: {
      top: [92, 72, 46, 22, 10, 4, 2, 0],
      heart: [34, 72, 95, 92, 80, 62, 42, 26],
      base: [18, 34, 58, 82, 94, 96, 88, 78],
      longevityLabel: '12+ Hours',
      sillageLabel: 'Commanding Projection',
      concentrationPercent: '32% Extrait Intense',
      peakHour: 'Hour 4–9 (Oud, Incense & Leather)'
    },
    sommelierProfile: {
      atmospheres: ['ember-lounge', 'velvet-evening'],
      times: ['after-dark', 'golden-hour'],
      projections: ['commanding'],
      accords: ['oud-incense', 'amber-leather']
    }
  },
  {
    id: 28,
    name: 'CINDER-60ml',
    displayName: 'Cinder',
    slug: 'cinder',
    sku: 'AGAR-CINDER-60ml',
    chapter: '03',
    chapterKey: 'cinder',
    productType: 'Extrait de Parfum',
    category: 'Perfumes',
    categories: ['Perfumes', 'Men'],
    audience: 'Men',
    price: 280,
    currency: 'AED',
    volume: '60ml',
    inStock: true,
    tagline: 'A presence felt. A memory that remains.',
    shortDescription:
      'A spark of spice. The soul of Hindi oud. The mystery of tobacco and incense.',
    description:
      'A spark of spice. The soul of Hindi oud. The mystery of tobacco and incense. Wrapped in warm amber, rich leather, and deep musk, CINDER reveals a captivating darkness that lingers long after you leave. A presence felt. A memory that remains.',
    notes: {
      top: ['Spicy cardamom', 'Black pepper', 'Aromatic herbs'],
      heart: ['Hindi oud', 'Tobacco', 'Warm incense'],
      base: ['Amber', 'Leather', 'Musk', 'Cannabis']
    },
    primaryImage: './images/agar-cinder-60ml-1.jpg',
    facetImage: './images/facets-cinder.jpg',
    studioImage: './images/studio-cinder.jpg',
    images: [
      './images/agar-cinder-60ml-1.jpg',
      './images/facets-cinder.jpg',
      './images/agar-cinder-60ml-2.jpg',
      './images/agar-cinder-60ml-3.jpg',
      './images/studio-cinder.jpg'
    ],
    auraLight: 'rgba(156, 107, 67, 0.24)',
    auraDark: 'rgba(196, 138, 82, 0.24)',
    accentHex: '#9C6B43',
    olfactoryFamily: 'Spiced Hindi Oud & Amber',
    companionSlug: 'cinder-100ml',
    evaporation: {
      top: [94, 70, 42, 18, 8, 4, 2, 0],
      heart: [30, 70, 92, 88, 74, 52, 32, 18],
      base: [14, 28, 50, 74, 88, 90, 80, 68],
      longevityLabel: '10–12 Hours',
      sillageLabel: 'Magnetic Warm Trail',
      concentrationPercent: '28% Extrait',
      peakHour: 'Hour 3–7 (Hindi Oud & Tobacco)'
    },
    sommelierProfile: {
      atmospheres: ['ember-lounge', 'velvet-evening'],
      times: ['golden-hour', 'after-dark'],
      projections: ['balanced', 'commanding'],
      accords: ['oud-incense', 'amber-leather']
    }
  },
  {
    id: 29,
    name: 'SEREIN-60ml',
    displayName: 'Serein',
    slug: 'serein',
    sku: 'AGAR-SEREIN-60',
    chapter: '04',
    chapterKey: 'serein',
    productType: 'Extrait de Parfum',
    category: 'Perfumes',
    categories: ['Perfumes', 'Unisex'],
    audience: 'Unisex',
    price: 280,
    currency: 'AED',
    volume: '60ml',
    inStock: true,
    tagline: 'The feeling of being exactly where you belong.',
    shortDescription:
      'From the first light of morning to the last moment of the night — composed, confident, entirely yourself.',
    description:
      'The city is still waking as you step into the cool morning air. A quiet street, a freshly brewed coffee, and a mind already moving toward the day ahead. Hours pass, the pace quickens, and unexpected moments unfold — yet you remain composed, confident, and entirely yourself. As daylight fades and the world grows quieter, a deeper warmth emerges, wrapping the evening in the mystery of worn leather, dark woods, and distant smoke. From the first light of morning to the last moment of the night, SEREIN is more than a fragrance — it is the feeling of being exactly where you belong.',
    notes: {
      top: ['Bergamot', 'Neroli', 'Petitgrain', 'Black pepper'],
      heart: ['Lavender', 'Cardamom', 'Juniper berries', 'Aromatic herbs'],
      base: ['Oud', 'Leather', 'Vetiver', 'Oakmoss', 'Smoky woods']
    },
    primaryImage: './images/agar-serein-60ml-1.jpg',
    facetImage: './images/facets-serein.jpg',
    studioImage: './images/studio-serein.jpg',
    images: [
      './images/agar-serein-60ml-1.jpg',
      './images/facets-serein.jpg',
      './images/agar-serein-60ml-2.jpg',
      './images/agar-serein-60ml-3.jpg',
      './images/studio-serein.jpg'
    ],
    auraLight: 'rgba(74, 93, 78, 0.25)',
    auraDark: 'rgba(137, 168, 144, 0.24)',
    accentHex: '#4A5D4E',
    olfactoryFamily: 'Aromatic Citrus Woods',
    companionSlug: 'serein-100ml',
    evaporation: {
      top: [98, 78, 48, 20, 8, 2, 0, 0],
      heart: [32, 74, 94, 86, 68, 46, 26, 14],
      base: [12, 24, 46, 70, 84, 86, 76, 64],
      longevityLabel: '10–12 Hours',
      sillageLabel: 'Architectural All-Day Aura',
      concentrationPercent: '28% Extrait',
      peakHour: 'Hour 2–6 (Lavender, Cardamom & Vetiver)'
    },
    sommelierProfile: {
      atmospheres: ['morning-city', 'sunlit-garden'],
      times: ['morning', 'midday', 'golden-hour'],
      projections: ['balanced', 'commanding'],
      accords: ['aromatic-vetiver', 'amber-leather']
    }
  },
  {
    id: 279,
    name: 'BLUSH-100ml',
    displayName: 'Blush All Over Spray',
    slug: 'blush-100ml',
    sku: 'AGAR-BLUSH-100',
    chapter: '01',
    chapterKey: 'blush',
    productType: 'All Over Spray',
    category: 'All Over Spray',
    categories: ['All Over Spray', 'Women'],
    audience: 'Women',
    price: 180,
    currency: 'AED',
    volume: '100ml',
    inStock: true,
    tagline: 'The art of being unforgettable.',
    shortDescription:
      'Everyday freshness, the AGAR way — juicy pear, delicate white florals, warm vanilla and amber in an airy 100ml mist.',
    description:
      'She walked into the room, leaving behind a whisper of sweetness and elegance. A touch of juicy pear, a bouquet of delicate white florals, and the warm embrace of vanilla and amber danced on her skin. Crafted as a refreshing 100ml All Over Spray designed to accompany you throughout the day — because elegance begins with everyday details.',
    notes: {
      top: ['Juicy pear', 'Bergamot', 'Mandarin', 'Pink pepper'],
      heart: ['Tuberose', 'Ylang-ylang', 'Orange blossom', 'Jasmine', 'White florals'],
      base: ['Warm amber', 'Vanilla', 'White musk', 'Benzoin', 'Patchouli']
    },
    primaryImage: './images/agar-blush-all-over-spray-100ml-1.jpg',
    facetImage: './images/facets-blush.jpg',
    images: [
      './images/agar-blush-all-over-spray-100ml-1.jpg',
      './images/agar-blush-all-over-spray-100ml-2.jpg',
      './images/agar-blush-all-over-spray-100ml-3.jpg',
      './images/facets-blush.jpg'
    ],
    auraLight: 'rgba(194, 116, 102, 0.20)',
    auraDark: 'rgba(216, 155, 98, 0.18)',
    accentHex: '#C27466',
    olfactoryFamily: 'Airy Floral Mist',
    companionSlug: 'blush',
    evaporation: {
      top: [98, 66, 32, 10, 2, 0, 0, 0],
      heart: [34, 74, 82, 58, 34, 16, 6, 2],
      base: [10, 22, 40, 56, 54, 42, 26, 14],
      longevityLabel: '5–7 Hours',
      sillageLabel: 'Weightless Veil',
      concentrationPercent: 'All Over Mist · 100ml',
      peakHour: 'Hour 0.5–3 (Pear & White Florals)'
    },
    sommelierProfile: {
      atmospheres: ['sunlit-garden'],
      times: ['morning', 'midday'],
      projections: ['whisper'],
      accords: ['pear-florals']
    }
  },
  {
    id: 280,
    name: 'CINDER-100ml',
    displayName: 'Cinder All Over Spray',
    slug: 'cinder-100ml',
    sku: 'AGAR-CINDER-100',
    chapter: '03',
    chapterKey: 'cinder',
    productType: 'All Over Spray',
    category: 'All Over Spray',
    categories: ['All Over Spray', 'Men'],
    audience: 'Men',
    price: 180,
    currency: 'AED',
    volume: '100ml',
    inStock: true,
    tagline: 'A presence felt. A memory that remains.',
    shortDescription:
      'Everyday freshness, the AGAR way — spicy cardamom, Hindi oud, tobacco and warm amber in a refreshing 100ml mist.',
    description:
      'A spark of spice. The soul of Hindi oud. The mystery of tobacco and incense. Wrapped in warm amber, rich leather, and deep musk, CINDER All Over Spray brings effortless everyday freshness designed to layer or refresh your signature trail throughout the day.',
    notes: {
      top: ['Spicy cardamom', 'Black pepper', 'Aromatic herbs'],
      heart: ['Hindi oud', 'Tobacco', 'Warm incense'],
      base: ['Amber', 'Leather', 'Musk', 'Cannabis']
    },
    primaryImage: './images/agar-cinder-all-over-spray-100ml-1.jpg',
    facetImage: './images/facets-cinder.jpg',
    images: [
      './images/agar-cinder-all-over-spray-100ml-1.jpg',
      './images/agar-cinder-all-over-spray-100ml-2.jpg',
      './images/agar-cinder-all-over-spray-100ml-3.jpg',
      './images/facets-cinder.jpg'
    ],
    auraLight: 'rgba(156, 107, 67, 0.20)',
    auraDark: 'rgba(196, 138, 82, 0.18)',
    accentHex: '#9C6B43',
    olfactoryFamily: 'Spiced Oud Mist',
    companionSlug: 'cinder',
    evaporation: {
      top: [96, 64, 30, 10, 2, 0, 0, 0],
      heart: [32, 72, 82, 62, 38, 20, 10, 4],
      base: [12, 26, 46, 62, 60, 48, 32, 18],
      longevityLabel: '5–7 Hours',
      sillageLabel: 'Effortless Smoky Veil',
      concentrationPercent: 'All Over Mist · 100ml',
      peakHour: 'Hour 1–4 (Cardamom & Hindi Oud)'
    },
    sommelierProfile: {
      atmospheres: ['ember-lounge', 'morning-city'],
      times: ['midday', 'golden-hour'],
      projections: ['whisper', 'balanced'],
      accords: ['oud-incense', 'amber-leather']
    }
  },
  {
    id: 281,
    name: 'SEREIN-100ml',
    displayName: 'Serein All Over Spray',
    slug: 'serein-100ml',
    sku: 'AGAR-SEREIN-100',
    chapter: '04',
    chapterKey: 'serein',
    productType: 'All Over Spray',
    category: 'All Over Spray',
    categories: ['All Over Spray', 'Unisex'],
    audience: 'Unisex',
    price: 180,
    currency: 'AED',
    volume: '100ml',
    inStock: true,
    tagline: 'The feeling of being exactly where you belong.',
    shortDescription:
      'Everyday freshness, the AGAR way — crisp bergamot, lavender, vetiver and smoky woods in an all-day 100ml mist.',
    description:
      'From the first light of morning to the last moment of the night, SEREIN All Over Spray delivers an airy botanical refresh of bergamot, neroli, lavender, and vetiver—crafted to layer effortlessly over the Extrait or stand alone as your daily signature.',
    notes: {
      top: ['Bergamot', 'Neroli', 'Petitgrain', 'Black pepper'],
      heart: ['Lavender', 'Cardamom', 'Juniper berries', 'Aromatic herbs'],
      base: ['Oud', 'Leather', 'Vetiver', 'Oakmoss', 'Smoky woods']
    },
    primaryImage: './images/agar-serein-all-over-spray-100ml-1.jpg',
    facetImage: './images/facets-serein.jpg',
    images: [
      './images/agar-serein-all-over-spray-100ml-1.jpg',
      './images/agar-serein-all-over-spray-100ml-2.jpg',
      './images/agar-serein-all-over-spray-100ml-3.jpg',
      './images/facets-serein.jpg'
    ],
    auraLight: 'rgba(74, 93, 78, 0.20)',
    auraDark: 'rgba(137, 168, 144, 0.18)',
    accentHex: '#4A5D4E',
    olfactoryFamily: 'Aromatic Botanical Mist',
    companionSlug: 'serein',
    evaporation: {
      top: [98, 68, 34, 12, 4, 0, 0, 0],
      heart: [34, 74, 84, 60, 36, 18, 8, 2],
      base: [10, 22, 42, 58, 56, 44, 28, 16],
      longevityLabel: '5–7 Hours',
      sillageLabel: 'Crisp Botanical Veil',
      concentrationPercent: 'All Over Mist · 100ml',
      peakHour: 'Hour 0.5–3 (Bergamot, Neroli & Lavender)'
    },
    sommelierProfile: {
      atmospheres: ['morning-city', 'sunlit-garden'],
      times: ['morning', 'midday'],
      projections: ['whisper'],
      accords: ['aromatic-vetiver']
    }
  }
];

export const CONSTELLATION_NOTES: ConstellationNote[] = [
  {
    id: 'juicy-pear',
    label: 'Juicy Pear',
    family: 'citrus-fruit',
    familyLabel: 'Citrus & Orchard',
    layer: 'Top',
    botanicalOrigin: 'Crisp orchard nectar opening with radiant luminosity',
    angleDeg: -75,
    ring: 'outer',
    matchingChapters: ['blush']
  },
  {
    id: 'bergamot',
    label: 'Bergamot',
    family: 'citrus-fruit',
    familyLabel: 'Citrus & Orchard',
    layer: 'Top',
    botanicalOrigin: 'Cold-pressed Calabrian peel bridging brightness and poise',
    angleDeg: -48,
    ring: 'inner',
    matchingChapters: ['blush', 'serein']
  },
  {
    id: 'tuberose',
    label: 'Tuberose & Jasmine',
    family: 'white-floral',
    familyLabel: 'White Florals',
    layer: 'Heart',
    botanicalOrigin: 'Velvety night-blooming petals steeped in warm silk',
    angleDeg: -22,
    ring: 'outer',
    matchingChapters: ['blush']
  },
  {
    id: 'vanilla',
    label: 'Vanilla & Benzoin',
    family: 'amber-vanilla',
    familyLabel: 'Amber & Resins',
    layer: 'Base',
    botanicalOrigin: 'Creamy balsamic resin that softens into golden skin warmth',
    angleDeg: 8,
    ring: 'inner',
    matchingChapters: ['blush']
  },
  {
    id: 'warm-amber',
    label: 'Warm Amber',
    family: 'amber-vanilla',
    familyLabel: 'Amber & Resins',
    layer: 'Base',
    botanicalOrigin: 'Resinous golden glow anchoring both floral and smoky trails',
    angleDeg: 38,
    ring: 'outer',
    matchingChapters: ['blush', 'cinder', 'cinder-intense']
  },
  {
    id: 'cardamom',
    label: 'Spicy Cardamom',
    family: 'aromatic-spice',
    familyLabel: 'Aromatic & Spice',
    layer: 'Top',
    botanicalOrigin: 'Crushed green pods igniting an electric, refined opening',
    angleDeg: 68,
    ring: 'inner',
    matchingChapters: ['cinder', 'cinder-intense', 'serein']
  },
  {
    id: 'black-pepper',
    label: 'Black Pepper',
    family: 'aromatic-spice',
    familyLabel: 'Aromatic & Spice',
    layer: 'Top',
    botanicalOrigin: 'Dry cracked spice that sharpens aromatic and woody facets',
    angleDeg: 98,
    ring: 'outer',
    matchingChapters: ['cinder', 'cinder-intense', 'serein']
  },
  {
    id: 'oud',
    label: 'Hindi & Rich Oud',
    family: 'oud-incense',
    familyLabel: 'Oud & Incense',
    layer: 'Heart',
    botanicalOrigin: 'Deep resinous agarwood heart — the namesake soul of AGAR',
    angleDeg: 130,
    ring: 'inner',
    matchingChapters: ['cinder', 'cinder-intense', 'serein']
  },
  {
    id: 'incense-tobacco',
    label: 'Incense & Tobacco',
    family: 'oud-incense',
    familyLabel: 'Oud & Incense',
    layer: 'Heart',
    botanicalOrigin: 'Smoldering ceremonial resin woven with cured dark leaf',
    angleDeg: 160,
    ring: 'outer',
    matchingChapters: ['cinder', 'cinder-intense']
  },
  {
    id: 'leather',
    label: 'Sensual Leather',
    family: 'leather-woods',
    familyLabel: 'Leather & Woods',
    layer: 'Base',
    botanicalOrigin: 'Supple worn suede and dark saddle warmth after dusk',
    angleDeg: 192,
    ring: 'inner',
    matchingChapters: ['cinder', 'cinder-intense', 'serein']
  },
  {
    id: 'smoky-woods',
    label: 'Smoky Woods',
    family: 'leather-woods',
    familyLabel: 'Leather & Woods',
    layer: 'Base',
    botanicalOrigin: 'Charred cedar and dry embers grounding evening sillage',
    angleDeg: 222,
    ring: 'outer',
    matchingChapters: ['cinder-intense', 'serein']
  },
  {
    id: 'lavender-vetiver',
    label: 'Lavender & Vetiver',
    family: 'aromatic-spice',
    familyLabel: 'Aromatic & Spice',
    layer: 'Heart',
    botanicalOrigin: 'Cool morning botanicals rooted in earthy Haitian vetiver',
    angleDeg: 254,
    ring: 'inner',
    matchingChapters: ['serein']
  }
];

export const SOMMELIER_STEPS: SommelierStep[] = [
  {
    id: 'atmosphere',
    stepNumber: '01 / 04',
    title: 'Choose Your Atmosphere',
    prompt: 'Which sensory landscape feels most like home to you?',
    options: [
      {
        id: 'sunlit-garden',
        label: 'Sunlit Botanical Courtyard',
        subtitle: 'Warm stone, orchard fruit, and luminous white petals in stillness.',
        tag: 'Radiant · Airy'
      },
      {
        id: 'morning-city',
        label: 'Cool Morning Cityscape',
        subtitle: 'Crisp dawn air, freshly brewed coffee, tailored composure.',
        tag: 'Composed · Crisp'
      },
      {
        id: 'ember-lounge',
        label: 'Twilight Ember Lounge',
        subtitle: 'Low amber light, cracked spice, smoldering resin and dark wood.',
        tag: 'Smoky · Magnetic'
      },
      {
        id: 'velvet-evening',
        label: 'Intimate Velvet Evening',
        subtitle: 'Unspoken confidence, warm skin, lingering unforgettable sillage.',
        tag: 'Sensual · Deep'
      }
    ]
  },
  {
    id: 'time',
    stepNumber: '02 / 04',
    title: 'When Will You Wear It?',
    prompt: 'Select the cadence of your day when this fragrance will accompany you.',
    options: [
      {
        id: 'morning',
        label: 'First Light & Morning',
        subtitle: 'Clean energy to begin the day with clarity and quiet presence.',
        tag: '06:00 – 11:00'
      },
      {
        id: 'midday',
        label: 'Midday & Everyday Ritual',
        subtitle: 'Effortless elegance from studio meetings to late afternoon.',
        tag: '11:00 – 17:00'
      },
      {
        id: 'golden-hour',
        label: 'Golden Hour to Dusk',
        subtitle: 'Transitional warmth as daylight softens into evening.',
        tag: '17:00 – 21:00'
      },
      {
        id: 'after-dark',
        label: 'After Dark',
        subtitle: 'Unapologetic depth crafted for late nights and formal occasions.',
        tag: '21:00 – Late'
      }
    ]
  },
  {
    id: 'projection',
    stepNumber: '03 / 04',
    title: 'Preferred Projection & Format',
    prompt: 'How closely should your scent travel with you?',
    options: [
      {
        id: 'whisper',
        label: 'Airy All-Over Mist',
        subtitle: 'A refreshing 100ml veil for everyday touch-ups and subtle closeness.',
        tag: '100ml · All Over Spray'
      },
      {
        id: 'balanced',
        label: 'Architectural Signature Trail',
        subtitle: 'Refined 60ml Extrait de Parfum felt at arm’s length all day.',
        tag: '60ml · Extrait'
      },
      {
        id: 'commanding',
        label: 'Commanding Extrait Presence',
        subtitle: 'High-concentration Extrait that enters the room and stays remembered.',
        tag: '60ml · High Sillage'
      }
    ]
  },
  {
    id: 'accord',
    stepNumber: '04 / 04',
    title: 'Select Your Dominant Accord',
    prompt: 'Which botanical materials draw you back to your wrist?',
    options: [
      {
        id: 'pear-florals',
        label: 'Juicy Pear, White Florals & Vanilla',
        subtitle: 'Tuberose, jasmine, orange blossom, and creamy warm amber.',
        tag: 'Floral Amber'
      },
      {
        id: 'aromatic-vetiver',
        label: 'Bergamot, Lavender & Vetiver',
        subtitle: 'Neroli, juniper berries, oakmoss, and smooth evening leather.',
        tag: 'Aromatic Woods'
      },
      {
        id: 'oud-incense',
        label: 'Cardamom, Hindi Oud & Incense',
        subtitle: 'Cracked black pepper, cured tobacco leaves, and sacred smoke.',
        tag: 'Spiced Oud'
      },
      {
        id: 'amber-leather',
        label: 'Warm Amber, Leather & Smoky Woods',
        subtitle: 'Velvety resinous warmth grounded in deep musk and dark timber.',
        tag: 'Resinous Leather'
      }
    ]
  }
];
