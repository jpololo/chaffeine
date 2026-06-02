"use client";

import { create } from "zustand";

interface BuilderState {
  flavors: string[];
  toppings: string[];
  toggleFlavor: (id: string) => void;
  toggleTopping: (id: string) => void;
  setFromQuery: (flavors: string[], toppings: string[]) => void;
}

export const useBuilderStore = create<BuilderState>((set, get) => ({
  flavors: [],
  toppings: [],
  toggleFlavor: (id) => {
    const { flavors } = get();
    const next = flavors.includes(id)
      ? flavors.filter((f) => f !== id)
      : flavors.length < 3
        ? [...flavors, id]
        : flavors;
    set({ flavors: next });
  },
  toggleTopping: (id) => {
    const { toppings } = get();
    const next = toppings.includes(id)
      ? toppings.filter((t) => t !== id)
      : toppings.length < 5
        ? [...toppings, id]
        : toppings;
    set({ toppings: next });
  },
  setFromQuery: (flavors, toppings) => set({ flavors, toppings }),
}));
