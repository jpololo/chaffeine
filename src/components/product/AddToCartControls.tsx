"use client";

import { useMemo, useState } from "react";
import type { Product } from "@/lib/types";
import { parseProductSizes } from "@/lib/cart/parse-sizes";
import { useCartStore } from "@/lib/store/cart";

interface AddToCartControlsProps {
  product: Product;
}

export function AddToCartControls({ product }: AddToCartControlsProps) {
  const addItem = useCartStore((s) => s.addItem);
  const cartItems = useCartStore((s) => s.items);

  const sizes = useMemo(
    () => parseProductSizes(product.priceLabel),
    [product.priceLabel],
  );

  const [selectedSizeIndex, setSelectedSizeIndex] = useState(0);
  const selectedSize = sizes[selectedSizeIndex];

  const cartKey = selectedSize
    ? `${product.id}-${selectedSize.label}`
    : `${product.id}-Estándar`;
  const inCart = cartItems.find((i) => i.key === cartKey);

  function handleAdd() {
    addItem({
      productId: product.id,
      name: product.name,
      sizeLabel: selectedSize?.label ?? "Estándar",
      price: selectedSize?.price ?? product.priceLabel ?? "",
      collectionSlug: product.collectionSlug,
      heroImage: product.heroImage,
    });
  }

  return (
    <div className="mt-4 space-y-3 border-t border-white/10 pt-4 sm:mt-5 sm:pt-5">
      {sizes.length > 1 && (
        <div className="flex flex-wrap gap-2">
          {sizes.map((size, index) => (
            <button
              key={size.label}
              type="button"
              onClick={() => setSelectedSizeIndex(index)}
              className={`min-h-11 px-3 py-2 text-xs tracking-[0.15em] uppercase transition sm:tracking-[0.2em] ${
                index === selectedSizeIndex
                  ? "border border-[var(--collection-accent)] bg-[var(--collection-accent)]/15 text-[var(--collection-accent)]"
                  : "border border-white/15 text-white/50 hover:border-white/30 hover:text-white/80"
              }`}
            >
              {size.label} {size.price}
            </button>
          ))}
        </div>
      )}

      <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:gap-3">
        <button
          type="button"
          onClick={handleAdd}
          className="min-h-11 flex-1 border border-[var(--collection-accent)] bg-[var(--collection-accent)]/10 px-4 py-3 text-xs tracking-[0.25em] text-[var(--collection-accent)] uppercase transition hover:bg-[var(--collection-accent)]/20"
        >
          {inCart ? "Agregar otro" : "Agregar"}
        </button>
        {inCart && (
          <span className="text-xs tracking-[0.2em] text-white/50 uppercase sm:shrink-0">
            {inCart.quantity} en carrito
          </span>
        )}
      </div>
    </div>
  );
}
