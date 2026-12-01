"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { AppShell } from "@/components/AppShell";
import { useDapur } from "@/context/DapurContext";
import { calculateOrderSummary, formatRupiah } from "@/lib/calculations";
import {
  ArrowRight,
  Calendar,
  CheckCircle2,
  Coins,
  Package,
  TrendingUp,
  Wallet,
} from "lucide-react";

type PeriodFilter = "hari" | "minggu" | "bulan" | "semua";

function isWithinPeriod(dateStr: string, period: PeriodFilter): boolean {
  if (period === "semua") return true;
  if (!dateStr) return false;

  const target = new Date(dateStr + "T00:00:00");
  const now = new Date();
  const todayStart = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  const diffDays = Math.floor(
    (todayStart.getTime() - target.getTime()) / (1000 * 60 * 60 * 24)
  );

  if (period === "hari") {
    return diffDays === 0;
  }
  if (period === "minggu") {
    return diffDays >= -7 && diffDays <= 7;
  }
  if (period === "bulan") {
    return (
      target.getMonth() === now.getMonth() &&
      target.getFullYear() === now.getFullYear()
    );
  }
  return true;
}

export default function RekapPage() {
  const { state } = useDapur();
  const [period, setPeriod] = useState<PeriodFilter>("bulan");

  const completedOrders = useMemo(() => {
    return state.orders
      .filter(
        (o) => o.status === "Selesai" && isWithinPeriod(o.pickupDate, period)
      )
      .sort((a, b) => b.pickupDate.localeCompare(a.pickupDate));
  }, [state.orders, period]);

  const pendingOrdersCount = state.orders.filter(
    (o) => o.status !== "Selesai"
  ).length;

  const totals = useMemo(() => {
    let omzet = 0;
    let modal = 0;
    let untung = 0;

    for (const order of completedOrders) {
      const s = calculateOrderSummary(order, state.products, state.ingredients);
      omzet += s.finalTotalPrice;
      modal += s.totalModal;
      untung += s.totalProfit;
    }

    const avgMargin = omzet > 0 ? Math.round((untung / omzet) * 100) : 0;
    return { omzet, modal, untung, avgMargin };
  }, [completedOrders, state.products, state.ingredients]);

  return (
    <AppShell
      title="Rekap Penjualan & Untung"
      subtitle="Buku laporan otomatis dari semua pesanan Ibu yang sudah selesai."
      proOnlyPage
    >
      {/* Filter Periode */}
      <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
        <div className="bg-[#FFFCF9] p-1.5 rounded-full border-[1.5px] border-[#4A2B24] shadow-[2.5px_2.5px_0px_#4A2B24] inline-flex gap-1">
          {(
            [
              { key: "hari", label: "Hari Ini" },
              { key: "minggu", label: "Minggu Ini" },
              { key: "bulan", label: "Bulan Ini" },
              { key: "semua", label: "Semua" },
            ] as const
          ).map((item) => (
            <button
              key={item.key}
              type="button"
              onClick={() => setPeriod(item.key)}
              className={`px-4 py-2 rounded-full text-xs sm:text-sm font-extrabold transition cursor-pointer ${
                period === item.key
                  ? "bg-[#A45250] text-[#FFFCF9]"
                  : "text-[#6B4A43] hover:bg-[#FCEAE4]"
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>

        {pendingOrdersCount > 0 && (
          <Link
            href="/pesanan"
            className="text-xs font-extrabold text-[#7B2D2C] bg-[#FCEAE4] border border-[#E2C2B6] px-4 py-2.5 rounded-full inline-flex items-center gap-1.5 hover:bg-[#F5D6CB] transition"
          >
            Ada {pendingOrdersCount} pesanan masih berjalan
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        )}
      </div>

      {/* 3 Kartu Angka Besar (Ringkasan Keuangan) */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-5 mb-7">
        {/* Untung Bersih (Paling Besar & Hijau Sage) */}
        <div className="md:col-span-6 bg-[#2F7A57] text-[#FFFCF9] rounded-3xl p-6 border-[1.5px] border-[#4A2B24] shadow-[4px_4px_0px_#4A2B24] flex flex-col justify-between">
          <div className="flex items-center justify-between">
            <span className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider bg-white/20 px-3 py-1 rounded-full">
              <TrendingUp className="w-3.5 h-3.5" /> Total Untung Bersih
            </span>
            <span className="text-xs font-extrabold bg-[#F8D5A3] text-[#4A2B24] px-3 py-1 rounded-full tabular-nums">
              Rata-rata {totals.avgMargin}%
            </span>
          </div>

          <div className="mt-5">
            <p className="text-3xl sm:text-4xl font-extrabold tracking-tight tabular-nums">
              {formatRupiah(totals.untung)}
            </p>
            <p className="text-xs text-[#DCF5E7] mt-1.5 font-medium">
              Dari {completedOrders.length} pesanan selesai pada periode ini
            </p>
          </div>
        </div>

        {/* Total Omzet */}
        <div className="md:col-span-3 bakery-card-soft rounded-3xl p-5 flex flex-col justify-between">
          <div className="w-11 h-11 rounded-2xl bg-[#FCEAE4] border border-[#E2C2B6] text-[#A45250] flex items-center justify-center mb-3">
            <Wallet className="w-5 h-5" />
          </div>
          <div>
            <p className="text-xs font-bold text-[#7D5B53]">
              Uang Masuk (Omzet)
            </p>
            <p className="text-xl sm:text-2xl font-extrabold text-[#4A2B24] mt-1 tabular-nums">
              {formatRupiah(totals.omzet)}
            </p>
          </div>
        </div>

        {/* Total Modal Keluar */}
        <div className="md:col-span-3 bakery-card-soft rounded-3xl p-5 flex flex-col justify-between">
          <div className="w-11 h-11 rounded-2xl bg-[#FEF4E1] border border-[#E6C58D] text-[#9A631B] flex items-center justify-center mb-3">
            <Coins className="w-5 h-5" />
          </div>
          <div>
            <p className="text-xs font-bold text-[#7D5B53]">
              Total Modal Keluar
            </p>
            <p className="text-xl sm:text-2xl font-extrabold text-[#4A2B24] mt-1 tabular-nums">
              {formatRupiah(totals.modal)}
            </p>
          </div>
        </div>
      </div>

      {/* Daftar Riwayat Pesanan Selesai (Lined Bakery Ledger) */}
      <section className="bakery-card rounded-3xl p-5 sm:p-7">
        <h2 className="text-lg font-extrabold text-[#4A2B24] mb-4 flex items-center gap-2">
          <CheckCircle2 className="w-5 h-5 text-[#2F7A57]" />
          Catatan Pesanan Selesai
        </h2>

        {completedOrders.length === 0 ? (
          <div className="py-10 text-center">
            <p className="text-sm text-[#7D5B53] font-medium">
              Belum ada pesanan berstatus <strong>Selesai</strong> pada periode
              ini.
            </p>
            <Link
              href="/pesanan"
              className="mt-3 inline-flex items-center gap-1.5 text-xs font-extrabold text-[#A45250] hover:underline"
            >
              Buka menu Pesanan untuk menandai pesanan selesai →
            </Link>
          </div>
        ) : (
          <div className="divide-y divide-[#EBD5CB]">
            {completedOrders.map((order) => {
              const s = calculateOrderSummary(
                order,
                state.products,
                state.ingredients
              );

              return (
                <div
                  key={order.id}
                  className="py-4 first:pt-1 last:pb-1 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                >
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <h3 className="font-extrabold text-[#4A2B24]">
                        {order.customerName}
                      </h3>
                      <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-[#EAF6EF] text-[#2F7A57] border border-[#2F7A57]/30 inline-flex items-center gap-1">
                        <Package className="w-3 h-3" />
                        {order.orderType === "paket"
                          ? `${order.packageCount} ${order.packageName || "Snack Box"}`
                          : "Pesanan Satuan"}
                      </span>
                    </div>
                    <p className="text-xs text-[#7D5B53] mt-1 flex items-center gap-1.5 font-medium">
                      <Calendar className="w-3.5 h-3.5 text-[#A45250]" />
                      {order.pickupDate} • Omzet{" "}
                      <strong className="text-[#4A2B24]">
                        {formatRupiah(s.finalTotalPrice)}
                      </strong>{" "}
                      • Modal {formatRupiah(s.totalModal)}
                    </p>
                  </div>

                  <div className="sm:text-right">
                    <span className="text-[11px] font-semibold text-[#7D5B53] block">
                      Untung Bersih
                    </span>
                    <span className="text-lg font-extrabold text-[#2F7A57] tabular-nums">
                      +{formatRupiah(s.totalProfit)}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </section>
    </AppShell>
  );
}
