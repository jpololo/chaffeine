import { parsePriceAmount } from "@/lib/cart/parse-sizes";
import type { CartItem } from "@/lib/store/cart";

export function formatCartWhatsAppMessage(items: CartItem[]): string {
  const lines = items.map((item) => {
    const sizePart = item.sizeLabel !== "Estándar" ? ` (${item.sizeLabel})` : "";
    const pricePart = item.price ? ` — ${item.price}` : "";
    const detailsPart = item.details ? `\n  ${item.details}` : "";
    return `• ${item.name}${sizePart} x${item.quantity}${pricePart}${detailsPart}`;
  });

  const total = items.reduce(
    (sum, item) => sum + parsePriceAmount(item.price) * item.quantity,
    0,
  );

  const totalLine =
    total > 0 ? `\n\nTotal estimado: $${total.toFixed(2)}` : "";

  return [
    "¡Hola! Quiero hacer un pedido en CHAFFEINE:",
    "",
    ...lines,
    totalLine,
    "",
    "¡Gracias!",
  ]
    .filter((line, i, arr) => !(line === "" && arr[i + 1] === ""))
    .join("\n");
}

export function buildWhatsAppOrderUrl(
  phone: string,
  items: CartItem[],
): string | null {
  const normalized = phone.replace(/\D/g, "");
  if (!normalized || items.length === 0) return null;

  const text = encodeURIComponent(formatCartWhatsAppMessage(items));
  return `https://wa.me/${normalized}?text=${text}`;
}
