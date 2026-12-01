"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
} from "react";
import {
  AccountPlan,
  DapurState,
  Ingredient,
  Order,
  OrderStatus,
  Product,
} from "@/lib/types";
import { countProductsUsingIngredient } from "@/lib/calculations";
import {
  loadDapurState,
  resetDapurState,
  saveDapurState,
} from "@/lib/storage";
import { createSeedData } from "@/lib/seedData";

export interface ToastMessage {
  id: string;
  text: string;
  type: "success" | "info" | "warning";
}

interface DapurContextValue {
  state: DapurState;
  hydrated: boolean;
  toasts: ToastMessage[];
  upgradeModalOpen: boolean;
  upgradeFeatureName: string;
  showToast: (text: string, type?: ToastMessage["type"]) => void;
  dismissToast: (id: string) => void;
  openUpgradeModal: (featureName?: string) => void;
  closeUpgradeModal: () => void;
  loginAs: (plan: AccountPlan) => void;
  logout: () => void;
  resetDemoData: () => void;
  addIngredient: (ing: Omit<Ingredient, "id">) => void;
  updateIngredient: (id: string, updates: Partial<Omit<Ingredient, "id">>) => void;
  deleteIngredient: (id: string) => void;
  addProduct: (prod: Omit<Product, "id">) => Product;
  updateProduct: (id: string, updates: Partial<Omit<Product, "id">>) => void;
  deleteProduct: (id: string) => void;
  toggleCatalogProduct: (id: string) => void;
  addOrder: (order: Omit<Order, "id" | "createdAt">) => void;
  updateOrderStatus: (id: string, status: OrderStatus) => void;
  deleteOrder: (id: string) => void;
}

const DapurContext = createContext<DapurContextValue | null>(null);

