"use client";

import {
  BUILDER_BASE_COLUMNS,
  BUILDER_SIZES,
  type BuilderSizeId,
} from "@/lib/builder/config";
import { useBuilderStore } from "@/lib/store/builder";

export function BuilderBaseStep() {
  const { size, bases, setSize, setBaseColumn } = useBuilderStore();
  const selectedCount = [bases.siropes, bases.sabores].filter(Boolean).length;

  return (
    <div className="space-y-6">
      <div className="pt-1">
        <h3 className="text-xs tracking-[0.25em] text-white/50 uppercase">Tamaño</h3>
        <div className="mt-3 flex gap-3">
          {BUILDER_SIZES.map((s) => (
            <button
              key={s.id}
              type="button"
              onClick={() => setSize(s.id as BuilderSizeId)}
              className={`flex-1 border px-4 py-3 text-sm transition ${
                size === s.id
                  ? "border-indigo-400 bg-indigo-500/20 text-white"
                  : "border-white/15 text-white/70 hover:border-white/35"
              }`}
            >
              <span className="block font-medium">{s.label}</span>
              <span className="mt-1 block text-xs text-indigo-300/80">${s.price}</span>
            </button>
          ))}
        </div>
        <p className="mt-3 text-xs text-white/40">
          Incluye hasta 4 toppings gratis en el paso 2.
        </p>
      </div>

      <div>
        <div className="mb-4 flex items-baseline justify-between gap-4">
          <h3 className="text-xs tracking-[0.25em] text-white/50 uppercase">
            Base a escoger — uno por columna
          </h3>
          <span className="text-[10px] tracking-widest text-white/30 uppercase">
            {selectedCount} / {BUILDER_BASE_COLUMNS.length}
          </span>
        </div>

        <div className="grid grid-cols-2 gap-3">
          {BUILDER_BASE_COLUMNS.map((column) => {
            const selected = bases[column.id];
            return (
              <div key={column.id} className="border border-white/10 bg-white/[0.02] px-2.5 pt-3 pb-3 sm:px-4 sm:pt-4 sm:pb-4">
                <h4 className="mb-2 pt-0.5 text-[10px] tracking-[0.2em] text-indigo-300/70 uppercase sm:mb-3 sm:tracking-[0.25em]">
                  {column.label}
                </h4>
                <div className="space-y-2">
                  {column.options.map((option) => {
                    const isActive = selected === option.id;
                    return (
                      <button
                        key={option.id}
                        type="button"
                        onClick={() => setBaseColumn(column.id, option.id)}
                        className={`w-full border px-2 py-2.5 text-left text-xs transition sm:px-3 sm:text-sm ${
                          isActive
                            ? "border-indigo-400 bg-indigo-500/20 text-white"
                            : "border-white/15 text-white/70 hover:border-white/35 hover:text-white"
                        }`}
                      >
                        {option.name}
                      </button>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
