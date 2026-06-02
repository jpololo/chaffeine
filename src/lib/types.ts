export type Ambient =
  | "purple"
  | "green"
  | "ice"
  | "fruit"
  | "botanical"
  | "warm"
  | "spotlight";

export type MotionProfile = "cinematic" | "soft" | "bright" | "clinical";

export type CollectionTier = "A" | "B";

export interface Collection {
  id: string;
  slug: string;
  name: string;
  order: number;
  tagline: string;
  heroCopy: string;
  storySteps: string[];
  primaryColor: string;
  accentColor: string;
  backgroundColor: string;
  ambient: Ambient;
  featured: boolean;
  tier: CollectionTier;
  href?: string;
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  collectionSlug: string;
  description: string;
  featured: boolean;
  heroImage?: string;
  /** Ej. "12oz $3 · 16oz $4" */
  priceLabel?: string;
}

export type IngredientCategory =
  | "flavor"
  | "topping"
  | "fruit"
  | "botanical"
  | "protein";

export interface Ingredient {
  id: string;
  name: string;
  category: IngredientCategory;
  color: string;
  scopes: string[];
}

export interface DesignTokens {
  collectionSlug: string;
  cssPrefix: string;
  typographyScale: string;
  motionProfile: MotionProfile;
  particleType: string;
  scrollStoryLabels: string[];
}
