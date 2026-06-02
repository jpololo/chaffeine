import Image from "next/image";
import type { Product } from "@/lib/types";

interface ProductCardProps {
  product: Product;
  index: number;
}

export function ProductCard({ product, index }: ProductCardProps) {
  return (
    <article
      className="product-card group overflow-hidden border border-white/10 bg-white/5 transition hover:border-[var(--collection-accent)] hover:bg-white/10"
      style={{ animationDelay: `${index * 80}ms` }}
    >
      {product.heroImage && (
        <div className="relative aspect-[4/5] w-full bg-black/20">
          <Image
            src={product.heroImage}
            alt={product.name}
            fill
            className="object-cover object-center transition duration-500 group-hover:scale-[1.02]"
            sizes="(max-width: 768px) 100vw, 33vw"
          />
        </div>
      )}
      <div className="p-6">
        <h3 className="text-lg font-medium tracking-tight">{product.name}</h3>
        {product.priceLabel && (
          <p className="mt-2 text-xs tracking-widest text-[var(--collection-accent)] uppercase">
            {product.priceLabel}
          </p>
        )}
        <p className="mt-2 text-sm leading-relaxed text-white/60">{product.description}</p>
        {product.featured && (
          <span className="mt-4 inline-block text-[10px] tracking-[0.25em] text-[var(--collection-accent)] uppercase">
            Destacado
          </span>
        )}
      </div>
    </article>
  );
}
