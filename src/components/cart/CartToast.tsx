"use client";

import { useEffect } from "react";
import { useCartStore } from "@/lib/store/cart";

export function CartToast() {
  const notification = useCartStore((s) => s.notification);
  const dismissNotification = useCartStore((s) => s.dismissNotification);
  const openCart = useCartStore((s) => s.openCart);

  useEffect(() => {
    if (!notification) return;

    const timer = window.setTimeout(dismissNotification, 3200);
    return () => window.clearTimeout(timer);
  }, [notification, dismissNotification]);

  if (!notification) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed right-4 bottom-[max(1.25rem,env(safe-area-inset-bottom))] left-4 z-[90] flex items-center gap-3 border border-white/15 bg-[#0f0f18]/95 px-4 py-3.5 shadow-2xl backdrop-blur-md animate-[fadeUp_0.35s_ease_forwards] sm:right-8 sm:left-auto sm:max-w-sm sm:gap-4 sm:px-5 sm:py-4"
    >
      <span
        className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-emerald-500/20 text-emerald-300"
        aria-hidden
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 20 20"
          fill="currentColor"
          className="h-4 w-4"
        >
          <path
            fillRule="evenodd"
            d="M16.704 4.153a.75.75 0 0 1 .143 1.052l-8 10.5a.75.75 0 0 1-1.127.075l-4.5-4.5a.75.75 0 0 1 1.06-1.06l3.894 3.893 7.48-9.817a.75.75 0 0 1 1.05-.143Z"
            clipRule="evenodd"
          />
        </svg>
      </span>

      <div className="min-w-0 flex-1">
        <p className="text-xs tracking-[0.25em] text-white/40 uppercase">
          Agregado
        </p>
        <p className="mt-0.5 text-sm text-white/90">{notification.message}</p>
      </div>

      <button
        type="button"
        onClick={openCart}
        className="flex min-h-11 shrink-0 items-center px-2 text-xs tracking-[0.2em] text-[var(--collection-accent)] uppercase transition hover:text-white"
      >
        Ver
      </button>
    </div>
  );
}
