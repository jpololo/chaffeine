"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";

export interface CartItem {
  key: string;
  productId: string;
  name: string;
  sizeLabel: string;
  price: string;
  quantity: number;
  collectionSlug: string;
  heroImage?: string;
  details?: string;
}

interface CartNotification {
  message: string;
}

interface CartState {
  items: CartItem[];
  isOpen: boolean;
  notification: CartNotification | null;
  addItem: (item: Omit<CartItem, "key" | "quantity">) => void;
  removeItem: (key: string) => void;
  updateQuantity: (key: string, quantity: number) => void;
  clearCart: () => void;
  openCart: () => void;
  closeCart: () => void;
  toggleCart: () => void;
  dismissNotification: () => void;
  totalItems: () => number;
}

export const useCartStore = create<CartState>()(
  persist(
    (set, get) => ({
      items: [],
      isOpen: false,
      notification: null,
      addItem: (item) => {
        const key = `${item.productId}-${item.sizeLabel}`;
        const existing = get().items.find((i) => i.key === key);
        const sizePart =
          item.sizeLabel !== "Estándar" ? ` (${item.sizeLabel})` : "";
        const message = `${item.name}${sizePart} agregado al carrito`;

        if (existing) {
          set({
            items: get().items.map((i) =>
              i.key === key ? { ...i, quantity: i.quantity + 1 } : i,
            ),
            notification: { message },
          });
        } else {
          set({
            items: [...get().items, { ...item, key, quantity: 1 }],
            notification: { message },
          });
        }
      },
      removeItem: (key) =>
        set({ items: get().items.filter((i) => i.key !== key) }),
      updateQuantity: (key, quantity) => {
        if (quantity < 1) {
          get().removeItem(key);
          return;
        }
        set({
          items: get().items.map((i) =>
            i.key === key ? { ...i, quantity } : i,
          ),
        });
      },
      clearCart: () => set({ items: [] }),
      openCart: () => set({ isOpen: true }),
      closeCart: () => set({ isOpen: false }),
      toggleCart: () => set({ isOpen: !get().isOpen }),
      dismissNotification: () => set({ notification: null }),
      totalItems: () =>
        get().items.reduce((sum, item) => sum + item.quantity, 0),
    }),
    {
      name: "chaffeine-cart",
      partialize: (state) => ({ items: state.items }),
    },
  ),
);
