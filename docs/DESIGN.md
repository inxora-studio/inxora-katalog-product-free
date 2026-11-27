# Kairos: arah desain Inxora Katalog Produk Free

Tanggal: 1 November 2026.

## Arahan pengguna

Landing page katalog jam tangan Free yang modern, bersih, dan terasa luxury. Pelajari dua referensi layout dari pengguna, ubah sesuai kebutuhan, gunakan foto nyata dari web, dan beri animasi halus di tiap section. Hero boleh bernuansa 3D. Satu halaman, tanpa fitur Premium.

## Referensi dan bagian yang dipelajari

Pengguna mengirim dua screenshot halaman penuh.

- Referensi 1 (toko strap jam, latar kuning): urutan section yang lengkap, deretan statistik di bawah hero, kolase foto yang tidak seragam, ulasan, dan footer dengan wordmark raksasa.
- Referensi 2 (toko jam "Time Zone", hero hitam): hero gelap dengan foto besar, baris "New Arrivals", banner foto penuh di tengah, grid "Best Selling" dengan teks di sisi kiri, ulasan berupa kartu geser, dan blok kontak.

Yang diambil adalah ritme dan urutan section. Yang diubah: palet kuning diganti ivory, tinta hitam, dan emas champagne agar terasa luxury, bukan playful. Tidak ada aset, teks, atau merek dari referensi yang disalin. Kedua screenshot hanya dibaca sebagai gambar kecil, jadi detail kecil tidak diikuti.

## Pembacaan desain

Katalog jam tangan butik dengan pembeli yang ingin membandingkan model dan harga, lalu bertanya stok lewat WhatsApp. ENERGY 3 / RHYTHM 4 / MOTION 3.

- Identitas demo: Kairos (kata Yunani untuk "momen yang tepat"). Wordmark teks dengan tanda dial. Semua nama toko, harga, kebijakan, dan ulasan adalah contoh dan diberi label.
- Warna: ivory `#f7f2e8` dan paper `#fcfaf5` untuk area katalog, tinta `#0e0d0b` untuk hero, ulasan, dan footer, emas champagne `#d3b07a` sebagai satu-satunya aksen. Pada latar terang, teks emas memakai `#7d5d2b` agar terbaca (5,42:1 pada ivory).
- Tipografi: Cormorant Garamond untuk judul, dengan kata penekanan italic berwarna emas, memberi kesan editorial dan mahal. Manrope untuk teks dan kontrol karena bersih dan terbaca pada ukuran kecil. Keduanya dilayani lokal.
- Hero gelap dengan bingkai lengkung (arch) dan cincin indeks menit yang berputar sangat lambat di belakangnya. Bingkai miring mengikuti pointer dengan lapisan kedalaman berbeda (cincin, bingkai, chip). Ini satu-satunya efek 3D, dan sengaja ringan.
- Kartu produk seragam karena delapan model setara dan harus mudah dibandingkan. Koleksi baru memakai rasio 4:5, pilihan editor memakai 1:1 agar ritme berubah.
- Banner detail memakai foto makro dengan parallax tipis. Lookbook memakai kolase asimetris dengan tinggi baris yang berbeda.
- Statistik hero dihitung dari data (jumlah model, jumlah koleksi, harga terendah). Tidak ada angka penjualan, rating, atau jumlah pelanggan yang dikarang.
- Ulasan hanya contoh dan berlabel "Contoh ulasan". Pada mode usaha (`demo: false`), ulasan contoh disembunyikan.

## Gerak

Semua gerak bersifat halus dan dihentikan oleh `prefers-reduced-motion`.

- Muat halaman: judul naik per baris dari balik topeng, foto hero terbuka dari bawah dengan zoom-out, chip melayang pelan.
- Gulir: teks naik dan memudar, foto terbuka dari bawah dengan zoom-out, garis benefit memanjang, banner bergeser parallax, progress emas di bawah header.
- Interaksi: foto produk membesar saat hover, tombol punya kilap yang menyapu, menu mobile terbuka dengan lingkaran yang meluas, FAQ membuka dengan transisi tinggi.
- Satu pendengar gulir (`page-effects.tsx`) mengurus reveal, progress, dan parallax. Tidak ada pustaka animasi.
- Tanpa JavaScript, atau dengan reduced motion, semua konten langsung terlihat.

## Batas edisi Free

Hero, koleksi baru, banner detail, pilihan editor, lookbook, keunggulan toko, ulasan contoh, FAQ, kontak, dan footer. Delapan produk contoh dengan foto, harga, spesifikasi singkat, tombol tanya WhatsApp, dan tautan marketplace.

Tidak ada halaman detail produk, variasi, pencarian, filter, daftar pilihan, atau halaman reseller. Itu cakupan Premium. Tidak ada keranjang, checkout, akun, atau backend. Stok dikonfirmasi pemilik.

## Mode demo

`demo: true` dan nomor WhatsApp kosong adalah bawaan. Tombol tanya membuka dialog pratinjau berisi pesan yang dapat disalin, tanpa mengirim apa pun. Saat `demo: false` dan nomor valid, tombol menjadi tautan `wa.me` dengan nama produk dan harga di dalam pesan.

Tautan marketplace bawaan mengarah ke beranda Tokopedia dan Shopee sebagai contoh, bukan toko nyata. Ganti dengan URL halaman produk sebenarnya.

## Pemeriksaan

Jalankan format, check, build biasa, ekspor statis, dan `verify:static`. Hasil terukur ada di [VALIDATION.md](VALIDATION.md).
