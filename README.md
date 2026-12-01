# DapurPintar

**DapurPintar** adalah aplikasi web untuk membantu pelaku UMKM *home-bakery*, kue basah, kue lebaran, dan katering *snack box* menghitung modal (HPP), menentukan harga jual, mengelola katalog WhatsApp, serta mencatat pesanan dan keuntungan bersih dengan mudah tanpa perlu rumus Excel yang rumit.

## Fitur Utama

### Paket Gratis
- **Catat Bahan & Resep (Auto-HPP):** Simpan daftar harga bahan baku dan takaran resep per produk. Jika harga bahan berubah (misalnya telur atau mentega), modal seluruh resep yang memakai bahan tersebut otomatis ikut ter-update.
- **Rekomendasi Harga Jual:** Pilih target keuntungan lewat tombol cepat (30%, 50%, 100%), *slider*, atau input manual lengkap dengan pembulatan harga otomatis.
- **Cek Kue Paling Cuan:** Ringkasan produk dengan margin tertinggi, produk yang untungnya tipis, serta grafik batang perbandingan margin semua produk.

### Paket Pro
- **Katalog Menu & Bagikan ke WhatsApp:** Etalase produk untuk pembeli dengan saklar tampil/sembunyi dan fitur salin/kirim daftar menu ke WhatsApp (info modal & untung otomatis disembunyikan).
- **Pesanan & Perakit Snack Box:** Catat pesanan satuan maupun paket borongan campuran (*snack box* / *hampers*) dengan perhitungan otomatis total modal, harga jual (bisa diedit), dan perkiraan untung bersih.
- **Rekap Penjualan & Untung Otomatis:** Laporan omzet, modal keluar, dan untung bersih berdasarkan periode (hari ini, minggu ini, bulan ini, atau semua) dari pesanan yang selesai.

## Mode Prototype & Penyimpanan Data

- Dilengkapi **Login Cepat (Gratis vs Pro)** di halaman depan untuk melihat simulasi skema Freemium.
- Seluruh perubahan data (bahan baru, resep kue, harga jual, dan pesanan) disimpan secara lokal di browser menggunakan `localStorage`, lengkap dengan tombol **Ulangi Data Contoh** untuk mereset ke data awal.

## Menjalankan Secara Lokal

```bash
npm install
npm run dev
```

Buka `http://localhost:3000` di browser. Aplikasi ini dibangun dengan **Next.js (App Router)** dan **Tailwind CSS**, siap langsung di-deploy ke **Vercel**.
