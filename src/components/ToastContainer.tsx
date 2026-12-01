"use client";

import { useDapur } from "@/context/DapurContext";
import { CheckCircle2, Info, AlertTriangle, X } from "lucide-react";

export function ToastContainer() {
  const { toasts, dismissToast } = useDapur();

  if (toasts.length === 0) return null;

  return (
    <div className="fixed bottom-20 md:bottom-6 right-4 left-4 md:left-auto z-50 flex flex-col gap-2.5 max-w-md md:w-96 pointer-events-none">
      {toasts.map((toast) => {
        const styles =
          toast.type === "success"
            ? "bg-[#2F7A57] text-[#FFFCF9] border-[#1F543B]"
            : toast.type === "warning"
              ? "bg-[#B96B2B] text-[#FFFCF9] border-[#6E3D14]"
              : "bg-[#4A2B24] text-[#FFFCF9] border-[#2E1914]";

        const Icon =
          toast.type === "success"
            ? CheckCircle2
            : toast.type === "warning"
              ? AlertTriangle
              : Info;

        return (
          <div
            key={toast.id}
            className={`pointer-events-auto flex items-start gap-3 px-4 py-3.5 rounded-2xl border-[1.5px] shadow-[3px_3px_0px_rgba(74,43,36,0.35)] transition-all ${styles}`}
          >
            <Icon className="w-5 h-5 shrink-0 mt-0.5" />
            <p className="text-sm font-semibold leading-snug flex-1">
              {toast.text}
            </p>
            <button
              type="button"
              onClick={() => dismissToast(toast.id)}
              className="opacity-80 hover:opacity-100 p-0.5 cursor-pointer"
              aria-label="Tutup pemberitahuan"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        );
      })}
    </div>
  );
}
