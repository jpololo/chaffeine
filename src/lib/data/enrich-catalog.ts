import type { Product } from "@/lib/types";
import { PRODUCT_IMAGES } from "./catalog-images";

export function enrichProduct(product: Product): Product {
  return {
    ...product,
    heroImage: PRODUCT_IMAGES[product.slug] ?? product.heroImage,
  };
}

export function enrichProducts(products: Product[]): Product[] {
  return products.map(enrichProduct);
}
