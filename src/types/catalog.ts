export type ThemeMode = 'light' | 'dark';

export type FragranceFamilyId =
  | 'citrus-fruit'
  | 'white-floral'
  | 'aromatic-spice'
  | 'oud-incense'
  | 'amber-vanilla'
  | 'leather-woods';

export interface EvaporationProfile {
  /** Relative intensity (0-100) at hours [0, 1, 2, 4, 6, 8, 10, 12] */
  top: number[];
  heart: number[];
  base: number[];
  longevityLabel: string;
  sillageLabel: string;
  concentrationPercent: string;
  peakHour: string;
}

export interface Product {
  id: number;
  name: string;
  displayName: string;
  slug: string;
  sku: string;
  chapter: string;
  chapterKey: 'blush' | 'cinder-intense' | 'cinder' | 'serein';
  productType: 'Extrait de Parfum' | 'All Over Spray';
  category: 'Perfumes' | 'All Over Spray';
  categories: string[];
  audience: 'Women' | 'Men' | 'Unisex';
  price: number;
  currency: 'AED';
  volume: '60ml' | '100ml';
  inStock: boolean;
  tagline: string;
  shortDescription: string;
  description: string;
  notes: {
    top: string[];
    heart: string[];
    base: string[];
  };
  primaryImage: string;
  facetImage?: string;
  studioImage?: string;
  images: string[];
  /** Signature ambient aura color for 3D tilt & sensory lab highlights */
  auraLight: string;
  auraDark: string;
  accentHex: string;
  olfactoryFamily: string;
  evaporation: EvaporationProfile;
  /** Companion format slug (e.g. 60ml <-> 100ml) */
  companionSlug?: string;
  /** Sensory weights for the Sommelier algorithm */
  sommelierProfile: {
    atmospheres: string[];
    times: string[];
    projections: string[];
    accords: string[];
  };
}

export interface ConstellationNote {
  id: string;
  label: string;
  family: FragranceFamilyId;
  familyLabel: string;
  layer: 'Top' | 'Heart' | 'Base';
  botanicalOrigin: string;
  angleDeg: number;
  ring: 'inner' | 'outer';
  matchingChapters: Array<'blush' | 'cinder-intense' | 'cinder' | 'serein'>;
}

export interface CartItem {
  productId: number;
  quantity: number;
}

export interface SommelierOption {
  id: string;
  label: string;
  subtitle: string;
  tag: string;
}

export interface SommelierStep {
  id: 'atmosphere' | 'time' | 'projection' | 'accord';
  stepNumber: string;
  title: string;
  prompt: string;
  options: SommelierOption[];
}
