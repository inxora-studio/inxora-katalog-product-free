# Inxora Katalog Produk Free

Landing page katalog jam tangan dengan identitas demo **Kairos**. Satu halaman berisi hero gelap dengan bingkai miring bergaya 3D, delapan produk berharga dan berspesifikasi, banner detail dengan parallax, lookbook asimetris, keunggulan toko, ulasan contoh yang bisa digeser, FAQ, kontak, serta footer dengan wordmark besar. Pengunjung memilih produk lalu menanyakan ketersediaan lewat WhatsApp atau membukanya di marketplace. Foto dan font disimpan lokal.

Desain memakai ivory, tinta hitam, dan emas champagne dengan tipografi editorial. Arahan lengkap ada di [DESIGN.md](docs/DESIGN.md), sumber foto dan font di [ASSETS.md](docs/ASSETS.md), panduan pemakaian di [CUSTOMIZATION.md](docs/CUSTOMIZATION.md), dan hasil pemeriksaan di [VALIDATION.md](docs/VALIDATION.md).

## Stack

Next.js 16 App Router, React 19, TypeScript strict, Tailwind CSS 4 (hanya untuk reset dasar, gaya ditulis sebagai CSS biasa), dan Prettier. Tidak ada pustaka animasi. npm adalah package manager utama; package-lock.json dikomit. Node.js 22.18 atau lebih baru diperlukan untuk menjalankan pengujian TypeScript.

## Mulai

1. Jalankan npm ci jika dependensi belum terpasang.
2. Salin .env.example ke .env.local hanya jika berkas belum ada.
3. Jalankan npm run dev, lalu buka http://localhost:3000.
4. Edit src/config/business.json untuk identitas dan kontak, src/content/products.ts untuk produk, serta src/content/site-content.ts untuk lookbook, keunggulan, ulasan, dan FAQ.

Di PowerShell yang membatasi npm.ps1, gunakan npm.cmd. Proyek sudah diinisialisasi sebagai inxora-katalog-product-free; template:init tidak perlu dijalankan ulang.

Default demo: true dan WhatsApp kosong. Tombol tanya membuka dialog contoh pesan yang dapat disalin. Untuk usaha asli, ganti seluruh data contoh, isi nomor WhatsApp, lalu ubah demo menjadi false. Kontak kosong tidak menghasilkan tautan palsu, dan tidak ada pesan terkirim dari demo.

## Struktur

- src/app: route, layout, metadata, gaya global (globals.css) dan gaya section (sections.css).
- src/components/ui: elemen dasar (tombol kontak, slider ulasan, FAQ, panggung hero, cincin dial, ikon).
- src/components/layout: header, footer, dan pengendali gerak halaman.
- src/components/sections: hero, marquee, koleksi baru, banner, favorit, lookbook, keunggulan, ulasan, FAQ, kontak.
- src/features/catalog: kartu produk.
- src/config: identitas usaha, navigasi, URL, dan identitas edisi.
- src/content: data produk dan konten situs.
- src/lib: helper kontak, pesan, tautan, format rupiah, dan gerak.
- src/types: tipe produk dan konten.
- public/images/watches dan public/fonts: aset milik proyek.
- scripts: inisialisasi, build statis, dan verifikasi hasil ekspor.
- tests: pengujian kontak, pesan produk, tautan, dan format harga.
- docs: panduan desain, aset, kustomisasi, validasi, dan distribusi.

## Perintah

- npm run dev: development.
- npm run check: typecheck, pengujian, dan pengecekan format.
- npm run format: merapikan format.
- npm run build: production build Next.js.
- npm start: menjalankan production build.
- npm run build:static: membuat folder out untuk hosting statis.
- npm run verify:static: memeriksa hasil ekspor lewat HTTP lokal, aset, anchor, alt gambar, noindex demo, dan 404.

## Dokumen

- [Arsitektur](docs/ARCHITECTURE.md)
- [Arah desain](docs/DESIGN.md)
- [Sumber aset](docs/ASSETS.md)
- [Kustomisasi](docs/CUSTOMIZATION.md)
- [Validasi](docs/VALIDATION.md)
- [Design brief](docs/DESIGN-BRIEF.md)
- [Free dan Premium](docs/FREE-PREMIUM.md)
- [Membuat template baru](docs/CREATE-TEMPLATE.md)
- [GitHub template repository](docs/GITHUB.md)
- [Deployment](docs/DEPLOYMENT.md)
- [Checklist rilis](docs/RELEASE-CHECKLIST.md)

Indexing default nonaktif untuk demo. Isi URL domain dan metadata produksi sebelum build akhir. Setiap nama, harga, kebijakan, dan ulasan pada demo adalah contoh; foto adalah ilustrasi, dan nama fotografernya belum tercatat (lihat ASSETS.md sebelum distribusi).

Paket ini hanya memuat fitur Free. Tidak ada halaman detail produk, variasi, pencarian, filter, daftar pilihan, halaman reseller, CMS, database, akun, keranjang, atau checkout. Stok dikonfirmasi pemilik. Lisensi ada di LICENSE: bebas dipakai untuk usaha sendiri maupun klien, tetapi tidak boleh dijual ulang atau dibagikan ulang sebagai template.
