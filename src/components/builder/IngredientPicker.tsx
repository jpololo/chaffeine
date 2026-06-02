"use client";

import type { Ingredient } from "@/lib/types";

interface IngredientPickerProps {
  title: string;
  ingredients: Ingredient[];
  selected: string[];
  onToggle: (id: string) => void;
}

export function IngredientPicker({
  title,
  ingredients,
  selected,
  onToggle,
}: IngredientPickerProps) {
  const filtered = ingredients;

  return (
    <div>
      <h3 className="mb-4 text-xs tracking-[0.25em] text-white/50 uppercase">{title}</h3>
      <div className="flex flex-wrap gap-2">
        {filtered.map((ing) => {
          const isActive = selected.includes(ing.id);
          return (
            <button
              key={ing.id}
              type="button"
              onClick={() => onToggle(ing.id)}
              className={`rounded-full border px-4 py-2 text-sm transition ${
                isActive
                  ? "border-indigo-400 bg-indigo-500/20 text-white"
                  : "border-white/20 text-white/70 hover:border-white/40"
              }`}
              style={
                isActive
                  ? { borderColor: ing.color, boxShadow: `0 0 20px ${ing.color}40` }
                  : undefined
              }
            >
              {ing.name}
            </button>
          );
        })}
      </div>
    </div>
  );
}
