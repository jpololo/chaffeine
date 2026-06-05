"use client";

import { useCartStore } from "@/lib/store/cart";

export function CartButton() {
  const { toggleCart, totalItems } = useCartStore();
  const count = totalItems();

  return (
    <button
      type="button"
      onClick={toggleCart}
      className="relative flex min-h-11 min-w-11 items-center justify-center gap-2 px-2 transition hover:text-white"
      aria-label={`Carrito, ${count} productos`}
    >
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        className="h-5 w-5"
        aria-hidden
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M2.25 3h1.386c.51 0 .955.343 1.087.835l.383 1.437M7.5 14.25a3 3 0 0 0-3 3h15.75m-12.75-3h11.218c1.121-2.3 2.1-4.684 2.924-7.138a60.114 60.114 0 0 0-16.536-1.84M7.5 14.25 5.106 5.272M6 20.25a.75.75 0 1 1-1.5 0 .75.75 0 0 1 1.5 0Zm12.75 0a.75.75 0 1 1-1.5 0 .75.75 0 0 1 1.5 0Z"
        />
      </svg>
      <span className="hidden lg:inline">Carrito</span>
      {count > 0 && (
        <span className="absolute top-1.5 right-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-white px-1 text-[10px] font-medium text-black lg:static lg:rounded-none lg:bg-transparent lg:px-0 lg:text-xs lg:font-normal lg:text-white/80">
          {count}
        </span>
      )}
    </button>
  );
}
