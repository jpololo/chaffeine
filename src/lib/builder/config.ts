export type BuilderSizeId = "12oz" | "16oz";

export interface BuilderSize {
  id: BuilderSizeId;
  label: string;
  price: number;
}

export const BUILDER_SIZES: BuilderSize[] = [
  { id: "12oz", label: "12oz", price: 5 },
  { id: "16oz", label: "16oz", price: 6 },
];

export const FREE_TOPPINGS_LIMIT = 4;

export interface BuilderBaseOption {
  id: string;
  name: string;
  color: string;
}

export interface BuilderBaseRow {
  id: string;
  row: number;
  left: BuilderBaseOption;
  right: BuilderBaseOption;
}

export const BUILDER_BASE_ROWS: BuilderBaseRow[] = [
  {
    id: "row-1",
    row: 1,
    left: { id: "sirope-chocolate", name: "Sirope de chocolate", color: "#3E2723" },
    right: { id: "miel", name: "Miel", color: "#F59E0B" },
  },
  {
    id: "row-2",
    row: 2,
    left: { id: "sirope-caramelo", name: "Sirope de caramelo", color: "#D97706" },
    right: { id: "canela", name: "Canela", color: "#92400E" },
  },
  {
    id: "row-3",
    row: 3,
    left: { id: "sirope-vainilla", name: "Sirope de vainilla", color: "#FFF8E7" },
    right: { id: "fresa", name: "Fresa", color: "#E11D48" },
  },
  {
    id: "row-4",
    row: 4,
    left: { id: "sirope-cafe", name: "Sirope de café", color: "#44403C" },
    right: { id: "chocolate", name: "Chocolate", color: "#292524" },
  },
  {
    id: "row-5",
    row: 5,
    left: { id: "sirope-miel", name: "Sirope de miel", color: "#CA8A04" },
    right: { id: "caramelo", name: "Caramelo", color: "#B45309" },
  },
  {
    id: "row-6",
    row: 6,
    left: { id: "sirope-fresa", name: "Sirope de fresa", color: "#FB7185" },
    right: { id: "menta", name: "Menta", color: "#10B981" },
  },
  {
    id: "row-7",
    row: 7,
    left: { id: "sirope-maple", name: "Sirope de maple", color: "#A16207" },
    right: { id: "vainilla", name: "Vainilla", color: "#FEF3C7" },
  },
];

export type BuilderBaseColumnId = "siropes" | "sabores";

export interface BuilderBaseColumn {
  id: BuilderBaseColumnId;
  label: string;
  options: BuilderBaseOption[];
}

export const BUILDER_BASE_COLUMNS: BuilderBaseColumn[] = [
  {
    id: "siropes",
    label: "Siropes",
    options: BUILDER_BASE_ROWS.map((row) => row.left),
  },
  {
    id: "sabores",
    label: "Sabores",
    options: BUILDER_BASE_ROWS.map((row) => row.right),
  },
];

export type BuilderToppingTier = "standard" | "premium";

export interface BuilderTopping {
  id: string;
  name: string;
  tier: BuilderToppingTier;
  price: number;
  color: string;
}

export const BUILDER_TOPPINGS: BuilderTopping[] = [
  { id: "extra-cafe", name: "Extra café", tier: "standard", price: 0.5, color: "#44403C" },
  { id: "chocolate-t", name: "Chocolate", tier: "standard", price: 0.5, color: "#292524" },
  { id: "chocolate-blanco", name: "Chocolate blanco", tier: "standard", price: 0.5, color: "#F5F5DC" },
  { id: "leche-condensada", name: "Leche condensada", tier: "standard", price: 0.5, color: "#FDE68A" },
  { id: "dulce-de-leche", name: "Dulce de leche", tier: "standard", price: 0.5, color: "#D97706" },
  { id: "extra-nata", name: "Extra de nata natural", tier: "standard", price: 0.5, color: "#FAFAFA" },
  { id: "nata-fresa", name: "Nata de fresa", tier: "standard", price: 0.5, color: "#FDA4AF" },
  { id: "hersheys", name: "Chocolate Hershey's", tier: "premium", price: 0.7, color: "#451A03" },
  { id: "oreo", name: "Galleta Oreo", tier: "premium", price: 0.7, color: "#1C1917" },
  { id: "snickers", name: "Snickers (2 uds.)", tier: "premium", price: 0.7, color: "#92400E" },
  { id: "mm", name: "M & M", tier: "premium", price: 0.7, color: "#DC2626" },
  { id: "twix", name: "Bombón Twix (2 uds.)", tier: "premium", price: 0.7, color: "#78350F" },
  { id: "kisses", name: "Bombón Kisses (3 uds.)", tier: "premium", price: 0.7, color: "#854D0E" },
  { id: "malvaviscos", name: "Malvaviscos", tier: "premium", price: 0.7, color: "#F5F5F5" },
];

export function getBaseOptionById(id: string): BuilderBaseOption | undefined {
  for (const row of BUILDER_BASE_ROWS) {
    if (row.left.id === id) return row.left;
    if (row.right.id === id) return row.right;
  }
  return undefined;
}

export function getToppingById(id: string): BuilderTopping | undefined {
  return BUILDER_TOPPINGS.find((t) => t.id === id);
}
