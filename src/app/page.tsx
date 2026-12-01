"use client";

import { useRouter } from "next/navigation";
import { useDapur } from "@/context/DapurContext";
import {
  ChefHatDoodle,
  ScallopTrim,
  SparkleDoodle,
  SquiggleDoodle,
} from "@/components/BakeryDecor";
import {
  ArrowRight,
  Calculator,
  Check,
  Crown,
  Lock,
  Package,
  TrendingUp,
  User,
} from "lucide-react";

export default function HomePage() {
  const router = useRouter();
  const { loginAs } = useDapur();

  const handleSelectPlan = (plan: "gratis" | "pro") => {
    loginAs(plan);
    router.push("/beranda");
  };

  return (
    <div className="min-h-screen bg-[#FFF6F2] text-[#4A2B24]">
      {/* Scalloped Bakery Lace Top Trim */}
      <ScallopTrim />

      {/* Top Navigation */}
      <header className="sticky top-0 z-20 bg-[#FFFCF9]/95 backdrop-blur-sm border-b-[1.5px] border-[#E5CCC2]">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-10 h-10 rounded-2xl bg-[#FCEAE4] border-[1.5px] border-[#4A2B24] shadow-[2px_2px_0px_#4A2B24] text-[#A45250] flex items-center justify-center">
              <ChefHatDoodle className="w-6 h-6" />
            </div>
            <div>
              <span className="font-editorial italic font-bold text-xl text-[#4A2B24] leading-none block">
                DapurPintar
              </span>
              <span className="text-[11px] font-semibold text-[#7D5B53]">
                Teman Catatan Kue Rumahan
              </span>
            </div>
          </div>

          <a
            href="#mulai-coba"
            className="px-4 py-2 rounded-full bakery-btn-primary text-xs sm:text-sm font-bold"
          >
            Coba Langsung
          </a>
        </div>
      </header>

      {/* Hero Section — Pastel Bakery Stripes + Watercolor Illustration */}
      <section className="bg-bakery-stripes border-b-[1.5px] border-[#E5CCC2] relative overflow-hidden">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 py-10 sm:py-16">
          <div className="bakery-card rounded-[2rem] p-6 sm:p-10 bg-[#FFFCF9] relative">
            <SparkleDoodle className="w-7 h-7 absolute -top-3.5 -left-3 hidden sm:block" />
            <SquiggleDoodle className="w-12 h-7 text-[#A45250] absolute -bottom-3 right-8 hidden sm:block" />

            <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
              {/* Left Copy */}
              <div className="md:col-span-7 text-center md:text-left">
                <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bakery-pill text-xs font-bold text-[#7B2D2C] mb-5">
                  Khusus Ibu-Ibu Kue Basah, Kue Lebaran &amp; Snack Box
                </span>

                <h1 className="text-3xl sm:text-5xl font-extrabold text-[#4A2B24] leading-[1.15] tracking-tight">
                  Hitung Modal Kue &amp;{" "}
                  <span className="font-editorial italic text-[#A45250] font-bold">
                    Snack Box
                  </span>{" "}
                  Tanpa Pusing Excel
                </h1>

                <p className="mt-4 text-sm sm:text-base text-[#7D5B53] leading-relaxed font-medium max-w-xl mx-auto md:mx-0">
                  Cukup catat harga bahan sekali. Kalau telur atau mentega naik,
                  modal semua resep Ibu otomatis ikut menyesuaikan. Terima
                  pesanan 100 kotak pun langsung ketahuan untung bersihnya.
                </p>

                <div className="mt-7 flex flex-col sm:flex-row items-center md:items-start gap-3">
                  <a
                    href="#mulai-coba"
                    className="w-full sm:w-auto px-7 py-3.5 rounded-full bakery-btn-primary font-extrabold text-sm sm:text-base inline-flex items-center justify-center gap-2"
                  >
                    Mulai Sekarang
                    <ArrowRight className="w-4 h-4" />
                  </a>
                  <a
                    href="#paket"
                    className="w-full sm:w-auto px-6 py-3.5 rounded-full bakery-btn-secondary font-bold text-sm sm:text-base inline-flex items-center justify-center"
                  >
                    Lihat Paket Gratis vs Pro
                  </a>
                </div>
              </div>

              {/* Right Watercolor Illustration */}
              <div className="md:col-span-5 flex flex-col items-center">
                <div className="relative w-full max-w-[320px] rounded-[2rem] bg-[#FCEAE4]/60 border-[1.5px] border-[#E5C5B8] p-4 flex items-center justify-center">
                  <img
                    src="/illustrations/hero-bakery.jpg"
                    alt="Ilustrasi cat air nastar, brownies, kue sus, dan croissant"
                    className="w-full h-auto mix-blend-multiply select-none"
                  />
                </div>
                <p className="text-[11px] font-semibold text-[#7D5B53] mt-2.5 italic">
                  Dari dapur rumah, catatan rapi seperti toko roti
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3 Kartu Manfaat Utama (Style: Playful Bakery Cards) */}
      <section className="max-w-5xl mx-auto px-4 sm:px-6 pt-12 pb-10">
        <div className="text-center mb-8">
          <span className="text-xs font-extrabold uppercase tracking-[0.18em] text-[#A45250]">
            Kenapa Ibu-Ibu Suka
          </span>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-[#4A2B24] mt-1">
            Ringan Dipakai di HP,{" "}
            <span className="font-editorial italic text-[#A45250]">
              Anti Ribet
            </span>
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          <div className="bakery-card-blush rounded-3xl p-6 relative">
            <SparkleDoodle className="w-5 h-5 absolute top-4 right-4" />
            <div className="w-12 h-12 rounded-full bg-[#4A2B24] text-[#FFFCF9] flex items-center justify-center mb-4">
              <Calculator className="w-5 h-5" />
            </div>
            <h3 className="font-extrabold text-lg text-[#4A2B24]">
              Modal Otomatis Update
            </h3>
            <p className="text-sm text-[#6B4A43] mt-2 leading-relaxed">
              Harga telur atau mentega naik? Ubah di satu tempat saja, modal
              semua kue langsung berubah otomatis. Tidak ada lagi rugi halus.
            </p>
          </div>

          <div className="bakery-card-blush rounded-3xl p-6 relative">
            <SparkleDoodle className="w-5 h-5 absolute top-4 right-4" />
            <div className="w-12 h-12 rounded-full bg-[#4A2B24] text-[#FFFCF9] flex items-center justify-center mb-4">
              <Package className="w-5 h-5" />
            </div>
            <h3 className="font-extrabold text-lg text-[#4A2B24]">
              Rakit Paket Snack Box
            </h3>
            <p className="text-sm text-[#6B4A43] mt-2 leading-relaxed">
              Dapat pesanan 100 kotak isi campuran? Cukup centang isian per
              kotak, total belanja modal dan untung bersih langsung keluar.
            </p>
          </div>

          <div className="bakery-card-blush rounded-3xl p-6 relative">
            <SparkleDoodle className="w-5 h-5 absolute top-4 right-4" />
            <div className="w-12 h-12 rounded-full bg-[#4A2B24] text-[#FFFCF9] flex items-center justify-center mb-4">
              <TrendingUp className="w-5 h-5" />
            </div>
            <h3 className="font-extrabold text-lg text-[#4A2B24]">
              Rekap Untung Otomatis
            </h3>
            <p className="text-sm text-[#6B4A43] mt-2 leading-relaxed">
              Kelihatan jelas kue mana yang paling menguntungkan dan mana yang
              untungnya terlalu tipis, plus rekap bulanan tanpa hitung manual.
            </p>
          </div>
        </div>
      </section>

      {/* Pilih Akun Demo (Login Cepat 1 Klik) */}
      <section
        id="mulai-coba"
        className="max-w-5xl mx-auto px-4 sm:px-6 py-8 scroll-mt-16"
      >
        <div className="rounded-[2rem] bg-[#FFFCF9] border-[1.5px] border-[#4A2B24] shadow-[5px_5px_0px_#4A2B24] p-6 sm:p-9">
          <div className="text-center max-w-xl mx-auto mb-8">
            <span className="inline-block px-3.5 py-1 rounded-full bg-[#F8D5A3]/70 border border-[#4A2B24]/30 text-xs font-extrabold text-[#4A2B24]">
              Masuk Tanpa Password
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#4A2B24] mt-3">
              Pilih Akun{" "}
              <span className="font-editorial italic text-[#A45250]">
                Dapur Ibu Sari
              </span>
            </h2>
            <p className="text-sm text-[#7D5B53] mt-1.5">
              Klik salah satu kartu di bawah untuk langsung mencoba. Kue atau
              bahan baru yang Ibu masukkan akan langsung tersimpan di HP/laptop
              ini.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Kartu 1: Akun Gratis */}
            <button
              type="button"
              onClick={() => handleSelectPlan("gratis")}
              className="group text-left bakery-card-soft hover:border-[#4A2B24] rounded-3xl p-6 transition cursor-pointer flex flex-col justify-between bg-[#FFF9F5] hover:shadow-[4px_4px_0px_#4A2B24]"
            >
              <div>
                <div className="flex items-start justify-between gap-3 mb-3">
                  <div>
                    <span className="inline-flex items-center gap-1.5 text-xs font-extrabold px-3 py-1 rounded-full bg-[#FCEAE4] text-[#4A2B24] border border-[#D8BEB4]">
                      <User className="w-3.5 h-3.5" /> Paket Gratis
                    </span>
                    <h3 className="text-xl font-extrabold text-[#4A2B24] mt-3">
                      Masuk Akun Gratis
                    </h3>
                    <p className="text-sm font-bold text-[#A45250]">
                      Dapur Ibu Sari — Gratis
                    </p>
                  </div>
                  <img
                    src="/illustrations/cookies-jar.jpg"
                    alt="Toples nastar"
                    className="w-20 h-20 object-contain mix-blend-multiply shrink-0"
                  />
                </div>

                <p className="text-sm text-[#6B4A43] leading-relaxed">
                  Cocok untuk mulai hitung modal bahan, buat resep kue, atur
                  harga jual, dan cek kue paling cuan. Menu Pro tampil dengan
                  ikon gembok{" "}
                  <Lock className="w-3.5 h-3.5 inline text-[#A45250] -mt-0.5" />
                  .
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-[#EBD5CB] flex items-center justify-between text-sm font-extrabold text-[#4A2B24] group-hover:text-[#A45250]">
                <span>Masuk ke Akun Gratis</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition" />
              </div>
            </button>

            {/* Kartu 2: Akun Pro */}
            <button
              type="button"
              onClick={() => handleSelectPlan("pro")}
              className="group text-left bg-[#7B2D2C] hover:bg-[#6A2423] text-[#FFFCF9] rounded-3xl p-6 border-[1.5px] border-[#4A2B24] shadow-[4px_4px_0px_#4A2B24] transition cursor-pointer flex flex-col justify-between"
            >
              <div>
                <div className="flex items-start justify-between gap-3 mb-3">
                  <div>
                    <span className="inline-flex items-center gap-1.5 text-xs font-extrabold px-3 py-1 rounded-full bg-[#F8D5A3] text-[#4A2B24]">
                      <Crown className="w-3.5 h-3.5" /> Paket Pro • Lengkap
                    </span>
                    <h3 className="text-xl font-extrabold text-[#FFFCF9] mt-3">
                      Masuk Akun Pro
                    </h3>
                    <p className="text-sm font-bold text-[#F8D5A3]">
                      Dapur Ibu Sari — Pro (Rp29rb/bln)
                    </p>
                  </div>
                  <div className="w-22 h-22 rounded-2xl bg-[#FFF6F2] p-1.5 shrink-0 border border-[#4A2B24]">
                    <img
                      src="/illustrations/snack-box.jpg"
                      alt="Ilustrasi snack box"
                      className="w-full h-full object-contain mix-blend-multiply"
                    />
                  </div>
                </div>

                <p className="text-sm text-[#FCEAE4]/95 leading-relaxed">
                  Semua fitur terbuka lengkap! Sudah berisi contoh katalog
                  WhatsApp, resep kue, dan pesanan{" "}
                  <strong>100 Snack Box Bu Anto</strong> siap dicoba.
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-white/20 flex items-center justify-between text-sm font-extrabold text-[#F8D5A3]">
                <span>Masuk ke Akun Pro</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition" />
              </div>
            </button>
          </div>
        </div>
      </section>

      {/* Tabel Perbandingan Paket (Clean Lined Bakery Style) */}
      <section
        id="paket"
        className="max-w-5xl mx-auto px-4 sm:px-6 pt-8 pb-16 scroll-mt-16"
      >
        <div className="text-center mb-6">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-[#4A2B24]">
            Perbandingan Paket{" "}
            <span className="font-editorial italic text-[#A45250]">
              Gratis &amp; Pro
            </span>
          </h2>
          <p className="text-sm text-[#7D5B53] mt-1">
            Mulai dari gratis dulu, nanti tinggal naik ke Pro kalau pesanan
            makin ramai.
          </p>
        </div>

        <div className="bakery-card rounded-3xl overflow-hidden">
          <div className="grid grid-cols-12 bg-[#FCEAE4] border-b-[1.5px] border-[#4A2B24] text-xs sm:text-sm font-extrabold text-[#4A2B24] px-5 sm:px-7 py-4">
            <div className="col-span-6">Yang Ibu Dapatkan</div>
            <div className="col-span-3 text-center">Gratis (Rp0)</div>
            <div className="col-span-3 text-center text-[#7B2D2C]">
              Pro (Rp29rb/bln)
            </div>
          </div>

          {[
            {
              name: "Catat Bahan & Resep (Modal Otomatis Update)",
              gratis: true,
              pro: true,
            },
            {
              name: "Rekomendasi Harga Jual (Geser Target Untung)",
              gratis: true,
              pro: true,
            },
            {
              name: "Cek Kue Paling Cuan & Margin Tipis",
              gratis: true,
              pro: true,
            },
            {
              name: "Katalog Menu + Bagikan ke WhatsApp",
              gratis: false,
              pro: true,
            },
            {
              name: "Antrean Pesanan & Perakit Paket Snack Box",
              gratis: false,
              pro: true,
            },
            {
              name: "Rekap Omzet, Modal & Untung Bersih Otomatis",
              gratis: false,
              pro: true,
            },
          ].map((row, idx) => (
            <div
              key={row.name}
              className={`grid grid-cols-12 items-center px-5 sm:px-7 py-4 text-sm ${
                idx !== 0 ? "border-t border-[#E8D2C8]" : ""
              }`}
            >
              <div className="col-span-6 font-semibold text-[#4A2B24] pr-2">
                {row.name}
              </div>
              <div className="col-span-3 flex justify-center">
                {row.gratis ? (
                  <span className="w-6 h-6 rounded-full bg-[#EAF6EF] border border-[#2F7A57] text-[#2F7A57] flex items-center justify-center">
                    <Check className="w-3.5 h-3.5" />
                  </span>
                ) : (
                  <Lock className="w-4 h-4 text-[#C6AAA0]" />
                )}
              </div>
              <div className="col-span-3 flex justify-center">
                <span className="w-6 h-6 rounded-full bg-[#FCEAE4] border border-[#A45250] text-[#7B2D2C] flex items-center justify-center">
                  <Check className="w-3.5 h-3.5" />
                </span>
              </div>
            </div>
          ))}
        </div>

        <p className="text-center text-xs text-[#9C7D74] mt-8 font-medium">
          DapurPintar • Dibuat hangat untuk UMKM kue &amp; katering rumahan
        </p>
      </section>
    </div>
  );
}
