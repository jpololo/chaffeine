"use client";

import { useEffect, useMemo } from "react";
import { useSearchParams } from "next/navigation";
import type { Ingredient } from "@/lib/types";
import { useBuilderStore } from "@/lib/store/builder";
import { IngredientPicker } from "./IngredientPicker";
import { BuilderPreview } from "./BuilderPreview";

interface BuilderExperienceProps {
  ingredients: Ingredient[];
}

export function BuilderExperience({ ingredients }: BuilderExperienceProps) {
  const searchParams = useSearchParams();
  const { flavors, toppings, toggleFlavor, toggleTopping, setFromQuery } =
    useBuilderStore();

  useEffect(() => {
    const f = searchParams.get("flavors")?.split(",").filter(Boolean) ?? [];
    const t = searchParams.get("toppings")?.split(",").filter(Boolean) ?? [];
    if (f.length || t.length) setFromQuery(f, t);
  }, [searchParams, setFromQuery]);

  const flavorItems = ingredients.filter((i) => i.category === "flavor");
  const toppingItems = ingredients.filter(
    (i) => i.category === "topping" || i.category === "protein",
  );

  const selectedFlavors = useMemo(
    () => flavorItems.filter((i) => flavors.includes(i.id)),
    [flavorItems, flavors],
  );
  const selectedToppings = useMemo(
    () => toppingItems.filter((i) => toppings.includes(i.id)),
    [toppingItems, toppings],
  );

  return (
    <div className="grid min-h-screen gap-8 px-6 py-28 md:grid-cols-2 md:px-16">
      <div className="space-y-10">
        <div>
          <p className="text-xs tracking-[0.35em] text-indigo-300/80 uppercase">
            Colección 02
          </p>
          <h1 className="mt-4 text-4xl font-light tracking-tight md:text-5xl">
            Constructor de Frappuccino
          </h1>
          <p className="mt-4 text-sm text-white/60">
            Configurador estilo Apple. Elige hasta 3 sabores y 5 toppings — tu bebida se
            actualiza en tiempo real.
          </p>
        </div>
        <IngredientPicker
          title="Sabores"
          ingredients={flavorItems}
          selected={flavors}
          onToggle={toggleFlavor}
        />
        <IngredientPicker
          title="Toppings premium"
          ingredients={toppingItems}
          selected={toppings}
          onToggle={toggleTopping}
        />
        {(flavors.length > 0 || toppings.length > 0) && (
          <p className="text-xs text-white/40">
            Compartir: ?flavors={flavors.join(",")}&toppings={toppings.join(",")}
          </p>
        )}
      </div>
      <BuilderPreview
        selectedFlavors={selectedFlavors}
        selectedToppings={selectedToppings}
      />
    </div>
  );
}
