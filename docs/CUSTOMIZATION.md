# Menggunakan Inxora Katalog Produk Free

## Identitas dan kontak

Edit src/config/business.json: name, wordmark, tagline, description, city, address, openingHours, email, dan mapsUrl. Isi whatsapp dalam format internasional atau 08 Indonesia. Isi mapsUrl dengan tautan HTTPS Google Maps bila petunjuk arah diperlukan; kosong berarti tautan tidak tampil.

Default demo tetap true. Dalam mode itu semua tombol tanya membuka pratinjau dan tidak ada pesan yang dikirim. Setelah konten, izin aset, dan kontak benar, ubah demo ke false. Nomor kosong tetap membuka pratinjau informasi kontak belum tersedia. Nomor tidak valid ditolak helper.

Jangan hanya mematikan label demo dan membiarkan data contoh seolah nyata. Ganti produk, harga, kebijakan, ulasan, dan foto.

## Produk

Edit src/content/products.ts. Setiap produk punya id unik, name, collection, description, price (angka rupiah), badge opsional (Baru, Favorit, atau Stok terbatas), image, imageAlt, imagePosition opsional, specs, dan marketplaceUrl opsional.

- newArrivals tampil pada "Koleksi baru" (kartu 4:5), favorites pada "Pilihan editor" (kartu 1:1). Pilihan editor adalah kurasi, bukan data penjualan; jangan menyebutnya terlaris tanpa data.
- Jumlah model, jumlah koleksi, dan harga mulai di hero dihitung otomatis dari data.
- marketplaceUrl harus HTTPS tanpa kredensial. Nilai tidak valid menghentikan build. Hapus barisnya bila produk tidak dijual di marketplace. Nilai bawaan hanya menunjuk beranda Tokopedia sebagai contoh.
- Tautan marketplace toko di kontak dan footer ada di business.json bagian marketplaces. Url kosong menyembunyikan tombolnya.

Taruh foto di public/images/watches dan gunakan path /images/watches/nama.webp. Gunakan rasio 4:5 (misalnya 1000x1250), WebP. Atur imagePosition bila subjek berada di tepi. Catat sumber dan izin di docs/ASSETS.md.

## Konten halaman

Edit src/content/site-content.ts untuk pita jaminan, keunggulan, lookbook, ulasan, dan FAQ. Judul dan paragraf section ada di komponen terkait pada src/components/sections.

Kebijakan garansi, pengiriman, dan pemeriksaan di FAQ dan keunggulan adalah contoh. Sesuaikan dengan aturan toko sebenarnya.

Ulasan: ganti hanya dengan ulasan asli dan nama yang diizinkan, lalu ubah sample ke false. Pada mode usaha (demo: false), ulasan bertanda sample otomatis disembunyikan, dan bagian ulasan hilang bila tidak ada ulasan asli.

## Desain

Token warna, radius, dan easing ada di bagian :root pada src/app/globals.css. Gaya per section ada di src/app/sections.css. Font judul dan teks ada di public/fonts dan dimuat di src/app/layout.tsx.

Gerak dikendalikan oleh atribut HTML: data-reveal untuk kemunculan saat gulir, data-reveal="image" untuk foto yang terbuka, data-parallax untuk pergeseran, serta data-tilt-area untuk area pointer hero. Semua dimatikan oleh prefers-reduced-motion.

Layout menyesuaikan empat kolom di desktop lebar, dua kolom di tablet, satu kolom di ponsel. Navigasi ponsel memakai tombol menu, ditutup lewat pilihan tautan atau Escape.

## Menjalankan dan menerbitkan

Gunakan Node 22.18+. Di PowerShell, gunakan npm.cmd bila npm.ps1 dibatasi execution policy.

    npm ci
    npm run dev

URL dan indexing ada di .env.local, dengan contoh pada .env.example. Biarkan indexing false pada demo. Metadata dibuat saat build, jadi isi URL produksi sebelum build akhir.

    npm run format
    npm run check
    npm run build
    npm run build:static
    npm run verify:static

Ekspor statis menghasilkan out. Halaman dan alur WhatsApp tidak membutuhkan server, API, atau database. Uji isi out dengan HTTP server sebelum upload. npm start hanya dipakai setelah build biasa, bukan setelah output export.

Free dan Premium tetap paket terpisah. Template ini hanya memuat source fitur Free. Tetapkan lisensi produk akhir dan cakupan dukungan sebelum distribusi publik; lisensi internal starter tidak otomatis menjadi lisensi distribusi template.
