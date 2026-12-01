"use client";

import React, { useEffect } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useDapur } from "@/context/DapurContext";
import { ChefHatDoodle, ScallopTrim } from "./BakeryDecor";
import {
  BarChart3,
  ClipboardList,
  Crown,
  Home,
  Lock,
  RotateCcw,
  Store,
  TrendingUp,
  UtensilsCrossed,
} from "lucide-react";

interface NavItem {
  href: string;
  label: string;
  shortLabel: string;
  icon: React.ComponentType<{ className?: string }>;
  proOnly?: boolean;
}

const NAV_ITEMS: NavItem[] = [
  {
    href: "/beranda",
    label: "Beranda (Cuan)",
    shortLabel: "Cuan",
    icon: TrendingUp,
  },
  {
    href: "/bahan-resep",
    label: "Bahan & Resep",
    shortLabel: "Resep",
    icon: UtensilsCrossed,
  },
  {
    href: "/katalog",
    label: "Katalog Menu",
    shortLabel: "Katalog",
    icon: Store,
    proOnly: true,
  },
  {
    href: "/pesanan",
    label: "Pesanan & Box",
    shortLabel: "Pesanan",
    icon: ClipboardList,
    proOnly: true,
  },
  {
    href: "/rekap",
    label: "Rekap Untung",
    shortLabel: "Rekap",
    icon: BarChart3,
    proOnly: true,
  },
];

