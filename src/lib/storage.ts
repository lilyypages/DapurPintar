import { createSeedData } from "./seedData";
import { DapurState } from "./types";

const STORAGE_KEY = "dapur_pintar_state_v1";

export function loadDapurState(): DapurState {
  const seed = createSeedData();
  if (typeof window === "undefined") {
    return { plan: null, ...seed };
  }

  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      return { plan: null, ...seed };
    }
    const parsed = JSON.parse(raw) as Partial<DapurState>;
    return {
      plan: parsed.plan ?? null,
      storeName: parsed.storeName || seed.storeName,
      ingredients: Array.isArray(parsed.ingredients)
        ? parsed.ingredients
        : seed.ingredients,
      products: Array.isArray(parsed.products)
        ? parsed.products
        : seed.products,
      orders: Array.isArray(parsed.orders) ? parsed.orders : seed.orders,
    };
  } catch {
    return { plan: null, ...seed };
  }
}

export function saveDapurState(state: DapurState): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch (err) {
    console.error("Gagal menyimpan data ke localStorage:", err);
  }
}

export function resetDapurState(keepPlan: DapurState["plan"]): DapurState {
  const fresh: DapurState = {
    plan: keepPlan,
    ...createSeedData(),
  };
  saveDapurState(fresh);
  return fresh;
}
