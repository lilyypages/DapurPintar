"use client";

import { useState } from "react";
import { AppShell } from "@/components/AppShell";
import { useDapur } from "@/context/DapurContext";
import { calculateProductCost, formatRupiah } from "@/lib/calculations";
import {
  Check,
  Copy,
  Eye,
  EyeOff,
  MessageCircle,
  Share2,
  X,
} from "lucide-react";

export default function KatalogPage() {
  const { state, toggleCatalogProduct, showToast } = useDapur();
  const [waPreviewOpen, setWaPreviewOpen] = useState(false);
  const [copied, setCopied] = useState(false);

  const activeCatalogProducts = state.products.filter((p) => p.isInCatalog);

  const buildWhatsappText = () => {
    const lines = [
      `🍰 *KATALOG MENU ${state.storeName.toUpperCase()}* 🍰`,
      `Assalamu'alaikum / Halo! Berikut daftar kue & snack siap pesan:`,
      ``,
    ];

    activeCatalogProducts.forEach((p, idx) => {
      lines.push(
        `${idx + 1}. *${p.name}* — ${formatRupiah(p.sellingPrice)} / ${p.yieldUnit}`
      );
    });

    lines.push(``);
    lines.push(`📦 Menerima pesanan satuan & paket *Snack Box / Hampers*.`);
    lines.push(`Silakan balas pesan ini untuk pemesanan ya. Terima kasih! 🙏`);
    return lines.join("\n");
  };

  const handleCopyWa = async () => {
    const text = buildWhatsappText();
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      showToast("Teks katalog disalin! Tinggal tempel (paste) ke WhatsApp.");
      setTimeout(() => setCopied(false), 2500);
    } catch {
      showToast(
        "Gagal menyalin otomatis. Silakan salin dari kotak teks.",
        "warning"
      );
    }
  };

  const handleOpenWa = () => {
    const text = encodeURIComponent(buildWhatsappText());
    window.open(`https://wa.me/?text=${text}`, "_blank", "noopener,noreferrer");
  };

  return (
    <AppShell
      title="Katalog Menu Ibu"
      subtitle="Atur etalase kue untuk dibagikan ke WhatsApp pembeli, sementara catatan modal tetap aman."
      proOnlyPage
      action={
        <button
          type="button"
          onClick={() => {
            if (activeCatalogProducts.length === 0) {
              showToast(
                "Nyalakan minimal 1 kue di katalog dulu sebelum dibagikan.",
                "warning"
              );
              return;
            }
            setWaPreviewOpen(true);
          }}
          className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full bg-[#2F7A57] hover:bg-[#246346] text-[#FFFCF9] border-[1.5px] border-[#4A2B24] shadow-[3px_3px_0px_#4A2B24] text-sm font-extrabold transition cursor-pointer"
        >
          <Share2 className="w-4 h-4" />
          Bagikan ke WhatsApp ({activeCatalogProducts.length})
        </button>
      }
    >
      {/* Info Banner */}
      <div className="mb-5 px-4 py-3.5 rounded-2xl bg-[#FCEAE4] border-[1.5px] border-[#E2C2B6] text-xs sm:text-sm text-[#4A2B24] flex flex-wrap items-center justify-between gap-2 font-medium">
        <span>
          <strong>{activeCatalogProducts.length}</strong> dari{" "}
          <strong>{state.products.length}</strong> kue aktif tampil di daftar
          menu pembeli.
        </span>
        <span className="text-[#7B2D2C] font-bold">
          🔒 Modal &amp; untung tidak ikut terkirim ke pembeli
        </span>
      </div>

      {/* Grid 2 Kolom */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {state.products.map((prod) => {
          const cost = calculateProductCost(prod, state.ingredients);

          return (
            <div
              key={prod.id}
              className={`rounded-3xl border-[1.5px] p-5 transition flex flex-col justify-between ${
                prod.isInCatalog
                  ? "bg-[#FFFCF9] border-[#4A2B24] shadow-[3px_3px_0px_#4A2B24]"
                  : "bg-[#F9EFEA] border-[#DFC8BE] opacity-75"
              }`}
            >
              <div>
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <span className="text-[11px] font-extrabold uppercase tracking-wider text-[#A45250] bg-[#FCEAE4] px-2.5 py-0.5 rounded-full border border-[#E6C7BC]">
                      {prod.category}
                    </span>
                    <h3 className="text-lg font-extrabold text-[#4A2B24] mt-2 leading-snug">
                      {prod.name}
                    </h3>
                  </div>
                  <span
                    className={`p-2 rounded-full border ${
                      prod.isInCatalog
                        ? "bg-[#EAF6EF] text-[#2F7A57] border-[#2F7A57]/30"
                        : "bg-[#EFE2DC] text-[#9C7D74] border-[#D8BEB4]"
                    }`}
                  >
                    {prod.isInCatalog ? (
                      <Eye className="w-4 h-4" />
                    ) : (
                      <EyeOff className="w-4 h-4" />
                    )}
                  </span>
                </div>

                {/* Harga Jual */}
                <div className="mt-3">
                  <p className="text-2xl sm:text-3xl font-extrabold text-[#7B2D2C] tabular-nums">
                    {formatRupiah(prod.sellingPrice)}
                    <span className="text-xs font-semibold text-[#7D5B53] ml-1">
                      / {prod.yieldUnit}
                    </span>
                  </p>
                </div>

                {/* Info Khusus Ibu */}
                <div className="mt-3.5 px-3.5 py-2.5 rounded-2xl bg-[#FFF6F2] border border-[#E8D2C8] text-xs font-semibold text-[#7D5B53] flex flex-wrap items-center justify-between gap-2">
                  <span className="tabular-nums">
                    Modal:{" "}
                    <strong className="text-[#4A2B24]">
                      {formatRupiah(cost.hppPerUnit)}
                    </strong>
                  </span>
                  <span className="text-[#D8BEB4]">•</span>
                  <span className="tabular-nums">
                    Untung:{" "}
                    <strong
                      className={
                        cost.profitPerUnit > 0
                          ? "text-[#2F7A57]"
                          : "text-[#B93838]"
                      }
                    >
                      {formatRupiah(cost.profitPerUnit)} ({cost.marginPercent}%)
                    </strong>
                  </span>
                </div>
              </div>

              {/* Toggle Switch */}
              <div className="mt-4 pt-4 border-t border-[#EFE0D8] flex items-center justify-between">
                <span className="text-xs font-bold text-[#6B4A43]">
                  Tampilkan di Katalog WA
                </span>
                <button
                  type="button"
                  role="switch"
                  aria-checked={prod.isInCatalog}
                  onClick={() => toggleCatalogProduct(prod.id)}
                  className={`relative inline-flex h-7 w-12 items-center rounded-full border border-[#4A2B24]/30 transition cursor-pointer ${
                    prod.isInCatalog ? "bg-[#2F7A57]" : "bg-[#DEC7BC]"
                  }`}
                >
                  <span
                    className={`inline-block h-5 w-5 transform rounded-full bg-[#FFFCF9] shadow-xs transition ${
                      prod.isInCatalog ? "translate-x-6" : "translate-x-1"
                    }`}
                  />
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {/* Modal Preview Bagikan WhatsApp */}
      {waPreviewOpen && (
        <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-[#331B16]/55 backdrop-blur-xs p-0 sm:p-4">
          <div className="bg-[#FFFCF9] rounded-t-3xl sm:rounded-3xl max-w-lg w-full p-6 border-[1.5px] border-[#4A2B24] shadow-[5px_5px_0px_#4A2B24]">
            <div className="flex items-center justify-between mb-3">
              <div>
                <h3 className="text-lg font-extrabold text-[#4A2B24]">
                  Tampilan Pesan Katalog WhatsApp
                </h3>
                <p className="text-xs text-[#7D5B53]">
                  Modal &amp; untung Ibu otomatis disembunyikan.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setWaPreviewOpen(false)}
                className="p-2 rounded-full text-[#7D5B53] hover:bg-[#FCEAE4] cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <pre className="whitespace-pre-wrap font-sans text-sm bg-[#EAF6EF] border-[1.5px] border-[#2F7A57]/40 text-[#2C4539] rounded-2xl p-4 max-h-72 overflow-y-auto leading-relaxed">
              {buildWhatsappText()}
            </pre>

            <div className="mt-5 flex flex-col sm:flex-row gap-2.5">
              <button
                type="button"
                onClick={handleCopyWa}
                className="flex-1 py-3 px-4 rounded-full bakery-btn-secondary font-bold text-sm inline-flex items-center justify-center gap-2 cursor-pointer"
              >
                {copied ? (
                  <>
                    <Check className="w-4 h-4 text-[#2F7A57]" /> Tersalin!
                  </>
                ) : (
                  <>
                    <Copy className="w-4 h-4" /> Salin Teks Katalog
                  </>
                )}
              </button>
              <button
                type="button"
                onClick={handleOpenWa}
                className="flex-1 py-3 px-4 rounded-full bg-[#2F7A57] hover:bg-[#246346] text-[#FFFCF9] border-[1.5px] border-[#4A2B24] shadow-[3px_3px_0px_#4A2B24] font-bold text-sm inline-flex items-center justify-center gap-2 cursor-pointer transition"
              >
                <MessageCircle className="w-4 h-4" /> Kirim ke WhatsApp
              </button>
            </div>
          </div>
        </div>
      )}
    </AppShell>
  );
}
