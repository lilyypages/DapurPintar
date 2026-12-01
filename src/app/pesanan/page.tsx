"use client";

import React, { useMemo, useState } from "react";
import { AppShell } from "@/components/AppShell";
import { useDapur } from "@/context/DapurContext";
import {
  calculateOrderSummary,
  calculateProductCost,
  formatRupiah,
} from "@/lib/calculations";
import { OrderItem, OrderStatus, OrderType } from "@/lib/types";
import {
  Calendar,
  CheckCircle2,
  Clock,
  Minus,
  Package,
  Plus,
  ShoppingBag,
  Sparkles,
  Trash2,
  X,
} from "lucide-react";

const STATUS_FLOW: OrderStatus[] = ["Belum Dibuat", "Diproses", "Selesai"];

function formatDateID(dateStr: string): string {
  if (!dateStr) return "-";
  const d = new Date(dateStr + "T00:00:00");
  return d.toLocaleDateString("id-ID", {
    weekday: "short",
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

export default function PesananPage() {
  const { state, addOrder, updateOrderStatus, deleteOrder } = useDapur();

  const [statusFilter, setStatusFilter] = useState<"Semua" | OrderStatus>(
    "Semua"
  );

  // Modal Catat Pesanan Baru
  const [modalOpen, setModalOpen] = useState(false);
  const [customerName, setCustomerName] = useState("");
  const [pickupDate, setPickupDate] = useState(() =>
    new Date().toISOString().slice(0, 10)
  );
  const [notes, setNotes] = useState("");
  const [orderType, setOrderType] = useState<OrderType>("paket");
  const [packageName, setPackageName] = useState("Snack Box");
  const [packageCount, setPackageCount] = useState("100");
  const [selectedItems, setSelectedItems] = useState<OrderItem[]>([]);
  const [customPriceInput, setCustomPriceInput] = useState("");

  const productMap = useMemo(
    () => new Map(state.products.map((p) => [p.id, p])),
    [state.products]
  );

  const filteredOrders = useMemo(() => {
    return [...state.orders]
      .filter((o) => statusFilter === "Semua" || o.status === statusFilter)
      .sort((a, b) => a.pickupDate.localeCompare(b.pickupDate));
  }, [state.orders, statusFilter]);

  const openNewOrderModal = () => {
    setCustomerName("");
    setPickupDate(new Date().toISOString().slice(0, 10));
    setNotes("");
    setOrderType("paket");
    setPackageName("Snack Box");
    setPackageCount("50");
    setSelectedItems([]);
    setCustomPriceInput("");
    setModalOpen(true);
  };

  const toggleItemInOrder = (productId: string) => {
    setSelectedItems((prev) => {
      const exists = prev.find((i) => i.productId === productId);
      if (exists) {
        return prev.filter((i) => i.productId !== productId);
      }
      return [...prev, { productId, qty: 1 }];
    });
  };

  const changeItemQty = (productId: string, delta: number) => {
    setSelectedItems((prev) =>
      prev
        .map((item) =>
          item.productId === productId
            ? { ...item, qty: Math.max(0, item.qty + delta) }
            : item
        )
        .filter((item) => item.qty > 0)
    );
  };

  const draftSummary = useMemo(() => {
    const customNum =
      customPriceInput.trim() !== "" ? Number(customPriceInput) : undefined;
    return calculateOrderSummary(
      {
        orderType,
        packageCount: Math.max(1, Number(packageCount) || 1),
        items: selectedItems,
        customTotalPrice:
          customNum !== undefined && !Number.isNaN(customNum)
            ? customNum
            : undefined,
      },
      state.products,
      state.ingredients
    );
  }, [
    orderType,
    packageCount,
    selectedItems,
    customPriceInput,
    state.products,
    state.ingredients,
  ]);

  const handleSubmitOrder = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customerName.trim() || selectedItems.length === 0) return;

    const customNum =
      customPriceInput.trim() !== "" ? Number(customPriceInput) : undefined;

    addOrder({
      customerName: customerName.trim(),
      pickupDate,
      notes: notes.trim() || undefined,
      orderType,
      packageCount:
        orderType === "paket" ? Math.max(1, Number(packageCount) || 1) : 1,
      packageName:
        orderType === "paket" ? packageName.trim() || "Snack Box" : undefined,
      items: selectedItems,
      customTotalPrice:
        customNum !== undefined && !Number.isNaN(customNum)
          ? customNum
          : undefined,
      status: "Belum Dibuat",
    });

    setModalOpen(false);
  };

  const cycleStatus = (current: OrderStatus): OrderStatus => {
    const idx = STATUS_FLOW.indexOf(current);
    return STATUS_FLOW[(idx + 1) % STATUS_FLOW.length];
  };

  const getStatusStyle = (status: OrderStatus) => {
    if (status === "Selesai") {
      return "bg-[#EAF6EF] text-[#2F7A57] border-[#2F7A57]";
    }
    if (status === "Diproses") {
      return "bg-[#FEF4E1] text-[#9A631B] border-[#D49538]";
    }
    return "bg-[#FCEAE4] text-[#7B2D2C] border-[#C99B92]";
  };

  return (
    <AppShell
      title="Pesanan & Perakit Snack Box"
      subtitle="Catat antrean pesanan dan rakit paket campuran 100 kotak tanpa pusing hitung kalkulator."
      proOnlyPage
      action={
        <button
          type="button"
          onClick={openNewOrderModal}
          className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full bakery-btn-primary text-sm font-extrabold cursor-pointer"
        >
          <Plus className="w-4 h-4" />
          Catat Pesanan Baru
        </button>
      }
    >
      {/* Banner Ilustrasi Snack Box Hangat */}
      <div className="mb-5 p-4 rounded-3xl bg-[#FCEAE4]/80 border-[1.5px] border-[#E2C2B6] flex items-center justify-between gap-4">
        <div className="space-y-1">
          <p className="text-xs font-extrabold uppercase tracking-wider text-[#A45250]">
            Antrean Dapur Ibu
          </p>
          <p className="text-sm text-[#4A2B24] font-semibold">
            Klik tombol status pada kartu pesanan (
            <strong>Belum Dibuat → Diproses → Selesai</strong>) agar otomatis
            masuk ke Rekap Untung.
          </p>
        </div>
        <img
          src="/illustrations/snack-box.jpg"
          alt="Ilustrasi snack box"
          className="w-20 h-20 object-contain mix-blend-multiply shrink-0 hidden sm:block"
        />
      </div>

      {/* Filter Status Pills */}
      <div className="flex flex-wrap gap-2 mb-5">
        {(["Semua", "Belum Dibuat", "Diproses", "Selesai"] as const).map(
          (st) => {
            const count =
              st === "Semua"
                ? state.orders.length
                : state.orders.filter((o) => o.status === st).length;
            const active = statusFilter === st;
            return (
              <button
                key={st}
                type="button"
                onClick={() => setStatusFilter(st)}
                className={`px-4 py-2 rounded-full text-xs font-extrabold border-[1.5px] transition cursor-pointer ${
                  active
                    ? "bg-[#4A2B24] text-[#FFFCF9] border-[#4A2B24]"
                    : "bg-[#FFFCF9] text-[#6B4A43] border-[#DFC4BA] hover:border-[#4A2B24]"
                }`}
              >
                {st} ({count})
              </button>
            );
          }
        )}
      </div>

      {/* Daftar Kartu Antrean Pesanan */}
      {filteredOrders.length === 0 ? (
        <div className="bakery-card-soft rounded-3xl p-10 text-center">
          <p className="text-[#7D5B53] font-semibold">
            Belum ada pesanan dengan status ini.
          </p>
        </div>
      ) : (
        <div className="space-y-4">
          {filteredOrders.map((order) => {
            const summary = calculateOrderSummary(
              order,
              state.products,
              state.ingredients
            );

            return (
              <div
                key={order.id}
                className="bakery-card-soft hover:border-[#4A2B24] rounded-3xl p-5 transition"
              >
                {/* Header Kartu */}
                <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
                  <div>
                    <div className="flex flex-wrap items-center gap-2 mb-1.5">
                      <span
                        className={`inline-flex items-center gap-1 text-[11px] font-extrabold px-3 py-0.5 rounded-full border ${
                          order.orderType === "paket"
                            ? "bg-[#F8D5A3]/70 text-[#4A2B24] border-[#D9AA6C]"
                            : "bg-[#FCEAE4] text-[#7B2D2C] border-[#E2C2B6]"
                        }`}
                      >
                        {order.orderType === "paket" ? (
                          <>
                            <Package className="w-3 h-3" /> {order.packageCount}{" "}
                            {order.packageName || "Paket Snack Box"}
                          </>
                        ) : (
                          <>
                            <ShoppingBag className="w-3 h-3" /> Pesanan Satuan
                          </>
                        )}
                      </span>
                      <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#7D5B53]">
                        <Calendar className="w-3.5 h-3.5 text-[#A45250]" />
                        Ambil: {formatDateID(order.pickupDate)}
                      </span>
                    </div>

                    <h3 className="text-lg font-extrabold text-[#4A2B24]">
                      {order.customerName}
                    </h3>
                    {order.notes && (
                      <p className="text-xs text-[#7D5B53] mt-0.5 italic">
                        &ldquo;{order.notes}&rdquo;
                      </p>
                    )}
                  </div>

                  {/* Interactive Status Button */}
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() =>
                        updateOrderStatus(order.id, cycleStatus(order.status))
                      }
                      title="Klik untuk ubah status pesanan"
                      className={`px-3.5 py-2 rounded-full text-xs font-extrabold border-[1.5px] inline-flex items-center gap-1.5 cursor-pointer transition hover:opacity-85 ${getStatusStyle(
                        order.status
                      )}`}
                    >
                      {order.status === "Selesai" ? (
                        <CheckCircle2 className="w-3.5 h-3.5" />
                      ) : (
                        <Clock className="w-3.5 h-3.5" />
                      )}
                      {order.status}
                      <span className="text-[10px] opacity-65 ml-0.5">↻</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => {
                        if (
                          window.confirm(
                            `Hapus pesanan "${order.customerName}"?`
                          )
                        ) {
                          deleteOrder(order.id);
                        }
                      }}
                      className="p-2 rounded-full text-[#A78B83] hover:text-[#B93838] hover:bg-[#FCE8E6] transition cursor-pointer"
                      aria-label="Hapus pesanan"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                {/* Rincian Isi Pesanan */}
                <div className="mt-4 p-3.5 rounded-2xl bg-[#FFF6F2] border border-[#EBD5CB]">
                  <p className="text-[11px] font-extrabold uppercase tracking-wider text-[#7D5B53] mb-2">
                    {order.orderType === "paket"
                      ? `Isi per 1 Kotak (× ${order.packageCount} kotak):`
                      : "Daftar Item Pesanan:"}
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {order.items.map((item) => {
                      const prod = productMap.get(item.productId);
                      return (
                        <span
                          key={item.productId}
                          className="text-xs font-bold bg-[#FFFCF9] border border-[#DFC4BA] text-[#4A2B24] px-3 py-1 rounded-full"
                        >
                          <strong>{item.qty}×</strong>{" "}
                          {prod?.name ?? "Produk dihapus"}
                        </span>
                      );
                    })}
                  </div>
                </div>

                {/* Ringkasan Keuangan Pesanan */}
                <div className="mt-4 grid grid-cols-3 gap-2.5 pt-3 border-t border-[#EFE0D8]">
                  <div>
                    <p className="text-[11px] font-semibold text-[#7D5B53]">
                      Total Modal
                    </p>
                    <p className="text-sm sm:text-base font-extrabold text-[#4A2B24] tabular-nums">
                      {formatRupiah(summary.totalModal)}
                    </p>
                  </div>
                  <div>
                    <p className="text-[11px] font-semibold text-[#7D5B53]">
                      Harga Jual
                    </p>
                    <p className="text-sm sm:text-base font-extrabold text-[#7B2D2C] tabular-nums">
                      {formatRupiah(summary.finalTotalPrice)}
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="text-[11px] font-semibold text-[#7D5B53]">
                      Perkiraan Untung
                    </p>
                    <p
                      className={`text-sm sm:text-base font-extrabold tabular-nums ${
                        summary.totalProfit >= 0
                          ? "text-[#2F7A57]"
                          : "text-[#B93838]"
                      }`}
                    >
                      +{formatRupiah(summary.totalProfit)}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* MODAL CATAT PESANAN BARU & PERAKIT SNACK BOX */}
      {modalOpen && (
        <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-[#331B16]/55 backdrop-blur-xs p-0 sm:p-4">
          <form
            onSubmit={handleSubmitOrder}
            className="bg-[#FFFCF9] rounded-t-3xl sm:rounded-3xl max-w-2xl w-full max-h-[94vh] flex flex-col border-[1.5px] border-[#4A2B24] shadow-[5px_5px_0px_#4A2B24] overflow-hidden"
          >
            {/* Header */}
            <div className="px-6 py-4 border-b border-[#EBD5CB] flex items-center justify-between bg-[#FCEAE4]/60">
              <div>
                <h3 className="text-lg font-extrabold text-[#4A2B24]">
                  Catat Pesanan Baru
                </h3>
                <p className="text-xs text-[#7D5B53]">
                  Modal dan untung langsung terhitung sambil memilih isi kotak.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                className="p-2 rounded-full text-[#7D5B53] hover:bg-[#FCEAE4] cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Scrollable Body */}
            <div className="p-6 overflow-y-auto space-y-5 flex-1">
              {/* 1. Info Pemesan */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div>
                  <label className="block text-xs font-bold text-[#4A2B24] mb-1">
                    Nama Pemesan
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="Contoh: Bu Anto (Pengajian)"
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    className="w-full px-4 py-3 rounded-2xl border-[1.5px] border-[#DFC4BA] bg-white text-sm font-semibold text-[#4A2B24] focus:outline-none focus:border-[#4A2B24]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-[#4A2B24] mb-1">
                    Tanggal Ambil / Kirim
                  </label>
                  <input
                    type="date"
                    required
                    value={pickupDate}
                    onChange={(e) => setPickupDate(e.target.value)}
                    className="w-full px-4 py-3 rounded-2xl border-[1.5px] border-[#DFC4BA] bg-white text-sm font-semibold text-[#4A2B24] focus:outline-none focus:border-[#4A2B24]"
                  />
                </div>
                <div className="sm:col-span-2">
                  <label className="block text-xs font-bold text-[#4A2B24] mb-1">
                    Catatan Tambahan (Opsional)
                  </label>
                  <input
                    type="text"
                    placeholder="Contoh: Diantar jam 08.00 pagi, minta pita emas"
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    className="w-full px-4 py-2.5 rounded-2xl border-[1.5px] border-[#DFC4BA] bg-white text-sm text-[#4A2B24] focus:outline-none focus:border-[#4A2B24]"
                  />
                </div>
              </div>

              {/* 2. Toggle 2 Tab Tipe Pesanan */}
              <div>
                <label className="block text-xs font-bold text-[#4A2B24] mb-1.5">
                  Jenis Pesanan
                </label>
                <div className="grid grid-cols-2 gap-2 p-1 rounded-2xl bg-[#FCEAE4] border border-[#E2C2B6]">
                  <button
                    type="button"
                    onClick={() => setOrderType("paket")}
                    className={`py-2.5 px-3 rounded-xl text-xs sm:text-sm font-extrabold flex items-center justify-center gap-1.5 transition cursor-pointer ${
                      orderType === "paket"
                        ? "bg-[#A45250] text-[#FFFCF9] shadow-xs"
                        : "text-[#6B4A43] hover:text-[#4A2B24]"
                    }`}
                  >
                    <Package className="w-4 h-4" />
                    Paket (Snack Box / Hampers)
                  </button>
                  <button
                    type="button"
                    onClick={() => setOrderType("satuan")}
                    className={`py-2.5 px-3 rounded-xl text-xs sm:text-sm font-extrabold flex items-center justify-center gap-1.5 transition cursor-pointer ${
                      orderType === "satuan"
                        ? "bg-[#A45250] text-[#FFFCF9] shadow-xs"
                        : "text-[#6B4A43] hover:text-[#4A2B24]"
                    }`}
                  >
                    <ShoppingBag className="w-4 h-4" />
                    Pesanan Satuan
                  </button>
                </div>
              </div>

              {/* 3. Input Jumlah Paket */}
              {orderType === "paket" && (
                <div className="grid grid-cols-2 gap-3 p-4 rounded-2xl bg-[#FEF4E1]/70 border-[1.5px] border-[#E6C58D]">
                  <div>
                    <label className="block text-xs font-bold text-[#4A2B24] mb-1">
                      Nama Paket
                    </label>
                    <input
                      type="text"
                      value={packageName}
                      onChange={(e) => setPackageName(e.target.value)}
                      placeholder="Snack Box"
                      className="w-full px-3.5 py-2.5 rounded-xl border border-[#DFC4BA] bg-white text-sm font-semibold text-[#4A2B24]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-[#4A2B24] mb-1">
                      Jumlah Kotak (Box)
                    </label>
                    <input
                      type="number"
                      min={1}
                      required
                      value={packageCount}
                      onChange={(e) => setPackageCount(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-[#DFC4BA] bg-white text-base font-extrabold text-[#7B2D2C]"
                    />
                  </div>
                </div>
              )}

              {/* 4. Perakit Isi */}
              <div>
                <label className="block text-xs font-extrabold uppercase tracking-wider text-[#7D5B53] mb-2">
                  {orderType === "paket"
                    ? "Rakit Isi per 1 Kotak (Klik untuk pilih)"
                    : "Pilih Kue & Jumlah Pesanan"}
                </label>

                <div className="space-y-2">
                  {state.products.map((prod) => {
                    const selected = selectedItems.find(
                      (i) => i.productId === prod.id
                    );
                    const cost = calculateProductCost(prod, state.ingredients);

                    return (
                      <div
                        key={prod.id}
                        className={`p-3 rounded-2xl border-[1.5px] flex items-center justify-between gap-3 transition ${
                          selected
                            ? "bg-[#FCEAE4] border-[#4A2B24]"
                            : "bg-white border-[#E8D2C8] hover:border-[#A45250]"
                        }`}
                      >
                        <button
                          type="button"
                          onClick={() => toggleItemInOrder(prod.id)}
                          className="flex-1 text-left flex items-center gap-3 cursor-pointer"
                        >
                          <div
                            className={`w-5 h-5 rounded-md border-[1.5px] flex items-center justify-center shrink-0 ${
                              selected
                                ? "bg-[#A45250] border-[#4A2B24] text-[#FFFCF9]"
                                : "border-[#C8AAA0] bg-white"
                            }`}
                          >
                            {selected && (
                              <span className="text-xs font-bold">✓</span>
                            )}
                          </div>
                          <div>
                            <p className="text-sm font-extrabold text-[#4A2B24] leading-tight">
                              {prod.name}
                            </p>
                            <p className="text-[11px] text-[#7D5B53] tabular-nums mt-0.5 font-medium">
                              Modal {formatRupiah(cost.hppPerUnit)} • Jual{" "}
                              {formatRupiah(prod.sellingPrice)}/{prod.yieldUnit}
                            </p>
                          </div>
                        </button>

                        {selected && (
                          <div className="flex items-center gap-1.5 shrink-0">
                            <button
                              type="button"
                              onClick={() => changeItemQty(prod.id, -1)}
                              className="w-8 h-8 rounded-full bg-[#FFFCF9] border border-[#4A2B24] text-[#4A2B24] flex items-center justify-center hover:bg-[#F8D5A3]/40 cursor-pointer"
                            >
                              <Minus className="w-3.5 h-3.5" />
                            </button>
                            <span className="w-8 text-center text-sm font-extrabold text-[#4A2B24] tabular-nums">
                              {selected.qty}
                            </span>
                            <button
                              type="button"
                              onClick={() => changeItemQty(prod.id, 1)}
                              className="w-8 h-8 rounded-full bg-[#A45250] border border-[#4A2B24] text-[#FFFCF9] flex items-center justify-center hover:bg-[#8F4240] cursor-pointer"
                            >
                              <Plus className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* 5. Sticky Ringkasan Otomatis (Warm Bakery Maroon) */}
            <div className="p-4 sm:p-5 bg-[#7B2D2C] text-[#FFFCF9] border-t-[1.5px] border-[#4A2B24] space-y-3">
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 items-center">
                <div>
                  <p className="text-[11px] text-[#FCEAE4]/85 font-medium">
                    Total Modal{" "}
                    {orderType === "paket"
                      ? `(${Math.max(1, Number(packageCount) || 1)} Box)`
                      : ""}
                  </p>
                  <p className="text-base font-extrabold text-white tabular-nums">
                    {formatRupiah(draftSummary.totalModal)}
                  </p>
                </div>

                <div>
                  <label className="block text-[11px] text-[#F8D5A3] font-bold">
                    Harga Jual Total (Bisa diedit)
                  </label>
                  <input
                    type="number"
                    min={0}
                    step={5000}
                    placeholder={String(draftSummary.calculatedTotalPrice)}
                    value={customPriceInput}
                    onChange={(e) => setCustomPriceInput(e.target.value)}
                    className="mt-0.5 w-full px-3 py-1.5 rounded-xl bg-[#5C1F1E] border border-[#F8D5A3]/50 text-[#F8D5A3] font-extrabold text-sm tabular-nums focus:outline-none focus:border-[#F8D5A3]"
                  />
                </div>

                <div className="col-span-2 sm:col-span-1 sm:text-right flex sm:block items-center justify-between pt-2 sm:pt-0 border-t sm:border-t-0 border-white/15">
                  <p className="text-[11px] text-[#A7F3D0] font-bold flex items-center sm:justify-end gap-1">
                    <Sparkles className="w-3 h-3" /> Perkiraan Untung Bersih
                  </p>
                  <p
                    className={`text-lg font-extrabold tabular-nums ${
                      draftSummary.totalProfit >= 0
                        ? "text-[#A7F3D0]"
                        : "text-[#FECACA]"
                    }`}
                  >
                    {draftSummary.totalProfit >= 0 ? "+" : ""}
                    {formatRupiah(draftSummary.totalProfit)}
                  </p>
                </div>
              </div>

              <div className="flex gap-2.5 pt-1">
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  className="px-5 py-3 rounded-full bg-white/10 hover:bg-white/20 text-[#FCEAE4] text-sm font-bold cursor-pointer"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  disabled={selectedItems.length === 0 || !customerName.trim()}
                  className="flex-1 py-3 px-5 rounded-full bg-[#F8D5A3] hover:bg-[#F3C582] disabled:opacity-40 disabled:cursor-not-allowed text-[#4A2B24] border-[1.5px] border-[#4A2B24] font-extrabold text-sm transition cursor-pointer"
                >
                  Simpan Pesanan ({selectedItems.length} item dipilih)
                </button>
              </div>
            </div>
          </form>
        </div>
      )}
    </AppShell>
  );
}
