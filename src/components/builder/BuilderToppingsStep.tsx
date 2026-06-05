"use client";

import {
  BUILDER_TOPPINGS,
  FREE_TOPPINGS_LIMIT,
  type BuilderToppingTier,
} from "@/lib/builder/config";
import { calculateBuilderPrice } from "@/lib/builder/pricing";
import { useBuilderStore } from "@/lib/store/builder";

function ToppingGroup({
  title,
  tier,
  toppings,
  selected,
  onToggle,
  freeSlotsLeft,
}: {
  title: string;
  tier: BuilderToppingTier;
  toppings: typeof BUILDER_TOPPINGS;
  selected: string[];
  onToggle: (id: string) => void;
  freeSlotsLeft: number;
}) {
  const items = toppings.filter((t) => t.tier === tier);

  return (
    <div>
      <h3 className="mb-4 text-xs tracking-[0.25em] text-white/50 uppercase">
        {title}
      </h3>
      <div className="flex flex-wrap gap-2">
        {items.map((topping) => {
          const isActive = selected.includes(topping.id);
          const isFree =
            isActive &&
            selected.indexOf(topping.id) < FREE_TOPPINGS_LIMIT;
          const showPaid =
            isActive &&
            selected.indexOf(topping.id) >= FREE_TOPPINGS_LIMIT;

          return (
            <button
              key={topping.id}
              type="button"
              onClick={() => onToggle(topping.id)}
              className={`min-h-11 border px-3 py-2.5 text-sm transition sm:px-4 ${
                isActive
                  ? "border-indigo-400 bg-indigo-500/20 text-white"
                  : "border-white/20 text-white/70 hover:border-white/40"
              }`}
            >
              {topping.name}
              {!isActive && freeSlotsLeft > 0 && (
                <span className="ml-2 text-[10px] text-emerald-400/80">gratis</span>
              )}
              {showPaid && (
                <span className="ml-2 text-[10px] text-indigo-300/80">
                  +${topping.price.toFixed(2)}
                </span>
              )}
              {isFree && (
                <span className="ml-2 text-[10px] text-emerald-400/80">gratis</span>
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
}

export function BuilderToppingsStep() {
  const { size, toppings, toggleTopping } = useBuilderStore();
  const pricing = calculateBuilderPrice(size, toppings);
  const freeSlotsLeft = Math.max(0, FREE_TOPPINGS_LIMIT - toppings.length);

  return (
    <div className="space-y-6">
      <p className="pt-1 text-sm text-white/60">
        Elige tus toppings. Los primeros {FREE_TOPPINGS_LIMIT} son gratis; los
        adicionales se cobran según su categoría.
      </p>

      <ToppingGroup
        title="$0.50 c/u (extras)"
        tier="standard"
        toppings={BUILDER_TOPPINGS}
        selected={toppings}
        onToggle={toggleTopping}
        freeSlotsLeft={freeSlotsLeft}
      />

      <ToppingGroup
        title="$0.70 c/u (extras)"
        tier="premium"
        toppings={BUILDER_TOPPINGS}
        selected={toppings}
        onToggle={toggleTopping}
        freeSlotsLeft={freeSlotsLeft}
      />

      <div className="border border-white/10 bg-white/5 p-5">
        <p className="text-[10px] tracking-[0.25em] text-white/40 uppercase">
          Resumen
        </p>
        <ul className="mt-3 space-y-1 text-sm text-white/70">
          <li>
            Base {size}: ${pricing.basePrice.toFixed(2)}
          </li>
          {pricing.freeToppings > 0 && (
            <li>
              {pricing.freeToppings} topping
              {pricing.freeToppings !== 1 ? "s" : ""} gratis
            </li>
          )}
          {pricing.paidToppings.map((t) => (
            <li key={t.name}>
              {t.name}: +${t.price.toFixed(2)}
            </li>
          ))}
        </ul>
        <p className="mt-4 border-t border-white/10 pt-4 text-lg font-medium">
          Total: ${pricing.total.toFixed(2)}
        </p>
      </div>
    </div>
  );
}
