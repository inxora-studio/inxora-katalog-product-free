# Sumber aset

Foto diambil dari CDN Pexels dan Unsplash pada 1 November 2026, lalu dipilih satu per satu dengan melihat hasilnya. Tidak ada generator gambar. Foto adalah ilustrasi jam tangan, bukan dokumentasi toko Kairos. Semua file lokal ada di `public/images/watches`, tidak ada hotlink.

## Yang perlu diverifikasi sebelum distribusi

Situs Pexels dan Unsplash memblokir akses otomatis, jadi halaman foto asli tidak bisa dibaca saat pengerjaan. Akibatnya:

- Nama fotografer belum tercatat. Tabel di bawah memuat ID foto di CDN sebagai petunjuk sumber.
- Cari setiap foto lewat ID tersebut, catat nama fotografernya, dan konfirmasi lisensi saat itu sebelum template dibagikan kepada pihak lain.
- Lisensi Pexels: https://www.pexels.com/license/. Lisensi Unsplash: https://unsplash.com/license. Kedua lisensi membolehkan pemakaian pada website, tetapi masing-masing melarang menjual ulang foto tanpa perubahan sebagai produk mandiri. Memasukkan foto ke paket template perlu dicek terhadap lisensi, bukan diasumsikan aman.
- Beberapa dial memperlihatkan merek kecil (misalnya Fossil dan Seiko) karena itu bagian foto aslinya. Foto dengan merek besar sengaja tidak dipakai. Pemilik toko sebaiknya mengganti seluruh foto dengan foto produknya sendiri.

## Daftar foto

| File lokal                | Sumber (ID di CDN)                        | Dipakai di              |
| ------------------------- | ----------------------------------------- | ----------------------- |
| hero-aurum.webp           | Pexels 3829441                            | Hero                    |
| aurum.webp                | Pexels 3829441 (potongan 4:5)             | Kartu Aurum Chrono      |
| azure.webp                | Unsplash photo-1585123334904-845d60e97b29 | Kartu Azure Automatic   |
| meridian.webp             | Unsplash photo-1524592094714-0f0654e20314 | Kartu Meridian          |
| ivory.webp                | Unsplash photo-1542496658-e33a6d0d50f6    | Kartu Ivory Chrono      |
| noir.webp                 | Unsplash photo-1612817159949-195b6eb9e31a | Kartu Noir Automatic    |
| savanna.webp              | Unsplash photo-1495856458515-0637185db551 | Kartu Savanna Field     |
| cendana.webp              | Unsplash photo-1594576722512-582bcd46fba3 | Kartu Cendana Wood      |
| antik.webp                | Unsplash photo-1509048191080-d2984bad6ae5 | Kartu Antik Saku        |
| detail-moonphase.webp     | Pexels 1034063                            | Banner detail           |
| lookbook-senja.webp       | Unsplash photo-1533139502658-0198f920d8e8 | Lookbook, Akhir pekan   |
| lookbook-pergelangan.webp | Pexels 1697214                            | Lookbook, Hari kerja    |
| lookbook-jas.webp         | Unsplash photo-1507679799987-c73779587ccf | Lookbook, Rapat penting |
| lookbook-formal.webp      | Pexels 1342609                            | Lookbook, Acara malam   |

URL Pexels: `https://www.pexels.com/photo/<ID>/`. URL CDN Unsplash: `https://images.unsplash.com/<photo-...>`.

Foto dikonversi ke WebP. Foto produk dipotong ke 4:5 dengan titik fokus manual lalu diubah ke 1000x1250. Hero dan banner dilebarkan ke 2000 px.

## Yang dicoba dan tidak dipakai

Wikimedia Commons (CC0 dan CC BY) diperiksa sebagai sumber berlisensi jelas. Sebagian besar hasilnya foto katalog amatir, foto museum, atau memperlihatkan merek besar, sehingga tidak dipakai.

## Font

Cormorant Garamond dan Manrope dari Google Fonts, subset Latin variable WOFF2, dilayani lokal lewat `next/font/local`. Lisensi SIL OFL 1.1, salinannya di `public/fonts/OFL-Cormorant-Garamond.txt` dan `public/fonts/OFL-Manrope.txt`.

- https://fonts.google.com/specimen/Cormorant+Garamond
- https://fonts.google.com/specimen/Manrope

## Lainnya

- `public/images/grain.svg`: tekstur noise yang dibuat sendiri, dipakai tipis di latar hero.
- `src/app/icon.svg`: ikon situs yang dibuat sendiri.
- Wordmark berupa teks, tanda dial dan seluruh ikon antarmuka berupa SVG yang ditulis sendiri sebagai komponen.
- Aset dari dua screenshot referensi tidak disertakan.
