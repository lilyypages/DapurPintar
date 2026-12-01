import type { Metadata } from "next";
import "./globals.css";
import { DapurProvider } from "@/context/DapurContext";
import { ToastContainer } from "@/components/ToastContainer";
import { UpgradeModal } from "@/components/UpgradeModal";

export const metadata: Metadata = {
  title: "DapurPintar — Catatan Modal Kue & Snack Box Rumahan",
  description:
    "Teman catatan modal bahan, rekomendasi harga jual, katalog WhatsApp, dan pesanan snack box khusus ibu-ibu usaha kue rumahan.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,600;0,700;1,600;1,700&family=Plus+Jakarta+Sans:ital,wght@0,400;0,500;0,600;0,700;0,800;1,400;1,600&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="antialiased min-h-screen bg-[#FFF6F2] text-[#4A2B24] selection:bg-[#F3D1C8] selection:text-[#4A2B24]">
        <DapurProvider>
          {children}
          <ToastContainer />
          <UpgradeModal />
        </DapurProvider>
      </body>
    </html>
  );
}