export function AppShell({
  title,
  subtitle,
  action,
  proOnlyPage = false,
  children,
}: {
  title: string;
  subtitle?: string;
  action?: React.ReactNode;
  proOnlyPage?: boolean;
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const router = useRouter();
  const { state, hydrated, loginAs, openUpgradeModal, resetDemoData } =
    useDapur();

  useEffect(() => {
    if (hydrated && !state.plan) {
      router.replace("/");
    }
  }, [hydrated, state.plan, router]);

  if (!hydrated || !state.plan) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#FFF6F2]">
        <div className="flex flex-col items-center gap-3 text-[#7D5B53]">
          <div className="w-12 h-12 rounded-2xl bg-[#FCEAE4] border-[1.5px] border-[#4A2B24] text-[#A45250] flex items-center justify-center animate-pulse">
            <ChefHatDoodle className="w-7 h-7" />
          </div>
          <p className="text-sm font-semibold">Menyiapkan buku catatan Ibu...</p>
        </div>
      </div>
    );
  }

  const isPro = state.plan === "pro";

  const handleNavClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    item: NavItem
  ) => {
    if (item.proOnly && !isPro) {
      e.preventDefault();
      openUpgradeModal(item.label);
    }
  };

  return (
    <div className="min-h-screen bg-[#FFF6F2] flex flex-col md:flex-row">
      {/* Desktop Sidebar */}
      <aside className="hidden md:flex md:flex-col md:w-68 md:fixed md:inset-y-0 bg-[#FFFCF9] border-r-[1.5px] border-[#E2C8BE] z-30">
        <ScallopTrim />

        <div className="px-5 pt-4 pb-5 border-b border-[#EED9D0]">
          <Link href="/" className="flex items-center gap-2.5 group">
            <div className="w-10 h-10 rounded-2xl bg-[#FCEAE4] border-[1.5px] border-[#4A2B24] shadow-[2px_2px_0px_#4A2B24] text-[#A45250] flex items-center justify-center group-hover:-translate-y-0.5 transition">
              <ChefHatDoodle className="w-6 h-6" />
            </div>
            <div>
              <span className="font-editorial italic font-bold text-xl text-[#4A2B24] tracking-tight block leading-none">
                DapurPintar
              </span>
              <span className="text-[11px] text-[#7D5B53] font-semibold mt-0.5 block">
                Catatan Kue Rumahan
              </span>
            </div>
          </Link>

          {/* Kartu Akun Ibu */}
          <div className="mt-4 p-3.5 rounded-2xl bg-[#FCEAE4]/70 border-[1.5px] border-[#4A2B24]/25">
            <div className="flex items-center justify-between gap-2">
              <p className="text-xs font-extrabold text-[#4A2B24] truncate">
                {state.storeName}
              </p>
              <span
                className={`text-[10px] font-extrabold uppercase px-2.5 py-0.5 rounded-full border ${
                  isPro
                    ? "bg-[#7B2D2C] text-[#FFFCF9] border-[#4A2B24]"
                    : "bg-[#FFFCF9] text-[#7D5B53] border-[#D8BEB4]"
                }`}
              >
                {isPro ? "PRO" : "GRATIS"}
              </span>
            </div>
            <button
              type="button"
              onClick={() => loginAs(isPro ? "gratis" : "pro")}
              className="mt-2.5 w-full text-xs font-bold py-2 px-3 rounded-xl bg-[#FFFCF9] border-[1.5px] border-[#4A2B24] text-[#4A2B24] hover:bg-[#F8D5A3]/45 shadow-[2px_2px_0px_#4A2B24] transition cursor-pointer"
            >
              {isPro ? "Coba Tampilan Gratis" : "Buka Mode Pro"}
            </button>
          </div>
        </div>

        <nav className="flex-1 px-3.5 py-4 space-y-1.5 overflow-y-auto">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const active = pathname === item.href;
            const locked = item.proOnly && !isPro;

            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={(e) => handleNavClick(e, item)}
                className={`flex items-center justify-between px-3.5 py-3 rounded-2xl text-sm font-bold transition ${
                  active
                    ? "bg-[#A45250] text-[#FFFCF9] border-[1.5px] border-[#4A2B24] shadow-[2.5px_2.5px_0px_#4A2B24]"
                    : locked
                      ? "text-[#A78B83] hover:bg-[#FCEAE4]/50"
                      : "text-[#4A2B24] hover:bg-[#FCEAE4]"
                }`}
              >
                <span className="flex items-center gap-3">
                  <Icon className="w-[18px] h-[18px]" />
                  {item.label}
                </span>
                {locked && <Lock className="w-4 h-4 text-[#A45250]" />}
              </Link>
            );
          })}
        </nav>

        <div className="p-3.5 border-t border-[#EED9D0] space-y-1">
          <button
            type="button"
            onClick={resetDemoData}
            className="w-full flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl text-xs font-bold text-[#7D5B53] hover:bg-[#FCEAE4] hover:text-[#4A2B24] transition cursor-pointer"
          >
            <RotateCcw className="w-4 h-4" />
            Ulangi Data Contoh
          </button>
          <Link
            href="/"
            className="w-full flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl text-xs font-bold text-[#7D5B53] hover:bg-[#FCEAE4] hover:text-[#4A2B24] transition"
          >
            <Home className="w-4 h-4" />
            Halaman Depan
          </Link>
        </div>
      </aside>

      {/* Mobile Top Header */}
      <header className="md:hidden sticky top-0 z-30 bg-[#FFFCF9]/95 backdrop-blur-sm border-b-[1.5px] border-[#E2C8BE]">
        <ScallopTrim className="h-2.5" />
        <div className="px-4 py-2.5 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-xl bg-[#FCEAE4] border border-[#4A2B24] text-[#A45250] flex items-center justify-center">
              <ChefHatDoodle className="w-5 h-5" />
            </div>
            <div>
              <span className="font-editorial italic font-bold text-base text-[#4A2B24] block leading-none">
                DapurPintar
              </span>
              <span className="text-[11px] text-[#7D5B53] font-semibold">
                {state.storeName}
              </span>
            </div>
          </Link>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => loginAs(isPro ? "gratis" : "pro")}
              className={`text-xs font-bold px-3 py-1.5 rounded-full border-[1.5px] border-[#4A2B24] flex items-center gap-1 cursor-pointer ${
                isPro
                  ? "bg-[#7B2D2C] text-[#FFFCF9]"
                  : "bg-[#FCEAE4] text-[#4A2B24]"
              }`}
            >
              {isPro && <Crown className="w-3 h-3 text-[#F8D5A3]" />}
              {isPro ? "Pro" : "Gratis ⇄"}
            </button>
            <button
              type="button"
              onClick={resetDemoData}
              title="Ulangi Data Contoh"
              className="p-2 rounded-xl text-[#7D5B53] hover:bg-[#FCEAE4] cursor-pointer"
            >
              <RotateCcw className="w-4 h-4" />
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 md:pl-68 pb-24 md:pb-12">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 md:pt-9">
          {/* Page Header */}
          <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-6 pb-5 border-b border-[#E9D3C9]">
            <div>
              <h1 className="text-2xl sm:text-3xl font-extrabold text-[#4A2B24] tracking-tight">
                {title}
              </h1>
              {subtitle && (
                <p className="text-sm text-[#7D5B53] mt-1 font-medium">
                  {subtitle}
                </p>
              )}
            </div>
            {action && <div className="shrink-0">{action}</div>}
          </div>

          {proOnlyPage && !isPro ? (
            <div className="bakery-card rounded-3xl p-8 text-center max-w-lg mx-auto mt-8">
              <div className="w-14 h-14 rounded-2xl bg-[#FCEAE4] border-[1.5px] border-[#4A2B24] text-[#A45250] flex items-center justify-center mx-auto mb-4">
                <Lock className="w-6 h-6" />
              </div>
              <h2 className="text-xl font-extrabold text-[#4A2B24]">
                Halaman Khusus Paket Pro
              </h2>
              <p className="text-sm text-[#7D5B53] mt-2 leading-relaxed">
                Buka Paket Pro (Rp29.000/bln) agar Ibu bisa memakai fitur{" "}
                <strong className="text-[#4A2B24]">{title}</strong> dan merakit
                pesanan snack box dengan santai.
              </p>
              <button
                type="button"
                onClick={() => loginAs("pro")}
                className="mt-5 px-6 py-3.5 rounded-2xl bakery-btn-primary font-bold text-sm cursor-pointer inline-flex items-center gap-2"
              >
                <Crown className="w-4 h-4" />
                Coba Mode Pro Sekarang
              </button>
            </div>
          ) : (
            children
          )}
        </div>
      </main>

      {/* Mobile Bottom Navigation */}
      <nav className="md:hidden fixed bottom-0 inset-x-0 z-30 bg-[#FFFCF9] border-t-[1.5px] border-[#E2C8BE] px-1.5 py-1.5 flex items-center justify-around shadow-[0_-4px_16px_rgba(74,43,36,0.06)]">
        {NAV_ITEMS.map((item) => {
          const Icon = item.icon;
          const active = pathname === item.href;
          const locked = item.proOnly && !isPro;

          return (
            <Link
              key={item.href}
              href={item.href}
              onClick={(e) => handleNavClick(e, item)}
              className={`relative flex flex-col items-center justify-center py-1.5 px-2 rounded-xl min-w-[60px] transition ${
                active
                  ? "text-[#FFFCF9] bg-[#A45250] border border-[#4A2B24] font-bold"
                  : locked
                    ? "text-[#B49A93]"
                    : "text-[#5E3E37]"
              }`}
            >
              <div className="relative">
                <Icon className="w-5 h-5" />
                {locked && (
                  <Lock className="w-3 h-3 text-[#A45250] absolute -top-1 -right-2 bg-[#FFFCF9] rounded-full" />
                )}
              </div>
              <span className="text-[11px] mt-1 leading-none font-semibold">
                {item.shortLabel}
              </span>
            </Link>
          );
        })}
      </nav>
    </div>
  );
}
