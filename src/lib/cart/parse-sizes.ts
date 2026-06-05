export interface ProductSize {
  label: string;
  price: string;
}

export function parseProductSizes(priceLabel?: string): ProductSize[] {
  if (!priceLabel) return [];

  const parts = priceLabel.split(" · ").map((s) => s.trim());
  const sizes: ProductSize[] = [];

  for (let i = 0; i < parts.length; i++) {
    const part = parts[i];
    const combined = part.match(/^(.+?)\s+(\$\d+(?:\.\d+)?)$/);
    if (combined) {
      sizes.push({ label: combined[1].trim(), price: combined[2] });
      continue;
    }
    if (part.startsWith("$") && i > 0) {
      sizes.push({ label: parts[i - 1], price: part });
      continue;
    }
    if (part.startsWith("$") && parts.length === 1) {
      sizes.push({ label: "Estándar", price: part });
    }
  }

  return sizes;
}

export function parsePriceAmount(price: string): number {
  const n = parseFloat(price.replace("$", "").trim());
  return Number.isFinite(n) ? n : 0;
}
