"use client";

import { useMemo } from "react";
import { getBaseOptionById, getToppingById } from "@/lib/builder/config";
import { useBuilderStore } from "@/lib/store/builder";
import { BuilderBaseStep } from "./BuilderBaseStep";
import { BuilderPreview } from "./BuilderPreview";
import { BuilderStepNav } from "./BuilderStepNav";
import { BuilderToppingsStep } from "./BuilderToppingsStep";

export function BuilderExperience() {
  const { step, bases, toppings } = useBuilderStore();

  const selectedBases = useMemo(
    () =>
      [bases.siropes, bases.sabores]
        .filter((id): id is string => Boolean(id))
        .map((id) => getBaseOptionById(id)!)
        .filter(Boolean),
    [bases],
  );

  const selectedToppings = useMemo(
    () => toppings.map((id) => getToppingById(id)!).filter(Boolean),
    [toppings],
  );

  return (
    <div className="page-top grid min-h-dvh gap-8 px-4 pb-16 md:grid-cols-2 md:gap-12 md:px-16">
      <div className="order-2 flex flex-col gap-5 md:order-1 md:gap-6">
        <div className="shrink-0">
          <p className="text-xs tracking-[0.35em] text-indigo-300/80 uppercase">
            Colección 02
          </p>
          <h1 className="mt-3 text-balance text-2xl font-light tracking-tight sm:text-3xl md:mt-4 md:text-5xl">
            Constructor de Frappuccino
          </h1>
          <p className="mt-3 text-sm leading-relaxed text-white/60 md:mt-4">
            Arma tu mezcla en dos pasos: elige un sirope y un sabor (uno por
            columna) y luego tus toppings. Hasta 4 toppings gratis.
          </p>
        </div>

        <div className="flex shrink-0 gap-2" aria-label="Pasos del constructor">
          {(["Base", "Toppings"] as const).map((label, index) => {
            const stepNumber = (index + 1) as 1 | 2;
            const isActive = step === stepNumber;
            const isDone = step > stepNumber;
            return (
              <div
                key={label}
                aria-current={isActive ? "step" : undefined}
                className={`flex flex-1 items-center gap-2 border px-3 py-2.5 transition sm:gap-3 sm:px-4 sm:py-3 ${
                  isActive
                    ? "border-indigo-400 bg-indigo-500/10"
                    : isDone
                      ? "border-white/20 bg-white/5"
                      : "border-white/10"
                }`}
              >
                <span
                  className={`flex h-6 w-6 shrink-0 items-center justify-center text-[10px] ${
                    isActive
                      ? "bg-indigo-500/30 text-indigo-200"
                      : "bg-white/10 text-white/40"
                  }`}
                >
                  {stepNumber}
                </span>
                <span
                  className={`text-[10px] tracking-[0.2em] uppercase ${
                    isActive ? "text-white" : "text-white/40"
                  }`}
                >
                  {label}
                </span>
              </div>
            );
          })}
        </div>

        <div className="min-h-0 flex-1 pt-1">
          {step === 1 ? <BuilderBaseStep /> : <BuilderToppingsStep />}
        </div>

        <BuilderStepNav />
      </div>

      <div className="order-1 w-full md:order-2 md:sticky md:top-28 md:self-start">
        <BuilderPreview
          selectedBases={selectedBases}
          selectedToppings={selectedToppings}
        />
      </div>
    </div>
  );
}
