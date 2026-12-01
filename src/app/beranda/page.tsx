"use client";

import Link from "next/link";
import { AppShell } from "@/components/AppShell";
import { SparkleDoodle } from "@/components/BakeryDecor";
import { useDapur } from "@/context/DapurContext";
import { calculateProductCost, formatRupiah } from "@/lib/calculations";
import {
  AlertTriangle,
  ArrowRight,
  Award,
  ChefHat,
  SlidersHorizontal,
  TrendingUp,
} from "lucide-react";

export default function BerandaPage() {
  const { state } = useDapur();

  const mainProducts = state.products.filter(
    (p) => p.category !== "Minuman & Kemasan"
  );
  const productsToAnalyze =
    mainProducts.length > 0 ? mainProducts : state.products;

  const analyzed = productsToAnalyze
    .map((product) => ({
      product,
      cost: calculateProductCost(product, state.ingredients),
    }))
    .sort((a, b) => b.cost.marginPercent - a.cost.marginPercent);

  const mostProfitable = analyzed[0];
  const thinnestMargin = analyzed[analyzed.length - 1];

  return (
    <AppShell
      title="Beranda — Cek Kue Paling Cuan"
      subtitle="Lihat kue mana yang untungnya paling manis dan mana yang perlu disesuaikan harganya."
      action={
        <Link
          href="/bahan-resep"
          className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full bakery-btn-primary text-sm font-bold"
        >
          <ChefHat className="w-4 h-4" />
          Catat Bahan &amp; Resep
        </Link>
      }
    >
      {/* 2 Kartu Highlight Berdampingan */}
      {analyzed.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 mb-7">
          {/* Kartu Hijau Sage: Paling Cuan */}
          <div className="bg-[#EAF6EF] rounded-3xl p-5 sm:p-6 border-[1.5px] border-[#4A2B24] shadow-[4px_4px_0px_#4A2B24] relative">
            <div className="flex items-center justify-between gap-2 mb-3">
              <span className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider bg-[#2F7A57] text-[#FFFCF9] px-3 py-1 rounded-full">
                <Award className="w-3.5 h-3.5" /> Paling Cuan
              </span>
              <span className="text-2xl sm:text-3xl font-extrabold text-[#2F7A57] tabular-nums">
                {mostProfitable.cost.marginPercent}%
              </span>
            </div>

            <h2 className="text-xl sm:text-2xl font-extrabold text-[#4A2B24] leading-tight">
              {mostProfitable.product.name}
            </h2>

            <div className="mt-4 pt-3.5 border-t border-[#2F7A57]/20 flex flex-wrap items-center justify-between gap-2 text-sm text-[#3E5C4E]">
              <span>
                Modal:{" "}
                <strong className="text-[#4A2B24] tabular-nums">
                  {formatRupiah(mostProfitable.cost.hppPerUnit)}
                </strong>
                /{mostProfitable.product.yieldUnit}
              </span>
              <span>
                Untung:{" "}
                <strong className="text-[#2F7A57] tabular-nums">
                  +{formatRupiah(mostProfitable.cost.profitPerUnit)}
                </strong>
              </span>
            </div>
          </div>

          {/* Kartu Merah Berry Lembut: Margin Tipis */}
          <div className="bg-[#FCE8E6] rounded-3xl p-5 sm:p-6 border-[1.5px] border-[#4A2B24] shadow-[4px_4px_0px_#4A2B24] relative">
            <div className="flex items-center justify-between gap-2 mb-3">
              <span className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider bg-[#B93838] text-[#FFFCF9] px-3 py-1 rounded-full">
                <AlertTriangle className="w-3.5 h-3.5" /> Untung Tipis
              </span>
              <span className="text-2xl sm:text-3xl font-extrabold text-[#B93838] tabular-nums">
                {thinnestMargin.cost.marginPercent}%
              </span>
            </div>

            <h2 className="text-xl sm:text-2xl font-extrabold text-[#4A2B24] leading-tight">
              {thinnestMargin.product.name}
            </h2>

            <div className="mt-4 pt-3.5 border-t border-[#B93838]/20 flex flex-wrap items-center justify-between gap-2 text-sm text-[#6E3E3B]">
              <span>
                Untung cuma{" "}
                <strong className="text-[#B93838] tabular-nums">
                  {formatRupiah(thinnestMargin.cost.profitPerUnit)}
                </strong>
                /{thinnestMargin.product.yieldUnit}
              </span>
              <Link
                href={`/bahan-resep?tab=resep&product=${thinnestMargin.product.id}`}
                className="inline-flex items-center gap-1 text-xs font-extrabold bg-[#FFFCF9] text-[#7B2D2C] border-[1.5px] border-[#4A2B24] shadow-[2px_2px_0px_#4A2B24] hover:bg-[#F8D5A3]/40 px-3 py-1.5 rounded-full transition"
              >
                Atur Harga <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        </div>
      ) : (
        <div className="bakery-card-soft rounded-3xl p-8 text-center mb-6">
          <p className="text-[#7D5B53] font-semibold">
            Belum ada resep kue. Yuk catat resep pertama Ibu!
          </p>
        </div>
      )}

      {/* Grafik Batang Horizontal */}
      <section className="bakery-card rounded-3xl p-5 sm:p-7 mb-6">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mb-6">
          <div>
            <h2 className="text-lg sm:text-xl font-extrabold text-[#4A2B24] flex items-center gap-2">
              <TrendingUp className="w-5 h-5 text-[#A45250]" />
              Urutan Keuntungan Semua Kue
            </h2>
            <p className="text-xs text-[#7D5B53] mt-0.5 font-medium">
              Dari yang paling menguntungkan sampai yang tipis. Klik{" "}
              <strong>Atur Harga</strong> kalau mau naikkan harga jual.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2 text-xs font-bold">
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#EAF6EF] text-[#2F7A57] border border-[#2F7A57]/30">
              <span className="w-2 h-2 rounded-full bg-[#2F7A57]" /> Aman (≥35%)
            </span>
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#FEF4E1] text-[#9A631B] border border-[#D49538]/40">
              <span className="w-2 h-2 rounded-full bg-[#D49538]" /> Standar
            </span>
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#FCE8E6] text-[#B93838] border border-[#B93838]/30">
              <span className="w-2 h-2 rounded-full bg-[#B93838]" /> Tipis (&lt;20%)
            </span>
          </div>
        </div>

        <div className="space-y-4">
          {analyzed.map(({ product, cost }) => {
            const barWidth = Math.max(8, Math.min(100, cost.marginPercent));
            const colorSet =
              cost.status === "cuan"
                ? {
                    bar: "bg-[#2F7A57]",
                    badge:
                      "bg-[#EAF6EF] text-[#2F7A57] border-[#2F7A57]/30",
                    label: "Aman / Cuan",
                  }
                : cost.status === "standar"
                  ? {
                      bar: "bg-[#D49538]",
                      badge:
                        "bg-[#FEF4E1] text-[#9A631B] border-[#D49538]/40",
                      label: "Standar",
                    }
                  : {
                      bar: "bg-[#B93838]",
                      badge:
                        "bg-[#FCE8E6] text-[#B93838] border-[#B93838]/30",
                      label: "Tipis — pertimbangkan naikkan harga",
                    };

            return (
              <div
                key={product.id}
                className="p-4 rounded-2xl bg-[#FFF8F4] border-[1.5px] border-[#E8D2C8] hover:border-[#A45250] transition"
              >
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 mb-2.5">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-extrabold text-[#4A2B24]">
                      {product.name}
                    </span>
                    <span
                      className={`text-[11px] font-bold px-2.5 py-0.5 rounded-full border ${colorSet.badge}`}
                    >
                      {colorSet.label}
                    </span>
                  </div>

                  <div className="flex items-center gap-3">
                    <span className="text-sm font-extrabold text-[#4A2B24] tabular-nums">
                      Untung {cost.marginPercent}%{" "}
                      <span className="text-xs font-semibold text-[#7D5B53]">
                        ({formatRupiah(cost.profitPerUnit)}/{product.yieldUnit})
                      </span>
                    </span>
                    <Link
                      href={`/bahan-resep?tab=resep&product=${product.id}`}
                      className="inline-flex items-center gap-1 text-xs font-bold text-[#7B2D2C] bg-[#FCEAE4] hover:bg-[#F6D7CC] border border-[#4A2B24]/25 px-3 py-1 rounded-full transition"
                    >
                      <SlidersHorizontal className="w-3.5 h-3.5" />
                      Atur Harga
                    </Link>
                  </div>
                </div>

                {/* Bar Track */}
                <div className="w-full h-3.5 bg-[#EFE0D8] rounded-full overflow-hidden border border-[#DEC7BC]">
                  <div
                    className={`h-full rounded-full transition-all duration-500 ${colorSet.bar}`}
                    style={{ width: `${barWidth}%` }}
                  />
                </div>

                <div className="mt-2 flex flex-wrap items-center justify-between text-xs text-[#7D5B53] gap-2 font-medium">
                  <span className="tabular-nums">
                    Modal per {product.yieldUnit}:{" "}
                    <strong className="text-[#4A2B24]">
                      {formatRupiah(cost.hppPerUnit)}
                    </strong>
                  </span>
                  <span className="tabular-nums">
                    Harga Jual:{" "}
                    <strong className="text-[#7B2D2C]">
                      {formatRupiah(cost.sellingPrice)}
                    </strong>
                    /{product.yieldUnit}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Ringkasan Dapur + Ilustrasi Toples Kue */}
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
        <div className="bakery-card-soft rounded-3xl p-5 flex flex-col justify-between">
          <p className="text-xs font-bold text-[#7D5B53]">Bahan Tercatat</p>
          <p className="text-2xl sm:text-3xl font-extrabold text-[#4A2B24] mt-1 tabular-nums">
            {state.ingredients.length}{" "}
            <span className="text-xs font-semibold text-[#9C7D74]">bahan</span>
          </p>
        </div>

        <div className="bakery-card-soft rounded-3xl p-5 flex flex-col justify-between">
          <p className="text-xs font-bold text-[#7D5B53]">Resep Kue Ibu</p>
          <p className="text-2xl sm:text-3xl font-extrabold text-[#4A2B24] mt-1 tabular-nums">
            {state.products.length}{" "}
            <span className="text-xs font-semibold text-[#9C7D74]">menu</span>
          </p>
        </div>

        <div className="col-span-2 sm:col-span-1 bg-[#FCEAE4] rounded-3xl border-[1.5px] border-[#4A2B24] shadow-[3px_3px_0px_#4A2B24] p-4 flex items-center justify-between gap-3 relative">
          <div>
            <p className="text-xs font-extrabold text-[#7B2D2C] flex items-center gap-1">
              Tips Dapur <SparkleDoodle className="w-4 h-4" />
            </p>
            <p className="text-xs text-[#5E3E37] mt-1 leading-snug font-medium">
              Coba ubah harga <strong>Telur Ayam</strong> di Bahan &amp; Resep,
              lihat modal kue ikut berubah otomatis!
            </p>
          </div>
          <img
            src="/illustrations/cookies-jar.jpg"
            alt="Ilustrasi toples nastar"
            className="w-16 h-16 object-contain mix-blend-multiply shrink-0"
          />
        </div>
      </div>
    </AppShell>
  );
}
