"use client";

import Image from "next/image";
import { useEffect } from "react";
import { buildWhatsAppOrderUrl } from "@/lib/cart/whatsapp";
import { parsePriceAmount } from "@/lib/cart/parse-sizes";
import { useCartStore } from "@/lib/store/cart";

const WHATSAPP_NUMBER = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? "";

export function CartDrawer() {
  const {
    items,
    isOpen,
    closeCart,
    removeItem,
    updateQuantity,
    clearCart,
    totalItems,
  } = useCartStore();

  const count = totalItems();
  const estimatedTotal = items.reduce(
    (sum, item) => sum + parsePriceAmount(item.price) * item.quantity,
    0,
  );
  const whatsappUrl = buildWhatsAppOrderUrl(WHATSAPP_NUMBER, items);

  useEffect(() => {
    document.body.style.overflow = isOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex justify-end">
      <button
        type="button"
        aria-label="Cerrar carrito"
        className="absolute inset-0 bg-black/60 backdrop-blur-sm"
        onClick={closeCart}
      />

      <aside className="safe-top safe-bottom relative flex h-full w-full max-w-md flex-col border-l border-white/10 bg-[#0a0a12] shadow-2xl">
        <header className="flex items-center justify-between border-b border-white/10 px-4 py-4 sm:px-6 sm:py-5">
          <div>
            <p className="text-xs tracking-[0.35em] text-white/40 uppercase">
              Tu pedido
            </p>
            <h2 className="font-heading mt-1 text-base tracking-widest sm:text-lg">
              Carrito ({count})
            </h2>
          </div>
          <button
            type="button"
            onClick={closeCart}
            className="flex min-h-11 min-w-11 items-center justify-center text-xs tracking-widest text-white/50 uppercase transition hover:text-white"
          >
            Cerrar
          </button>
        </header>

        <div className="flex-1 overflow-y-auto px-4 py-4 sm:px-6">
          {items.length === 0 ? (
            <p className="py-12 text-center text-sm text-white/40">
              Aún no has agregado productos. Explora las colecciones y arma tu
              pedido.
            </p>
          ) : (
            <ul className="space-y-4">
              {items.map((item) => (
                <li
                  key={item.key}
                  className="flex gap-3 border border-white/10 bg-white/5 p-3 sm:gap-4 sm:p-4"
                >
                  {item.heroImage && (
                    <div className="relative h-14 w-14 shrink-0 bg-black/30 sm:h-16 sm:w-16">
                      <Image
                        src={item.heroImage}
                        alt={item.name}
                        fill
                        className="object-cover"
                        sizes="64px"
                      />
                    </div>
                  )}
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-medium">{item.name}</p>
                    {item.sizeLabel !== "Estándar" && (
                      <p className="mt-0.5 text-xs tracking-widest text-white/40 uppercase">
                        {item.sizeLabel}
                      </p>
                    )}
                    {item.price && (
                      <p className="mt-1 text-xs tracking-widest text-[var(--collection-accent)] uppercase">
                        {item.price}
                      </p>
                    )}
                    {item.details && (
                      <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-white/45">
                        {item.details}
                      </p>
                    )}
                    <div className="mt-3 flex flex-wrap items-center gap-2 sm:gap-3">
                      <button
                        type="button"
                        onClick={() =>
                          updateQuantity(item.key, item.quantity - 1)
                        }
                        className="flex h-11 w-11 items-center justify-center border border-white/20 text-base transition hover:border-white/40"
                        aria-label="Reducir cantidad"
                      >
                        −
                      </button>
                      <span className="min-w-[1.5rem] text-center text-sm">
                        {item.quantity}
                      </span>
                      <button
                        type="button"
                        onClick={() =>
                          updateQuantity(item.key, item.quantity + 1)
                        }
                        className="flex h-11 w-11 items-center justify-center border border-white/20 text-base transition hover:border-white/40"
                        aria-label="Aumentar cantidad"
                      >
                        +
                      </button>
                      <button
                        type="button"
                        onClick={() => removeItem(item.key)}
                        className="ml-auto flex min-h-11 items-center text-xs tracking-widest text-white/30 uppercase transition hover:text-red-300"
                      >
                        Quitar
                      </button>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        {items.length > 0 && (
          <footer className="safe-bottom space-y-4 border-t border-white/10 px-4 py-4 sm:px-6 sm:py-5">
            {estimatedTotal > 0 && (
              <p className="flex items-center justify-between text-sm">
                <span className="text-white/50">Total estimado</span>
                <span className="font-medium tracking-wide">
                  ${estimatedTotal.toFixed(2)}
                </span>
              </p>
            )}

            {whatsappUrl ? (
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex min-h-11 w-full items-center justify-center border border-emerald-500/60 bg-emerald-500/15 py-3.5 text-center text-xs tracking-[0.3em] text-emerald-300 uppercase transition hover:bg-emerald-500/25"
              >
                Enviar pedido por WhatsApp
              </a>
            ) : (
              <p className="text-center text-xs text-white/40">
                Configura NEXT_PUBLIC_WHATSAPP_NUMBER para enviar pedidos.
              </p>
            )}

            <button
              type="button"
              onClick={clearCart}
              className="min-h-11 w-full py-2 text-xs tracking-[0.25em] text-white/30 uppercase transition hover:text-white/60"
            >
              Vaciar carrito
            </button>
          </footer>
        )}
      </aside>
    </div>
  );
}
