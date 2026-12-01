"use client";

import { useEffect, useState } from "react";
import { Ingredient, Product } from "@/lib/types";
import {
  calculateProductCost,
  formatRupiah,
  getIngredientUnitPrice,
  recommendSellingPrice,
} from "@/lib/calculations";
import { Check, SlidersHorizontal, Sparkles, X } from "lucide-react";

interface ProductPricingModalProps {
  product: Product | null;
  ingredients: Ingredient[];
  onClose: () => void;
  onSavePrice: (productId: string, newSellingPrice: number) => void;
}

const QUICK_CHIPS = [
  { label: "Untung 30%", markup: 30 },
  { label: "Untung 50%", markup: 50 },
  { label: "Untung 100%", markup: 100 },
];

export function ProductPricingModal({
  product,
  ingredients,
  onClose,
  onSavePrice,
}: ProductPricingModalProps) {
  const [mode, setMode] = useState<"slider" | "manual">("slider");
  const [targetMarkup, setTargetMarkup] = useState(50);
  const [manualPrice, setManualPrice] = useState("");

  useEffect(() => {
    if (!product) return;
    const cost = calculateProductCost(product, ingredients);
    setTargetMarkup(Math.max(10, Math.min(150, cost.markupPercent || 50)));
    setManualPrice(String(product.sellingPrice));
    setMode("slider");
  }, [product, ingredients]);

  if (!product) return null;

  const cost = calculateProductCost(product, ingredients);
  const ingredientMap = new Map(ingredients.map((i) => [i.id, i]));

  const previewSellingPrice =
    mode === "manual"
      ? Math.max(0, Number(manualPrice) || 0)
      : recommendSellingPrice(cost.hppPerUnit, targetMarkup);

  const previewProfit = previewSellingPrice - cost.hppPerUnit;
  const previewMargin =
    previewSellingPrice > 0
      ? Math.round((previewProfit / previewSellingPrice) * 100)
      : 0;

  return (
    <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-[#331B16]/55 backdrop-blur-xs p-0 sm:p-4">
      <div className="bg-[#FFFCF9] rounded-t-3xl sm:rounded-3xl max-w-xl w-full max-h-[92vh] flex flex-col border-[1.5px] border-[#4A2B24] shadow-[5px_5px_0px_#4A2B24] overflow-hidden">
        {/* Header */}
        <div className="px-6 py-4 border-b border-[#EBD5CB] flex items-center justify-between gap-3 bg-[#FCEAE4]/60">
          <div>
            <span className="text-[11px] font-extrabold uppercase tracking-wider text-[#A45250]">
              Rincian Resep &amp; Rekomendasi Harga Jual
            </span>
            <h3 className="text-lg font-extrabold text-[#4A2B24]">
              {product.name}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-2 rounded-full text-[#7D5B53] hover:text-[#4A2B24] hover:bg-[#FCEAE4] cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Body */}
        <div className="p-6 overflow-y-auto space-y-6">
          {/* Rincian Modal Bahan */}
          <div>
            <h4 className="text-xs font-extrabold uppercase tracking-wider text-[#7D5B53] mb-2.5">
              Rincian Bahan (Hasil Jadi: {product.yieldCount}{" "}
              {product.yieldUnit})
            </h4>
            <div className="bg-[#FFF8F4] rounded-2xl border-[1.5px] border-[#E8D2C8] divide-y divide-[#EFE0D8] text-sm">
              {product.recipes.map((r) => {
                const ing = ingredientMap.get(r.ingredientId);
                if (!ing) return null;
                const lineCost = Math.round(
                  getIngredientUnitPrice(ing) * r.amount
                );
                return (
                  <div
                    key={r.ingredientId}
                    className="px-4 py-2.5 flex items-center justify-between gap-2"
                  >
                    <div>
                      <span className="font-bold text-[#4A2B24]">
                        {ing.name}
                      </span>
                      <span className="text-xs text-[#7D5B53] ml-2">
                        ({r.amount} {ing.unit})
                      </span>
                    </div>
                    <span className="font-bold text-[#4A2B24] tabular-nums">
                      {formatRupiah(lineCost)}
                    </span>
                  </div>
                );
              })}

              <div className="px-4 py-2.5 flex items-center justify-between gap-2 bg-[#FCEAE4]/45">
                <span className="text-xs font-bold text-[#6B4A43]">
                  Modal Bahan per {product.yieldUnit}
                </span>
                <span className="font-extrabold text-[#4A2B24] tabular-nums">
                  {formatRupiah(cost.ingredientCostPerUnit)}
                </span>
              </div>

              <div className="px-4 py-2.5 flex items-center justify-between gap-2 bg-[#FCEAE4]/45">
                <span className="text-xs font-bold text-[#6B4A43]">
                  Biaya Gas, Listrik &amp; Kemasan
                </span>
                <span className="font-extrabold text-[#4A2B24] tabular-nums">
                  +{formatRupiah(cost.overheadPerUnit)}
                </span>
              </div>
            </div>
          </div>

          {/* Rekomendasi Harga Jual */}
          <div>
            <div className="flex items-center gap-2 mb-3">
              <SlidersHorizontal className="w-4 h-4 text-[#A45250]" />
              <h4 className="text-sm font-extrabold text-[#4A2B24]">
                Pilih Target Untung Ibu
              </h4>
            </div>

            {/* Quick Chips */}
            <div className="flex flex-wrap gap-2 mb-4">
              {QUICK_CHIPS.map((chip) => {
                const active =
                  mode === "slider" && targetMarkup === chip.markup;
                return (
                  <button
                    key={chip.label}
                    type="button"
                    onClick={() => {
                      setMode("slider");
                      setTargetMarkup(chip.markup);
                    }}
                    className={`px-4 py-2 rounded-full text-xs font-extrabold border-[1.5px] transition cursor-pointer ${
                      active
                        ? "bg-[#A45250] text-[#FFFCF9] border-[#4A2B24] shadow-[2px_2px_0px_#4A2B24]"
                        : "bg-[#FFFCF9] text-[#4A2B24] border-[#DEC7BC] hover:border-[#4A2B24]"
                    }`}
                  >
                    {chip.label}
                  </button>
                );
              })}
              <button
                type="button"
                onClick={() => {
                  setMode("manual");
                  setManualPrice(String(previewSellingPrice));
                }}
                className={`px-4 py-2 rounded-full text-xs font-extrabold border-[1.5px] transition cursor-pointer ${
                  mode === "manual"
                    ? "bg-[#4A2B24] text-[#FFFCF9] border-[#4A2B24]"
                    : "bg-[#FFFCF9] text-[#4A2B24] border-[#DEC7BC] hover:border-[#4A2B24]"
                }`}
              >
                Ketik Sendiri (Rp)
              </button>
            </div>

            {/* Slider atau Input Manual */}
            {mode === "slider" ? (
              <div className="bg-[#FCEAE4]/70 border-[1.5px] border-[#E2C2B6] rounded-2xl p-4 mb-4">
                <div className="flex items-center justify-between text-xs font-bold text-[#4A2B24] mb-2">
                  <span>Geser Persentase Untung</span>
                  <span className="text-sm font-extrabold text-[#7B2D2C] tabular-nums">
                    +{targetMarkup}% dari modal
                  </span>
                </div>
                <input
                  type="range"
                  min={10}
                  max={150}
                  step={5}
                  value={targetMarkup}
                  onChange={(e) => setTargetMarkup(Number(e.target.value))}
                  className="w-full h-2 rounded-lg cursor-pointer"
                />
                <div className="flex justify-between text-[11px] font-semibold text-[#7D5B53] mt-1">
                  <span>10%</span>
                  <span>50%</span>
                  <span>100%</span>
                  <span>150%</span>
                </div>
              </div>
            ) : (
              <div className="bg-[#FFF8F4] border-[1.5px] border-[#E2C2B6] rounded-2xl p-4 mb-4">
                <label className="block text-xs font-bold text-[#4A2B24] mb-1.5">
                  Harga Jual per {product.yieldUnit} (Rp)
                </label>
                <input
                  type="number"
                  min={0}
                  step={500}
                  value={manualPrice}
                  onChange={(e) => setManualPrice(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl border-[1.5px] border-[#4A2B24] bg-white text-lg font-extrabold text-[#4A2B24] focus:outline-none focus:ring-2 focus:ring-[#A45250]"
                />
              </div>
            )}

            {/* Kotak Hasil Besar (Warm Bakery Maroon Card) */}
            <div className="rounded-3xl bg-[#7B2D2C] text-[#FFFCF9] border-[1.5px] border-[#4A2B24] shadow-[4px_4px_0px_#4A2B24] p-5 space-y-3">
              <div className="flex items-center justify-between text-sm text-[#FCEAE4]">
                <span>Modal per {product.yieldUnit}</span>
                <span className="font-extrabold text-white tabular-nums">
                  {formatRupiah(cost.hppPerUnit)}
                </span>
              </div>

              <div className="py-3 border-y border-white/20 flex items-center justify-between gap-2">
                <div>
                  <span className="text-xs font-extrabold uppercase tracking-wider text-[#F8D5A3] flex items-center gap-1">
                    <Sparkles className="w-3.5 h-3.5" /> Rekomendasi Harga Jual
                  </span>
                  <span className="text-[11px] text-[#FCEAE4]/80">
                    {mode === "slider"
                      ? "Sudah dibulatkan biar enak dilihat pembeli"
                      : "Sesuai harga yang Ibu ketik"}
                  </span>
                </div>
                <span className="text-2xl sm:text-3xl font-extrabold text-[#F8D5A3] tabular-nums">
                  {formatRupiah(previewSellingPrice)}
                </span>
              </div>

              <div className="flex items-center justify-between text-sm">
                <span className="text-[#FCEAE4]">
                  Untung Bersih per {product.yieldUnit}
                </span>
                <span
                  className={`font-extrabold text-base tabular-nums ${
                    previewProfit > 0 ? "text-[#A7F3D0]" : "text-[#FECACA]"
                  }`}
                >
                  {previewProfit >= 0 ? "+" : ""}
                  {formatRupiah(previewProfit)} ({previewMargin}%)
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Footer Action */}
        <div className="p-4 sm:p-5 border-t border-[#EBD5CB] bg-[#FFFCF9] flex gap-3">
          <button
            type="button"
            onClick={onClose}
            className="px-5 py-3.5 rounded-full border-[1.5px] border-[#DEC7BC] text-[#7D5B53] font-bold text-sm hover:bg-[#FCEAE4]/60 transition cursor-pointer"
          >
            Batal
          </button>
          <button
            type="button"
            onClick={() => {
              onSavePrice(product.id, previewSellingPrice);
              onClose();
            }}
            className="flex-1 py-3.5 px-5 rounded-full bg-[#2F7A57] hover:bg-[#246346] text-[#FFFCF9] border-[1.5px] border-[#4A2B24] shadow-[3px_3px_0px_#4A2B24] font-extrabold text-sm transition cursor-pointer flex items-center justify-center gap-2"
          >
            <Check className="w-4 h-4" />
            Simpan Harga ({formatRupiah(previewSellingPrice)})
          </button>
        </div>
      </div>
    </div>
  );
}