function makeId(prefix: string): string {
  return `${prefix}-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
}

export function DapurProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState<DapurState>(() => ({
    plan: null,
    ...createSeedData(),
  }));
  const [hydrated, setHydrated] = useState(false);
  const [toasts, setToasts] = useState<ToastMessage[]>([]);
  const [upgradeModalOpen, setUpgradeModalOpen] = useState(false);
  const [upgradeFeatureName, setUpgradeFeatureName] = useState("Fitur Pro");

  useEffect(() => {
    const loaded = loadDapurState();
    setState(loaded);
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    saveDapurState(state);
  }, [state, hydrated]);

  const dismissToast = useCallback((id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const showToast = useCallback(
    (text: string, type: ToastMessage["type"] = "success") => {
      const id = makeId("toast");
      setToasts((prev) => [...prev, { id, text, type }]);
      setTimeout(() => {
        setToasts((prev) => prev.filter((t) => t.id !== id));
      }, 4000);
    },
    []
  );

  const openUpgradeModal = useCallback((featureName = "Fitur Pro") => {
    setUpgradeFeatureName(featureName);
    setUpgradeModalOpen(true);
  }, []);

  const closeUpgradeModal = useCallback(() => {
    setUpgradeModalOpen(false);
  }, []);

  const loginAs = useCallback(
    (plan: AccountPlan) => {
      setState((prev) => ({ ...prev, plan }));
      setUpgradeModalOpen(false);
      showToast(
        plan === "pro"
          ? "Masuk sebagai Dapur Ibu Sari (Pro) — Semua fitur aktif!"
          : "Masuk sebagai Dapur Ibu Sari (Gratis) — 3 fitur utama aktif.",
        "info"
      );
    },
    [showToast]
  );

  const logout = useCallback(() => {
    setState((prev) => ({ ...prev, plan: null }));
  }, []);

  const resetDemoData = useCallback(() => {
    setState((prev) => resetDapurState(prev.plan));
    showToast("Data demo berhasil dikembalikan ke awal.", "info");
  }, [showToast]);

  const addIngredient = useCallback(
    (ing: Omit<Ingredient, "id">) => {
      const newIng: Ingredient = { ...ing, id: makeId("ing") };
      setState((prev) => ({
        ...prev,
        ingredients: [newIng, ...prev.ingredients],
      }));
      showToast(`Bahan "${ing.name}" berhasil ditambahkan!`);
    },
    [showToast]
  );

  const updateIngredient = useCallback(
    (id: string, updates: Partial<Omit<Ingredient, "id">>) => {
      const target = state.ingredients.find((i) => i.id === id);
      const affectedCount = countProductsUsingIngredient(id, state.products);
      const name = updates.name ?? target?.name ?? "Bahan";

      setState((prev) => ({
        ...prev,
        ingredients: prev.ingredients.map((i) =>
          i.id === id ? { ...i, ...updates } : i
        ),
      }));

      if (affectedCount > 0) {
        showToast(
          `Harga ${name} diperbarui! Modal ${affectedCount} resep otomatis ikut berubah.`
        );
      } else {
        showToast(`Data bahan ${name} diperbarui.`);
      }
    },
    [state.ingredients, state.products, showToast]
  );

  const deleteIngredient = useCallback(
    (id: string) => {
      setState((prev) => ({
        ...prev,
        ingredients: prev.ingredients.filter((i) => i.id !== id),
        products: prev.products.map((p) => ({
          ...p,
          recipes: p.recipes.filter((r) => r.ingredientId !== id),
        })),
      }));
      showToast("Bahan baku dihapus.", "info");
    },
    [showToast]
  );

  const addProduct = useCallback(
    (prod: Omit<Product, "id">): Product => {
      const newProd: Product = { ...prod, id: makeId("prod") };
      setState((prev) => ({
        ...prev,
        products: [newProd, ...prev.products],
      }));
      showToast(`Resep "${prod.name}" berhasil disimpan!`);
      return newProd;
    },
    [showToast]
  );

  const updateProduct = useCallback(
    (id: string, updates: Partial<Omit<Product, "id">>) => {
      setState((prev) => ({
        ...prev,
        products: prev.products.map((p) =>
          p.id === id ? { ...p, ...updates } : p
        ),
      }));
      showToast("Perubahan resep & harga jual berhasil disimpan!");
    },
    [showToast]
  );

  const deleteProduct = useCallback(
    (id: string) => {
      setState((prev) => ({
        ...prev,
        products: prev.products.filter((p) => p.id !== id),
      }));
      showToast("Resep produk dihapus.", "info");
    },
    [showToast]
  );

  const toggleCatalogProduct = useCallback((id: string) => {
    setState((prev) => ({
      ...prev,
      products: prev.products.map((p) =>
        p.id === id ? { ...p, isInCatalog: !p.isInCatalog } : p
      ),
    }));
  }, []);

  const addOrder = useCallback(
    (order: Omit<Order, "id" | "createdAt">) => {
      const today = new Date().toISOString().slice(0, 10);
      const newOrder: Order = {
        ...order,
        id: makeId("ord"),
        createdAt: today,
      };
      setState((prev) => ({
        ...prev,
        orders: [newOrder, ...prev.orders],
      }));
      showToast(`Pesanan "${order.customerName}" berhasil dicatat!`);
    },
    [showToast]
  );

  const updateOrderStatus = useCallback(
    (id: string, status: OrderStatus) => {
      setState((prev) => ({
        ...prev,
        orders: prev.orders.map((o) => (o.id === id ? { ...o, status } : o)),
      }));
      if (status === "Selesai") {
        showToast("Pesanan ditandai Selesai & otomatis masuk Rekap Untung!");
      } else {
        showToast(`Status pesanan diubah menjadi "${status}".`, "info");
      }
    },
    [showToast]
  );

  const deleteOrder = useCallback(
    (id: string) => {
      setState((prev) => ({
        ...prev,
        orders: prev.orders.filter((o) => o.id !== id),
      }));
      showToast("Pesanan dihapus.", "info");
    },
    [showToast]
  );

  return (
    <DapurContext.Provider
      value={{
        state,
        hydrated,
        toasts,
        upgradeModalOpen,
        upgradeFeatureName,
        showToast,
        dismissToast,
        openUpgradeModal,
        closeUpgradeModal,
        loginAs,
        logout,
        resetDemoData,
        addIngredient,
        updateIngredient,
        deleteIngredient,
        addProduct,
        updateProduct,
        deleteProduct,
        toggleCatalogProduct,
        addOrder,
        updateOrderStatus,
        deleteOrder,
      }}
    >
      {children}
    </DapurContext.Provider>
  );
}

export function useDapur() {
  const ctx = useContext(DapurContext);
  if (!ctx) {
    throw new Error("useDapur harus dipakai di dalam DapurProvider");
  }
  return ctx;
}
