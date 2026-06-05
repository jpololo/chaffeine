"use client";

import { create } from "zustand";
import type { BuilderBaseColumnId, BuilderSizeId } from "@/lib/builder/config";

export type BuilderStep = 1 | 2;

export interface BuilderBases {
  siropes: string | null;
  sabores: string | null;
}

interface BuilderState {
  step: BuilderStep;
  size: BuilderSizeId;
  bases: BuilderBases;
  toppings: string[];
  setSize: (size: BuilderSizeId) => void;
  setBaseColumn: (columnId: BuilderBaseColumnId, optionId: string) => void;
  toggleTopping: (id: string) => void;
  setStep: (step: BuilderStep) => void;
  nextStep: () => void;
  prevStep: () => void;
  reset: () => void;
}

const initialBases = (): BuilderBases => ({
  siropes: null,
  sabores: null,
});

export const useBuilderStore = create<BuilderState>((set, get) => ({
  step: 1,
  size: "12oz",
  bases: initialBases(),
  toppings: [],
  setSize: (size) => set({ size }),
  setBaseColumn: (columnId, optionId) => {
    const current = get().bases[columnId];
    set({
      bases: {
        ...get().bases,
        [columnId]: current === optionId ? null : optionId,
      },
    });
  },
  toggleTopping: (id) => {
    const { toppings } = get();
    set({
      toppings: toppings.includes(id)
        ? toppings.filter((t) => t !== id)
        : [...toppings, id],
    });
  },
  setStep: (step) => set({ step }),
  nextStep: () => set({ step: 2 }),
  prevStep: () => set({ step: 1 }),
  reset: () =>
    set({
      step: 1,
      size: "12oz",
      bases: initialBases(),
      toppings: [],
    }),
}));
