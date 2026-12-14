export type UserRoleValue = "CUSTOMER" | "ADMIN" | "SUPER_ADMIN";
export type DishTierValue = "SELECTO" | "EXCLUSIVO" | "SIGNATURE" | "RESERVE";
export type DietTypeValue = "AL_FUEGO" | "KETO" | "GLUTEN_FREE" | "VEGETARIANO";
export type ComplementCategoryValue = "ENSALADAS" | "SNACKS_FIT" | "POSTRES_FIT";

export const USER_ROLE_LABELS: Record<UserRoleValue, string> = {
  CUSTOMER: "Cliente",
  ADMIN: "Admin",
  SUPER_ADMIN: "Super Admin",
};

export const DISH_TIER_OPTIONS: {
  id: DishTierValue;
  label: string;
  defaultExtraMxn: number;
}[] = [
  { id: "SELECTO", label: "Selecto", defaultExtraMxn: 0 },
  { id: "EXCLUSIVO", label: "Exclusivo", defaultExtraMxn: 60 },
  { id: "SIGNATURE", label: "Signature", defaultExtraMxn: 120 },
  { id: "RESERVE", label: "Reserve", defaultExtraMxn: 180 },
];

export const DISH_TIER_LABELS: Record<DishTierValue, string> = {
  SELECTO: "Selecto",
  EXCLUSIVO: "Exclusivo",
  SIGNATURE: "Signature",
  RESERVE: "Reserve",
};

export const DIET_TYPE_OPTIONS: {
  id: DietTypeValue;
  label: string;
  shortLabel: string;
}[] = [
  { id: "AL_FUEGO", label: "Al Fuego Diet", shortLabel: "Al Fuego" },
  { id: "KETO", label: "Keto", shortLabel: "Keto" },
  { id: "GLUTEN_FREE", label: "Gluten-Free", shortLabel: "Gluten-Free" },
  { id: "VEGETARIANO", label: "Vegetariano", shortLabel: "Vegetariano" },
];

export const DIET_TYPE_LABELS: Record<DietTypeValue, string> = {
  AL_FUEGO: "Al Fuego",
  KETO: "Keto",
  GLUTEN_FREE: "Gluten-Free",
  VEGETARIANO: "Vegetariano",
};

export const COMPLEMENT_CATEGORY_OPTIONS: {
  id: ComplementCategoryValue;
  label: string;
}[] = [
  { id: "ENSALADAS", label: "Ensaladas" },
  { id: "SNACKS_FIT", label: "Snacks Fit" },
  { id: "POSTRES_FIT", label: "Postres Fit" },
];

export const COMPLEMENT_CATEGORY_LABELS: Record<ComplementCategoryValue, string> = {
  ENSALADAS: "Ensaladas",
  SNACKS_FIT: "Snacks Fit",
  POSTRES_FIT: "Postres Fit",
};

export type CatalogDishDTO = {
  id: string;
  slug: string;
  name: string;
  description: string | null;
  tier: DishTierValue;
  extraPriceCents: number;
  diets: DietTypeValue[];
  grams: number;
  kcal: number;
  protein: number;
  carbs: number;
  fats: number;
  ingredients: string[];
  allergens: string[];
  allergenNote: string | null;
  imageUrl: string;
  isActive: boolean;
  sortOrder: number;
};

export type CatalogComplementDTO = {
  id: string;
  slug: string;
  category: ComplementCategoryValue;
  name: string;
  description: string;
  grams: number;
  kcal: number;
  extraPriceCents: number;
  allergens: string[];
  allergenNote: string | null;
  imageUrl: string;
  isActive: boolean;
  sortOrder: number;
};

export type CatalogProductVariantDTO = {
  id: string;
  productId: string;
  sku: string | null;
  size: string;
  color: string | null;
  stock: number;
  priceCentsOverride: number | null;
  isActive: boolean;
  sortOrder: number;
};

export type CatalogProductDTO = {
  id: string;
  categoryId: string;
  slug: string;
  name: string;
  description: string | null;
  tag: string;
  priceCents: number;
  imageUrl: string;
  isActive: boolean;
  sortOrder: number;
  variants: CatalogProductVariantDTO[];
};

export type CatalogProductCategoryDTO = {
  id: string;
  slug: string;
  titleTop: string;
  titleBottom: string;
  description: string;
  coverImageUrl: string;
  imagePosition: string;
  sortOrder: number;
  isActive: boolean;
  products: CatalogProductDTO[];
};

export type AdminUserDTO = {
  id: string;
  email: string;
  fullName: string | null;
  role: UserRoleValue;
  isActive: boolean;
  createdAt: string;
};

export function centsToMxnNumber(cents: number): number {
  return Math.round(cents) / 100;
}

export function formatMxnFromCents(cents: number): string {
  const pesos = centsToMxnNumber(cents);
  return `$${pesos.toLocaleString("es-MX", {
    minimumFractionDigits: pesos % 1 === 0 ? 0 : 2,
    maximumFractionDigits: 2,
  })} MXN`;
}

export function slugify(input: string): string {
  return input
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}
