import { Ingredient, Order, Product } from "./types";

export function formatRupiah(amount: number): string {
  const rounded = Math.round(amount);
  const prefix = rounded < 0 ? "-Rp" : "Rp";
  return prefix + Math.abs(rounded).toLocaleString("id-ID");
}

export function getIngredientUnitPrice(ingredient: Ingredient): number {
  if (!ingredient.buyQuantity || ingredient.buyQuantity <= 0) return 0;
  return ingredient.buyPrice / ingredient.buyQuantity;
}

export interface ProductCostBreakdown {
  totalIngredientCost: number;
  ingredientCostPerUnit: number;
  overheadPerUnit: number;
  hppPerUnit: number; // modal total per pcs/toples
  sellingPrice: number;
  profitPerUnit: number;
  marginPercent: number; // profit / sellingPrice * 100
  markupPercent: number; // profit / hpp * 100
  status: "cuan" | "standar" | "tipis";
}

export function calculateProductCost(
  product: Product,
  ingredients: Ingredient[]
): ProductCostBreakdown {
  const ingredientMap = new Map(ingredients.map((i) => [i.id, i]));

  const totalIngredientCost = product.recipes.reduce((sum, item) => {
    const ing = ingredientMap.get(item.ingredientId);
    if (!ing) return sum;
    return sum + getIngredientUnitPrice(ing) * item.amount;
  }, 0);

  const yieldCount = product.yieldCount > 0 ? product.yieldCount : 1;
  const ingredientCostPerUnit = totalIngredientCost / yieldCount;
  const overheadPerUnit = product.overheadPerUnit || 0;
  const hppPerUnit = Math.round(ingredientCostPerUnit + overheadPerUnit);
  const sellingPrice = product.sellingPrice || 0;
  const profitPerUnit = sellingPrice - hppPerUnit;
  const marginPercent =
    sellingPrice > 0 ? Math.round((profitPerUnit / sellingPrice) * 100) : 0;
  const markupPercent =
    hppPerUnit > 0 ? Math.round((profitPerUnit / hppPerUnit) * 100) : 0;

  let status: "cuan" | "standar" | "tipis" = "standar";
  if (marginPercent >= 35) {
    status = "cuan";
  } else if (marginPercent < 20) {
    status = "tipis";
  }

  return {
    totalIngredientCost: Math.round(totalIngredientCost),
    ingredientCostPerUnit: Math.round(ingredientCostPerUnit),
    overheadPerUnit: Math.round(overheadPerUnit),
    hppPerUnit,
    sellingPrice,
    profitPerUnit,
    marginPercent,
    markupPercent,
    status,
  };
}

/**
 * Menghitung rekomendasi harga jual berdasarkan target markup (% untung dari modal)
 * dibulatkan ke ratusan terdekat (atau 500 terdekat jika >= 10.000) agar enak dilihat pembeli.
 */
export function recommendSellingPrice(
  hppPerUnit: number,
  targetMarkupPercent: number
): number {
  const raw = hppPerUnit * (1 + targetMarkupPercent / 100);
  if (raw >= 10000) {
    return Math.ceil(raw / 500) * 500;
  }
  return Math.ceil(raw / 100) * 100;
}

export interface OrderSummary {
  modalPerPaket: number;
  hargaJualPerPaket: number;
  totalModal: number;
  calculatedTotalPrice: number;
  finalTotalPrice: number;
  totalProfit: number;
  marginPercent: number;
}

export function calculateOrderSummary(
  order: Pick<
    Order,
    "orderType" | "packageCount" | "items" | "customTotalPrice"
  >,
  products: Product[],
  ingredients: Ingredient[]
): OrderSummary {
  const productMap = new Map(products.map((p) => [p.id, p]));
  const multiplier =
    order.orderType === "paket" ? Math.max(1, order.packageCount || 1) : 1;

  let modalPerPaket = 0;
  let hargaJualPerPaket = 0;

  for (const item of order.items) {
    const product = productMap.get(item.productId);
    if (!product) continue;
    const cost = calculateProductCost(product, ingredients);
    modalPerPaket += cost.hppPerUnit * item.qty;
    hargaJualPerPaket += product.sellingPrice * item.qty;
  }

  const totalModal = Math.round(modalPerPaket * multiplier);
  const calculatedTotalPrice = Math.round(hargaJualPerPaket * multiplier);
  const finalTotalPrice =
    order.customTotalPrice !== undefined && order.customTotalPrice >= 0
      ? Math.round(order.customTotalPrice)
      : calculatedTotalPrice;
  const totalProfit = finalTotalPrice - totalModal;
  const marginPercent =
    finalTotalPrice > 0
      ? Math.round((totalProfit / finalTotalPrice) * 100)
      : 0;

  return {
    modalPerPaket: Math.round(modalPerPaket),
    hargaJualPerPaket: Math.round(hargaJualPerPaket),
    totalModal,
    calculatedTotalPrice,
    finalTotalPrice,
    totalProfit,
    marginPercent,
  };
}

export function countProductsUsingIngredient(
  ingredientId: string,
  products: Product[]
): number {
  return products.filter((p) =>
    p.recipes.some((r) => r.ingredientId === ingredientId)
  ).length;
}
