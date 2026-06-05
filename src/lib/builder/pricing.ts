import {
  BUILDER_SIZES,
  FREE_TOPPINGS_LIMIT,
  getToppingById,
  type BuilderSizeId,
} from "@/lib/builder/config";

export interface BuilderPriceBreakdown {
  basePrice: number;
  freeToppings: number;
  paidToppings: { name: string; price: number }[];
  extrasTotal: number;
  total: number;
}

export function calculateBuilderPrice(
  size: BuilderSizeId,
  toppingIds: string[],
): BuilderPriceBreakdown {
  const sizeConfig = BUILDER_SIZES.find((s) => s.id === size)!;
  const freeToppings = Math.min(toppingIds.length, FREE_TOPPINGS_LIMIT);
  const paidIds = toppingIds.slice(FREE_TOPPINGS_LIMIT);

  const paidToppings = paidIds.map((id) => {
    const topping = getToppingById(id)!;
    return { name: topping.name, price: topping.price };
  });

  const extrasTotal = paidToppings.reduce((sum, t) => sum + t.price, 0);

  return {
    basePrice: sizeConfig.price,
    freeToppings,
    paidToppings,
    extrasTotal,
    total: sizeConfig.price + extrasTotal,
  };
}
