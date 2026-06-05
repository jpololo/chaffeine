"use client";

import { getBaseOptionById, getToppingById } from "@/lib/builder/config";
import { calculateBuilderPrice } from "@/lib/builder/pricing";
import { useBuilderStore } from "@/lib/store/builder";
import { useCartStore } from "@/lib/store/cart";

export function BuilderStepNav() {
  const { step, bases, size, toppings, nextStep, prevStep } = useBuilderStore();
  const addItem = useCartStore((s) => s.addItem);

  const selectedBases = [bases.siropes, bases.sabores]
    .filter((id): id is string => Boolean(id))
    .map((id) => getBaseOptionById(id)!);

  const canContinue = Boolean(bases.siropes && bases.sabores);
  const pricing = calculateBuilderPrice(size, toppings);

  function handleAddToCart() {
    const baseNames = selectedBases.map((b) => b.name).join(", ");
    const toppingNames = toppings
      .map((id, idx) => {
        const topping = getToppingById(id);
        if (!topping) return "";
        const suffix = idx >= 4 ? ` (+$${topping.price.toFixed(2)})` : "";
        return `${topping.name}${suffix}`;
      })
      .join(", ");

    const details = [
      `Base: ${baseNames}`,
      toppingNames ? `Toppings: ${toppingNames}` : null,
    ]
      .filter(Boolean)
      .join(" · ");

    addItem({
      productId: `builder-${size}-${[bases.siropes, bases.sabores, ...toppings].filter(Boolean).join("-")}`,
      name: "Frappuccino personalizado",
      sizeLabel: size,
      price: `$${pricing.total.toFixed(2)}`,
      collectionSlug: "custom-builder",
      details,
    });
  }

  return (
    <div className="flex flex-col-reverse gap-3 border-t border-white/10 pt-5 sm:flex-row sm:flex-wrap sm:items-center sm:pt-6">
      {step === 2 && (
        <button
          type="button"
          onClick={prevStep}
          className="min-h-11 border border-white/20 px-5 py-3 text-xs tracking-[0.25em] text-white/60 uppercase transition hover:border-white/40 hover:text-white sm:py-2.5"
        >
          ← Bases
        </button>
      )}

      {step === 1 ? (
        <button
          type="button"
          onClick={nextStep}
          disabled={!canContinue}
          className="min-h-11 w-full border border-indigo-400 bg-indigo-500/15 px-6 py-3 text-xs tracking-[0.25em] text-indigo-200 uppercase transition hover:bg-indigo-500/25 disabled:cursor-not-allowed disabled:opacity-40 sm:ml-auto sm:w-auto sm:py-2.5"
        >
          Toppings →
        </button>
      ) : (
        <button
          type="button"
          onClick={handleAddToCart}
          disabled={!canContinue}
          className="min-h-11 w-full border border-indigo-400 bg-indigo-500/15 px-6 py-3 text-xs tracking-[0.25em] text-indigo-200 uppercase transition hover:bg-indigo-500/25 disabled:cursor-not-allowed disabled:opacity-40 sm:ml-auto sm:w-auto sm:py-2.5"
        >
          Agregar al carrito
        </button>
      )}
    </div>
  );
}
