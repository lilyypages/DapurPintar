"use client";

import React, { Suspense, useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { AppShell } from "@/components/AppShell";
import { ProductPricingModal } from "@/components/ProductPricingModal";
import { useDapur } from "@/context/DapurContext";
import {
  calculateProductCost,
  countProductsUsingIngredient,
  formatRupiah,
  getIngredientUnitPrice,
} from "@/lib/calculations";
import {
  Ingredient,
  Product,
  ProductCategory,
  RecipeItem,
  UnitType,
} from "@/lib/types";
import {
  Calculator,
  ChefHat,
  Edit3,
  Package,
  Plus,
  SlidersHorizontal,
  Trash2,
  X,
} from "lucide-react";

const CATEGORIES: ProductCategory[] = [
  "Kue Basah",
  "Kue Kering",
  "Gorengan",
  "Bakery",
  "Minuman & Kemasan",
];

function BahanResepContent() {
  const searchParams = useSearchParams();
  const {
    state,
    addIngredient,
    updateIngredient,
    deleteIngredient,
    addProduct,
    updateProduct,
    deleteProduct,
  } = useDapur();

  const [activeTab, setActiveTab] = useState<"bahan" | "resep">("bahan");

  // Modal Tambah/Edit Bahan
  const [ingModalOpen, setIngModalOpen] = useState(false);
  const [editingIng, setEditingIng] = useState<Ingredient | null>(null);
  const [ingName, setIngName] = useState("");
  const [ingPrice, setIngPrice] = useState("");
  const [ingQty, setIngQty] = useState("");
  const [ingUnit, setIngUnit] = useState<UnitType>("gram");

  // Modal Tambah/Edit Resep
  const [recipeModalOpen, setRecipeModalOpen] = useState(false);
  const [editingProd, setEditingProd] = useState<Product | null>(null);
  const [prodName, setProdName] = useState("");
  const [prodCategory, setProdCategory] =
    useState<ProductCategory>("Kue Basah");
  const [prodYield, setProdYield] = useState("10");
  const [prodYieldUnit, setProdYieldUnit] = useState("pcs");
  const [prodOverhead, setProdOverhead] = useState("500");
  const [prodRecipes, setProdRecipes] = useState<RecipeItem[]>([]);

  // Modal Detail Resep + Rekomendasi Harga Jual
  const [pricingProductId, setPricingProductId] = useState<string | null>(null);

  useEffect(() => {
    const tabParam = searchParams.get("tab");
    const productParam = searchParams.get("product");
    if (tabParam === "resep") {
      setActiveTab("resep");
    }
    if (productParam) {
      setActiveTab("resep");
      setPricingProductId(productParam);
    }
  }, [searchParams]);

  const pricingProduct =
    state.products.find((p) => p.id === pricingProductId) ?? null;

  // --- Handlers Bahan ---
  const openAddIngredient = () => {
    setEditingIng(null);
    setIngName("");
    setIngPrice("");
    setIngQty("1000");
    setIngUnit("gram");
    setIngModalOpen(true);
  };

  const openEditIngredient = (ing: Ingredient) => {
    setEditingIng(ing);
    setIngName(ing.name);
    setIngPrice(String(ing.buyPrice));
    setIngQty(String(ing.buyQuantity));
    setIngUnit(ing.unit);
    setIngModalOpen(true);
  };

  const handleSubmitIngredient = (e: React.FormEvent) => {
    e.preventDefault();
    const priceNum = Number(ingPrice);
    const qtyNum = Number(ingQty);
    if (!ingName.trim() || priceNum <= 0 || qtyNum <= 0) return;

    if (editingIng) {
      updateIngredient(editingIng.id, {
        name: ingName.trim(),
        buyPrice: priceNum,
        buyQuantity: qtyNum,
        unit: ingUnit,
      });
    } else {
      addIngredient({
        name: ingName.trim(),
        buyPrice: priceNum,
        buyQuantity: qtyNum,
        unit: ingUnit,
      });
    }
    setIngModalOpen(false);
  };

  // --- Handlers Resep ---
  const openAddRecipe = () => {
    setEditingProd(null);
    setProdName("");
    setProdCategory("Kue Basah");
    setProdYield("10");
    setProdYieldUnit("pcs");
    setProdOverhead("500");
    const firstIng = state.ingredients[0];
    setProdRecipes(
      firstIng ? [{ ingredientId: firstIng.id, amount: 100 }] : []
    );
    setRecipeModalOpen(true);
  };

  const openEditRecipe = (prod: Product) => {
    setEditingProd(prod);
    setProdName(prod.name);
    setProdCategory(prod.category);
    setProdYield(String(prod.yieldCount));
    setProdYieldUnit(prod.yieldUnit);
    setProdOverhead(String(prod.overheadPerUnit));
    setProdRecipes(
      prod.recipes.length > 0
        ? prod.recipes.map((r) => ({ ...r }))
        : state.ingredients[0]
          ? [{ ingredientId: state.ingredients[0].id, amount: 100 }]
          : []
    );
    setRecipeModalOpen(true);
  };

  const addRecipeRow = () => {
    const usedIds = new Set(prodRecipes.map((r) => r.ingredientId));
    const nextIng =
      state.ingredients.find((i) => !usedIds.has(i.id)) ?? state.ingredients[0];
    if (!nextIng) return;
    setProdRecipes((prev) => [
      ...prev,
      { ingredientId: nextIng.id, amount: 100 },
    ]);
  };

  const updateRecipeRow = (
    idx: number,
    field: "ingredientId" | "amount",
    value: string
  ) => {
    setProdRecipes((prev) =>
      prev.map((row, i) =>
        i === idx
          ? {
              ...row,
              [field]: field === "amount" ? Number(value) || 0 : value,
            }
          : row
      )
    );
  };

  const removeRecipeRow = (idx: number) => {
    setProdRecipes((prev) => prev.filter((_, i) => i !== idx));
  };

  const previewDraftProduct: Product = {
    id: "draft",
    name: prodName || "Resep Baru",
    category: prodCategory,
    yieldCount: Math.max(1, Number(prodYield) || 1),
    yieldUnit: prodYieldUnit || "pcs",
    overheadPerUnit: Math.max(0, Number(prodOverhead) || 0),
    sellingPrice: 0,
    isInCatalog: true,
    recipes: prodRecipes.filter((r) => r.amount > 0),
  };
  const draftCost = calculateProductCost(
    previewDraftProduct,
    state.ingredients
  );

  const handleSubmitRecipe = (e: React.FormEvent) => {
    e.preventDefault();
    const validRecipes = prodRecipes.filter((r) => r.amount > 0);
    if (!prodName.trim() || validRecipes.length === 0) return;

    const yieldCount = Math.max(1, Number(prodYield) || 1);
    const overheadPerUnit = Math.max(0, Number(prodOverhead) || 0);

    if (editingProd) {
      updateProduct(editingProd.id, {
        name: prodName.trim(),
        category: prodCategory,
        yieldCount,
        yieldUnit: prodYieldUnit.trim() || "pcs",
        overheadPerUnit,
        recipes: validRecipes,
      });
      setRecipeModalOpen(false);
    } else {
      const defaultPrice =
        Math.ceil((draftCost.hppPerUnit * 1.5) / 500) * 500 || 5000;
      const created = addProduct({
        name: prodName.trim(),
        category: prodCategory,
        yieldCount,
        yieldUnit: prodYieldUnit.trim() || "pcs",
        overheadPerUnit,
        sellingPrice: defaultPrice,
        isInCatalog: true,
        recipes: validRecipes,
      });
      setRecipeModalOpen(false);
      setPricingProductId(created.id);
    }
  };

  return (
    <AppShell
      title="Bahan & Resep Dapur"
      subtitle="Ubah harga bahan di satu tempat, modal semua kue otomatis ikut menyesuaikan."
      action={
        activeTab === "bahan" ? (
          <button
            type="button"
            onClick={openAddIngredient}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full bakery-btn-primary text-sm font-extrabold cursor-pointer"
          >
            <Plus className="w-4 h-4" />
            Tambah Bahan
          </button>
        ) : (
          <button
            type="button"
            onClick={openAddRecipe}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full bakery-btn-primary text-sm font-extrabold cursor-pointer"
          >
            <Plus className="w-4 h-4" />
            Buat Resep Baru
          </button>
        )
      }
    >
      {/* 2 Tab Besar */}
      <div className="bg-[#FFFCF9] p-1.5 rounded-2xl border-[1.5px] border-[#4A2B24] shadow-[3px_3px_0px_#4A2B24] grid grid-cols-2 gap-2 mb-6">
        <button
          type="button"
          onClick={() => setActiveTab("bahan")}
          className={`py-3 px-4 rounded-xl text-sm font-extrabold flex items-center justify-center gap-2 transition cursor-pointer ${
            activeTab === "bahan"
              ? "bg-[#A45250] text-[#FFFCF9]"
              : "text-[#6B4A43] hover:bg-[#FCEAE4]"
          }`}
        >
          <Package className="w-4 h-4" />
          Daftar Bahan ({state.ingredients.length})
        </button>
        <button
          type="button"
          onClick={() => setActiveTab("resep")}
          className={`py-3 px-4 rounded-xl text-sm font-extrabold flex items-center justify-center gap-2 transition cursor-pointer ${
            activeTab === "resep"
              ? "bg-[#A45250] text-[#FFFCF9]"
              : "text-[#6B4A43] hover:bg-[#FCEAE4]"
          }`}
        >
          <ChefHat className="w-4 h-4" />
          Resep Kue ({state.products.length})
        </button>
      </div>

      {/* TAB 1: DAFTAR BAHAN BAKU */}
      {activeTab === "bahan" && (
        <div className="space-y-3">
          {state.ingredients.map((ing) => {
            const usedCount = countProductsUsingIngredient(
              ing.id,
              state.products
            );
            const unitPrice = getIngredientUnitPrice(ing);

            return (
              <div
                key={ing.id}
                className="bakery-card-soft rounded-2xl p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:border-[#A45250] transition"
              >
                <div className="space-y-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <h3 className="font-extrabold text-[#4A2B24] text-base">
                      {ing.name}
                    </h3>
                    {usedCount > 0 && (
                      <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-[#FCEAE4] text-[#7B2D2C] border border-[#E2C2B6]">
                        Dipakai {usedCount} resep
                      </span>
                    )}
                  </div>
                  <p className="text-sm font-bold text-[#4A2B24] tabular-nums">
                    {formatRupiah(ing.buyPrice)}{" "}
                    <span className="text-[#7D5B53] font-medium">
                      / {ing.buyQuantity.toLocaleString("id-ID")} {ing.unit}
                    </span>
                  </p>
                  <p className="text-xs text-[#9C7D74] font-medium tabular-nums">
                    Setara Rp{unitPrice.toFixed(1).replace(/\.0$/, "")} per{" "}
                    {ing.unit}
                  </p>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => openEditIngredient(ing)}
                    className="flex-1 sm:flex-none inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-full bakery-btn-secondary font-bold text-xs cursor-pointer"
                  >
                    <Edit3 className="w-3.5 h-3.5 text-[#A45250]" />
                    Ubah Harga
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      if (
                        window.confirm(
                          `Hapus bahan "${ing.name}" dari daftar bahan baku?`
                        )
                      ) {
                        deleteIngredient(ing.id);
                      }
                    }}
                    className="p-2.5 rounded-full text-[#A78B83] hover:text-[#B93838] hover:bg-[#FCE8E6] transition cursor-pointer"
                    aria-label="Hapus bahan"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* TAB 2: RESEP SAYA */}
      {activeTab === "resep" && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {state.products.map((prod) => {
            const cost = calculateProductCost(prod, state.ingredients);
            const marginColor =
              cost.status === "cuan"
                ? "bg-[#EAF6EF] text-[#2F7A57] border-[#2F7A57]/30"
                : cost.status === "standar"
                  ? "bg-[#FEF4E1] text-[#9A631B] border-[#D49538]/40"
                  : "bg-[#FCE8E6] text-[#B93838] border-[#B93838]/30";

            return (
              <div
                key={prod.id}
                className="bakery-card-soft hover:border-[#4A2B24] rounded-3xl p-5 transition flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-start justify-between gap-2 mb-2">
                    <div>
                      <span className="text-[11px] font-bold uppercase tracking-wider text-[#A45250]">
                        {prod.category} • Jadi {prod.yieldCount}{" "}
                        {prod.yieldUnit}
                      </span>
                      <h3 className="text-lg font-extrabold text-[#4A2B24] leading-snug mt-0.5">
                        {prod.name}
                      </h3>
                    </div>
                    <span
                      className={`text-xs font-extrabold px-2.5 py-1 rounded-full border shrink-0 tabular-nums ${marginColor}`}
                    >
                      Untung {cost.marginPercent}%
                    </span>
                  </div>

                  {/* Modal & Harga Jual */}
                  <div className="mt-4 grid grid-cols-2 gap-2.5 bg-[#FFF6F2] p-3.5 rounded-2xl border border-[#EBD5CB]">
                    <div>
                      <p className="text-[11px] font-semibold text-[#7D5B53]">
                        Modal / {prod.yieldUnit}
                      </p>
                      <p className="text-base font-extrabold text-[#4A2B24] tabular-nums mt-0.5">
                        {formatRupiah(cost.hppPerUnit)}
                      </p>
                    </div>
                    <div>
                      <p className="text-[11px] font-semibold text-[#7D5B53]">
                        Harga Jual
                      </p>
                      <p className="text-base font-extrabold text-[#7B2D2C] tabular-nums mt-0.5">
                        {formatRupiah(cost.sellingPrice)}
                      </p>
                    </div>
                  </div>

                  <p className="text-xs text-[#7D5B53] mt-3 font-medium">
                    {prod.recipes.length} bahan • Untung bersih{" "}
                    <strong className="text-[#2F7A57] tabular-nums">
                      +{formatRupiah(cost.profitPerUnit)}/{prod.yieldUnit}
                    </strong>
                  </p>
                </div>

                <div className="mt-4 pt-4 border-t border-[#F0DDD4] flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setPricingProductId(prod.id)}
                    className="flex-1 inline-flex items-center justify-center gap-1.5 py-2.5 px-4 rounded-full bakery-btn-primary text-xs font-bold cursor-pointer"
                  >
                    <SlidersHorizontal className="w-3.5 h-3.5" />
                    Atur Harga Jual
                  </button>
                  <button
                    type="button"
                    onClick={() => openEditRecipe(prod)}
                    className="p-2.5 rounded-full bg-[#FCEAE4] hover:bg-[#F5D6CB] text-[#4A2B24] transition cursor-pointer"
                    title="Ubah Resep"
                  >
                    <Edit3 className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      if (window.confirm(`Hapus resep "${prod.name}"?`)) {
                        deleteProduct(prod.id);
                      }
                    }}
                    className="p-2.5 rounded-full text-[#A78B83] hover:text-[#B93838] hover:bg-[#FCE8E6] transition cursor-pointer"
                    title="Hapus Resep"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* MODAL TAMBAH / UBAH BAHAN */}
      {ingModalOpen && (
        <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-[#331B16]/55 backdrop-blur-xs p-0 sm:p-4">
          <form
            onSubmit={handleSubmitIngredient}
            className="bg-[#FFFCF9] rounded-t-3xl sm:rounded-3xl max-w-md w-full p-6 border-[1.5px] border-[#4A2B24] shadow-[5px_5px_0px_#4A2B24]"
          >
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-extrabold text-[#4A2B24]">
                {editingIng ? "Ubah Harga Bahan" : "Tambah Bahan Baru"}
              </h3>
              <button
                type="button"
                onClick={() => setIngModalOpen(false)}
                className="p-1.5 rounded-full text-[#7D5B53] hover:bg-[#FCEAE4] cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-[#4A2B24] mb-1.5">
                  Nama Bahan
                </label>
                <input
                  type="text"
                  required
                  placeholder="Contoh: Telur Ayam, Mentega, Tepung"
                  value={ingName}
                  onChange={(e) => setIngName(e.target.value)}
                  className="w-full px-4 py-3 rounded-2xl border-[1.5px] border-[#DFC4BA] bg-white text-sm font-semibold text-[#4A2B24] focus:outline-none focus:border-[#4A2B24]"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-[#4A2B24] mb-1.5">
                  Harga Beli (Rp)
                </label>
                <input
                  type="number"
                  required
                  min={1}
                  placeholder="Contoh: 28000"
                  value={ingPrice}
                  onChange={(e) => setIngPrice(e.target.value)}
                  className="w-full px-4 py-3 rounded-2xl border-[1.5px] border-[#DFC4BA] bg-white text-sm font-extrabold text-[#4A2B24] focus:outline-none focus:border-[#4A2B24]"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-[#4A2B24] mb-1.5">
                  Berat / Isi Kemasan
                </label>
                <div className="grid grid-cols-3 gap-2">
                  <input
                    type="number"
                    required
                    min={1}
                    placeholder="1000"
                    value={ingQty}
                    onChange={(e) => setIngQty(e.target.value)}
                    className="col-span-2 px-4 py-3 rounded-2xl border-[1.5px] border-[#DFC4BA] bg-white text-sm font-extrabold text-[#4A2B24] focus:outline-none focus:border-[#4A2B24]"
                  />
                  <select
                    value={ingUnit}
                    onChange={(e) => setIngUnit(e.target.value as UnitType)}
                    className="px-3 py-3 rounded-2xl border-[1.5px] border-[#DFC4BA] text-sm font-bold bg-white text-[#4A2B24] focus:outline-none focus:border-[#4A2B24]"
                  >
                    <option value="gram">gram</option>
                    <option value="ml">ml</option>
                    <option value="pcs">pcs</option>
                  </select>
                </div>
              </div>
            </div>

            <div className="mt-6 flex gap-2.5">
              <button
                type="button"
                onClick={() => setIngModalOpen(false)}
                className="px-5 py-3 rounded-full border-[1.5px] border-[#DFC4BA] text-[#7D5B53] text-sm font-bold cursor-pointer"
              >
                Batal
              </button>
              <button
                type="submit"
                className="flex-1 py-3 px-4 rounded-full bakery-btn-primary text-sm font-extrabold cursor-pointer"
              >
                {editingIng ? "Simpan Harga Baru" : "Simpan Bahan"}
              </button>
            </div>
          </form>
        </div>
      )}

      {/* MODAL BUAT / EDIT RESEP */}
      {recipeModalOpen && (
        <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-[#331B16]/55 backdrop-blur-xs p-0 sm:p-4">
          <form
            onSubmit={handleSubmitRecipe}
            className="bg-[#FFFCF9] rounded-t-3xl sm:rounded-3xl max-w-xl w-full max-h-[92vh] flex flex-col border-[1.5px] border-[#4A2B24] shadow-[5px_5px_0px_#4A2B24] overflow-hidden"
          >
            <div className="px-6 py-4 border-b border-[#EBD5CB] flex items-center justify-between bg-[#FCEAE4]/60">
              <h3 className="text-lg font-extrabold text-[#4A2B24]">
                {editingProd ? "Ubah Resep Kue" : "Catat Resep Baru"}
              </h3>
              <button
                type="button"
                onClick={() => setRecipeModalOpen(false)}
                className="p-1.5 rounded-full text-[#7D5B53] hover:bg-[#FCEAE4] cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 overflow-y-auto space-y-5">
              {/* 1. Info Produk */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div className="sm:col-span-2">
                  <label className="block text-xs font-bold text-[#4A2B24] mb-1">
                    Nama Kue / Snack
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="Contoh: Kastengel Keju 500gr, Pastel Ayam"
                    value={prodName}
                    onChange={(e) => setProdName(e.target.value)}
                    className="w-full px-4 py-3 rounded-2xl border-[1.5px] border-[#DFC4BA] bg-white text-sm font-semibold text-[#4A2B24] focus:outline-none focus:border-[#4A2B24]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-[#4A2B24] mb-1">
                    Kategori
                  </label>
                  <select
                    value={prodCategory}
                    onChange={(e) =>
                      setProdCategory(e.target.value as ProductCategory)
                    }
                    className="w-full px-3.5 py-3 rounded-2xl border-[1.5px] border-[#DFC4BA] text-sm font-semibold bg-white text-[#4A2B24] focus:outline-none focus:border-[#4A2B24]"
                  >
                    {CATEGORIES.map((cat) => (
                      <option key={cat} value={cat}>
                        {cat}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-[#4A2B24] mb-1">
                    Hasil Jadi 1 Resep
                  </label>
                  <div className="grid grid-cols-2 gap-2">
                    <input
                      type="number"
                      required
                      min={1}
                      value={prodYield}
                      onChange={(e) => setProdYield(e.target.value)}
                      className="px-3.5 py-3 rounded-2xl border-[1.5px] border-[#DFC4BA] bg-white text-sm font-extrabold text-[#4A2B24]"
                    />
                    <select
                      value={prodYieldUnit}
                      onChange={(e) => setProdYieldUnit(e.target.value)}
                      className="px-3 py-3 rounded-2xl border-[1.5px] border-[#DFC4BA] text-sm font-semibold bg-white text-[#4A2B24]"
                    >
                      <option value="pcs">pcs</option>
                      <option value="toples">toples</option>
                      <option value="loyang">loyang</option>
                      <option value="box">box</option>
                    </select>
                  </div>
                </div>
              </div>

              {/* 2. Daftar Bahan */}
              <div>
                <div className="flex items-center justify-between mb-2">
                  <label className="text-xs font-extrabold uppercase tracking-wider text-[#7D5B53]">
                    Takaran Bahan Baku
                  </label>
                  <button
                    type="button"
                    onClick={addRecipeRow}
                    className="text-xs font-extrabold text-[#A45250] hover:text-[#7B2D2C] inline-flex items-center gap-1 cursor-pointer"
                  >
                    <Plus className="w-3.5 h-3.5" /> Tambah Bahan Lain
                  </button>
                </div>

                <div className="space-y-2.5">
                  {prodRecipes.map((row, idx) => {
                    const selectedIng = state.ingredients.find(
                      (i) => i.id === row.ingredientId
                    );
                    const rowCost = selectedIng
                      ? Math.round(
                          getIngredientUnitPrice(selectedIng) * row.amount
                        )
                      : 0;

                    return (
                      <div
                        key={idx}
                        className="flex flex-col sm:flex-row sm:items-center gap-2 p-3 rounded-2xl bg-[#FFF6F2] border border-[#E8D2C8]"
                      >
                        <select
                          value={row.ingredientId}
                          onChange={(e) =>
                            updateRecipeRow(idx, "ingredientId", e.target.value)
                          }
                          className="flex-1 px-3 py-2.5 rounded-xl border border-[#DFC4BA] bg-white text-sm font-semibold text-[#4A2B24]"
                        >
                          {state.ingredients.map((ing) => (
                            <option key={ing.id} value={ing.id}>
                              {ing.name} ({ing.unit})
                            </option>
                          ))}
                        </select>

                        <div className="flex items-center gap-2">
                          <input
                            type="number"
                            min={0}
                            step="any"
                            value={row.amount}
                            onChange={(e) =>
                              updateRecipeRow(idx, "amount", e.target.value)
                            }
                            className="w-24 px-3 py-2.5 rounded-xl border border-[#DFC4BA] bg-white text-sm font-extrabold text-right text-[#4A2B24]"
                          />
                          <span className="text-xs font-semibold text-[#7D5B53] w-10">
                            {selectedIng?.unit ?? ""}
                          </span>
                          <span className="text-xs font-bold text-[#4A2B24] w-20 text-right tabular-nums">
                            {formatRupiah(rowCost)}
                          </span>
                          {prodRecipes.length > 1 && (
                            <button
                              type="button"
                              onClick={() => removeRecipeRow(idx)}
                              className="p-1.5 text-[#A78B83] hover:text-[#B93838] cursor-pointer"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* 3. Biaya Tambahan */}
              <div>
                <label className="block text-xs font-bold text-[#4A2B24] mb-1">
                  Biaya Gas, Listrik &amp; Kemasan (per {prodYieldUnit})
                </label>
                <input
                  type="number"
                  min={0}
                  step={100}
                  value={prodOverhead}
                  onChange={(e) => setProdOverhead(e.target.value)}
                  className="w-full px-4 py-3 rounded-2xl border-[1.5px] border-[#DFC4BA] bg-white text-sm font-extrabold text-[#4A2B24] focus:outline-none focus:border-[#4A2B24]"
                />
                <p className="text-[11px] text-[#7D5B53] mt-1">
                  Sudah terisi perkiraan awal supaya tidak rugi di gas/kemasan.
                  Bisa Ibu ubah kapan saja.
                </p>
              </div>

              {/* Live HPP Preview */}
              <div className="rounded-2xl bg-[#FCEAE4] border-[1.5px] border-[#4A2B24] p-4 flex items-center justify-between gap-3">
                <div className="flex items-center gap-2.5">
                  <div className="w-10 h-10 rounded-xl bg-[#A45250] text-[#FFFCF9] flex items-center justify-center shrink-0">
                    <Calculator className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-xs font-extrabold text-[#4A2B24]">
                      Perkiraan Modal per {prodYieldUnit}
                    </p>
                    <p className="text-[11px] text-[#7D5B53] font-medium">
                      Total bahan 1 resep:{" "}
                      {formatRupiah(draftCost.totalIngredientCost)}
                    </p>
                  </div>
                </div>
                <span className="text-xl font-extrabold text-[#7B2D2C] tabular-nums">
                  {formatRupiah(draftCost.hppPerUnit)}
                </span>
              </div>
            </div>

            <div className="p-4 sm:p-5 border-t border-[#EBD5CB] bg-[#FFFCF9] flex gap-2.5">
              <button
                type="button"
                onClick={() => setRecipeModalOpen(false)}
                className="px-5 py-3 rounded-full border-[1.5px] border-[#DFC4BA] text-[#7D5B53] text-sm font-bold cursor-pointer"
              >
                Batal
              </button>
              <button
                type="submit"
                className="flex-1 py-3 px-5 rounded-full bakery-btn-primary text-sm font-extrabold cursor-pointer"
              >
                {editingProd
                  ? "Simpan Perubahan Resep"
                  : "Simpan & Atur Harga Jual"}
              </button>
            </div>
          </form>
        </div>
      )}

      {/* MODAL REKOMENDASI HARGA JUAL */}
      <ProductPricingModal
        product={pricingProduct}
        ingredients={state.ingredients}
        onClose={() => setPricingProductId(null)}
        onSavePrice={(productId, newSellingPrice) =>
          updateProduct(productId, { sellingPrice: newSellingPrice })
        }
      />
    </AppShell>
  );
}

export default function BahanResepPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen flex items-center justify-center bg-[#FFF6F2] text-sm text-[#7D5B53]">
          Memuat Bahan &amp; Resep...
        </div>
      }
    >
      <BahanResepContent />
    </Suspense>
  );
}
