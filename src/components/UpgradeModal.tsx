"use client";

import { useDapur } from "@/context/DapurContext";
import { Check, Crown, Lock, X } from "lucide-react";
import { SparkleDoodle } from "./BakeryDecor";

export function UpgradeModal() {
  const { upgradeModalOpen, upgradeFeatureName, closeUpgradeModal, loginAs } =
    useDapur();

  if (!upgradeModalOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#331B16]/55 backdrop-blur-xs p-4">
      <div className="bakery-card rounded-3xl max-w-md w-full p-6 relative">
        <button
          type="button"
          onClick={closeUpgradeModal}
          className="absolute top-4 right-4 p-2 rounded-full text-[#7D5B53] hover:text-[#4A2B24] hover:bg-[#FCEAE4] transition cursor-pointer"
          aria-label="Tutup"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="flex items-center gap-3 mb-4">
          <div className="w-12 h-12 rounded-2xl bg-[#FCEAE4] border-[1.5px] border-[#4A2B24] text-[#A45250] flex items-center justify-center">
            <Lock className="w-5 h-5" />
          </div>
          <SparkleDoodle className="w-6 h-6" />
        </div>

        <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#7B2D2C] bg-[#F8D5A3]/70 border border-[#4A2B24]/30 px-3 py-1 rounded-full mb-2">
          <Crown className="w-3.5 h-3.5" /> Khusus Paket Pro
        </span>

        <h3 className="text-xl font-extrabold text-[#4A2B24]">
          Buka Paket Pro — Rp29.000/bulan
        </h3>
        <p className="text-sm text-[#7D5B53] mt-1.5 leading-relaxed">
          Menu <strong className="text-[#4A2B24]">{upgradeFeatureName}</strong>{" "}
          masih terkunci di akun Gratis. Dengan Paket Pro, Ibu bisa langsung:
        </p>

        <ul className="mt-4 space-y-2.5 text-sm text-[#4A2B24]">
          <li className="flex items-start gap-2.5">
            <span className="w-5 h-5 rounded-full bg-[#EAF6EF] border border-[#2F7A57] text-[#2F7A57] flex items-center justify-center shrink-0 mt-0.5">
              <Check className="w-3.5 h-3.5" />
            </span>
            <span>
              <strong>Kirim Katalog ke WhatsApp</strong> (harga jual rapi, modal
              aman disembunyikan)
            </span>
          </li>
          <li className="flex items-start gap-2.5">
            <span className="w-5 h-5 rounded-full bg-[#EAF6EF] border border-[#2F7A57] text-[#2F7A57] flex items-center justify-center shrink-0 mt-0.5">
              <Check className="w-3.5 h-3.5" />
            </span>
            <span>
              <strong>Rakit Pesanan Snack Box</strong> (hitung modal 100 kotak
              cukup sekali klik)
            </span>
          </li>
          <li className="flex items-start gap-2.5">
            <span className="w-5 h-5 rounded-full bg-[#EAF6EF] border border-[#2F7A57] text-[#2F7A57] flex items-center justify-center shrink-0 mt-0.5">
              <Check className="w-3.5 h-3.5" />
            </span>
            <span>
              <strong>Rekap Omzet &amp; Untung Bersih</strong> otomatis harian,
              mingguan, sampai bulanan
            </span>
          </li>
        </ul>

        <div className="mt-6 flex flex-col gap-2.5">
          <button
            type="button"
            onClick={() => loginAs("pro")}
            className="w-full py-3.5 px-4 rounded-2xl bakery-btn-primary font-bold text-sm cursor-pointer flex items-center justify-center gap-2"
          >
            <Crown className="w-4 h-4" />
            Coba Mode Pro Sekarang
          </button>
          <button
            type="button"
            onClick={closeUpgradeModal}
            className="w-full py-2.5 px-4 rounded-2xl text-[#7D5B53] hover:bg-[#FCEAE4]/70 font-semibold text-sm transition cursor-pointer"
          >
            Nanti Dulu, Tetap di Akun Gratis
          </button>
        </div>
      </div>
    </div>
  );
}
