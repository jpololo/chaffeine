import type { Product } from "@/lib/types";
import { ProductCard } from "./ProductCard";

interface ProductGridProps {
  products: Product[];
}

export function ProductGrid({ products }: ProductGridProps) {
  if (products.length === 0) return null;

  return (
    <section className="px-4 pt-16 pb-20 sm:px-6 sm:pt-20 sm:pb-24 md:px-16 md:pt-24">
      <h2 className="mb-8 text-xs tracking-[0.3em] text-white/50 uppercase sm:mb-12">Colección</h2>
      <div className="grid gap-5 md:grid-cols-2 md:gap-6 lg:grid-cols-3">
        {products.map((product, index) => (
          <ProductCard key={product.id} product={product} index={index} />
        ))}
      </div>
    </section>
  );
}
