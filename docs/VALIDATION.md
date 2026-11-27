# Validasi Inxora Katalog Produk Free

Diperiksa pada 1 November 2026 dengan Node.js 22.18+ (v22.22.2) dan Chrome desktop. Implementasi: landing page katalog jam tangan Kairos dengan delapan produk contoh.

## Pemeriksaan otomatis

- PASS: npm run check, yaitu TypeScript strict, 13 pengujian, dan format Prettier.
- PASS: npm run build dengan Next.js 16.4.3.
- PASS: npm run build:static menghasilkan out (sekitar 2,1 MB) beserta beranda, 404, robots, sitemap, dan ikon.
- PASS: npm run verify:static memeriksa HTTP beranda 200, delapan section, tepat satu h1, delapan produk, 14 gambar semuanya ber-alt, 20 anchor semuanya bertarget, 29 aset dan font CSS bisa dilayani, tautan eksternal memakai noopener, noindex pada demo, tanpa tautan wa.me pada demo, dan route tidak dikenal 404.
- PASS: instalasi bersih lewat npm ci, 0 kerentanan dilaporkan npm.

## Pemeriksaan di browser

Dijalankan dengan Chrome headless (puppeteer-core) terhadap hasil ekspor statis. Ini skrip, bukan pengujian manual oleh manusia.

- PASS: 20 dari 20 pemeriksaan interaksi, yaitu CTA hero terlihat di layar pertama pada 1440x900, judul hero tiga baris, tilt 3D bereaksi pada pointer, header berubah dan progress terisi saat gulir, gambar parallax selalu menutup banner, navigasi anchor, FAQ membuka satu item dan menutup lainnya, dialog pratinjau berisi nama produk dan harga, Escape menutup dialog, slider ulasan bergeser, Tab pertama memfokuskan skip link, panel menu ponsel menutupi seluruh viewport dan banner demo, menu ponsel mengunci gulir serta me-inert konten, memilih tautan menutup menu, Escape menutup menu, dan tidak ada error konsol atau halaman.
- PASS: reduced motion, 51 dari 51 elemen reveal langsung tampil tanpa gerak.
- PASS: tanpa JavaScript, kedelapan produk tetap terlihat.
- PASS: 10 lebar layar (320, 360, 390, 600, 768, 960, 1024, 1280, 1440, 1920 px) tanpa overflow horizontal dan tanpa elemen reveal yang tersangkut.
- Dua bug nyata ditemukan dan diperbaiki lewat pemeriksaan ini: foto yang tidak pernah muncul karena clip-path menghalangi IntersectionObserver, serta panel menu ponsel yang tidak memenuhi layar karena backdrop-filter pada header.

## Kontras

Rasio dihitung dengan luminance WCAG.

- Teks utama pada ivory 15,58:1 dan pada paper 16,67:1.
- Teks muted pada ivory 6,23:1, pada paper 6,67:1, pada sand 5,50:1.
- Teks emas gelap (eyebrow, kategori) pada ivory 5,42:1, pada paper 5,80:1, pada sand 4,78:1.
- Ivory pada tinta 17,41:1. Teks muted pada tinta 9,12:1, pada tinta lembut 8,57:1.
- Emas terang pada tinta 9,49:1 dan pada tinta lembut 8,92:1.
- Teks tombol emas 7,69:1 sampai 11,63:1. Catatan demo 9,49:1.
- Batas kontrol tombol outline dan ikon FAQ memakai warna #857e6f, 3,61:1 pada ivory (batas 3:1).

## Yang belum terverifikasi

- Pengujian oleh manusia pada perangkat sentuh nyata, Safari, Firefox, dan pembaca layar. Hanya Chrome desktop yang dipakai, termasuk emulasi ponsel.
- Zoom 200 persen dan perilaku orientasi lanskap ponsel.
- Kecepatan: tidak ada audit Lighthouse atau pengukuran Core Web Vitals. Gerak memakai transform, opacity, dan clip-path, tetapi belum diukur.
- Tautan navigasi desktop setinggi 32 px (di atas batas 24 px WCAG 2.2 AA, di bawah 44 px yang disarankan untuk sentuh). Navigasi desktop dipakai dengan pointer; ponsel memakai menu layar penuh dengan target besar.
- Lisensi dan nama fotografer tiap foto belum dikonfirmasi. Lihat ASSETS.md sebelum distribusi.
- Tidak ada publikasi, push Git, atau commit yang dilakukan pada sesi ini.
