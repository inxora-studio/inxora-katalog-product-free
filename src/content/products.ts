import type { Product } from "@/types/catalog";

/**
 * Tautan contoh ke beranda marketplace. Ganti dengan URL halaman produk
 * masing-masing, atau hapus barisnya bila produk tidak dijual di marketplace.
 */
const DEMO_MARKETPLACE_URL = "https://www.tokopedia.com/";

/**
 * Data produk contoh. Nama, harga, dan spesifikasi bersifat demo dan tidak
 * mewakili usaha nyata. Ganti seluruh entri sebelum template dipakai.
 * Foto berlisensi bebas; sumbernya dicatat di docs/ASSETS.md.
 */
export const newArrivals: Product[] = [
  {
    id: "aurum-chrono",
    name: "Aurum Chrono",
    collection: "Chronograph",
    description:
      "Dial gelap dengan aksen emas dan sub-dial kecil, dipasang pada strap kulit cokelat.",
    price: 4850000,
    badge: "Baru",
    image: "/images/watches/aurum.webp",
    imageAlt:
      "Jam tangan chronograph berdial hitam dengan aksen emas dan strap kulit cokelat",
    marketplaceUrl: DEMO_MARKETPLACE_URL,
    specs: [
      { label: "Casing", value: "42 mm" },
      { label: "Strap", value: "Kulit" },
      { label: "Mesin", value: "Quartz" },
    ],
  },
  {
    id: "azure-automatic",
    name: "Azure Automatic",
    collection: "Dress",
    description:
      "Dial krem bersih dengan penunjuk tanggal dan strap karet biru yang ringan di pergelangan.",
    price: 5600000,
    badge: "Baru",
    image: "/images/watches/azure.webp",
    imageAlt:
      "Jam tangan berdial krem dengan strap karet biru di atas permukaan putih",
    marketplaceUrl: DEMO_MARKETPLACE_URL,
    specs: [
      { label: "Casing", value: "40 mm" },
      { label: "Strap", value: "Karet" },
      { label: "Mesin", value: "Automatic" },
    ],
  },
  {
    id: "meridian",
    name: "Meridian",
    collection: "Minimalis",
    description:
      "Dial putih tanpa angka dengan casing rose gold dan strap kulit taupe untuk pemakaian harian.",
    price: 2450000,
    badge: "Baru",
    image: "/images/watches/meridian.webp",
    imageAlt:
      "Tangan memegang jam minimalis berdial putih dengan casing rose gold dan strap taupe",
    imagePosition: "50% 40%",
    marketplaceUrl: DEMO_MARKETPLACE_URL,
    specs: [
      { label: "Casing", value: "36 mm" },
      { label: "Strap", value: "Kulit" },
      { label: "Mesin", value: "Quartz" },
    ],
  },
  {
    id: "ivory-chrono",
    name: "Ivory Chrono",
    collection: "Chronograph",
    description:
      "Chronograph dial krem dengan tiga sub-dial hitam dan bezel tachymeter.",
    price: 3750000,
    image: "/images/watches/ivory.webp",
    imageAlt:
      "Jam chronograph berdial krem dengan sub-dial hitam dan strap kulit cokelat tua",
    marketplaceUrl: DEMO_MARKETPLACE_URL,
    specs: [
      { label: "Casing", value: "44 mm" },
      { label: "Strap", value: "Kulit" },
      { label: "Mesin", value: "Quartz" },
    ],
  },
];

export const favorites: Product[] = [
  // Pilihan editorial, bukan data penjualan.
  {
    id: "noir-automatic",
    name: "Noir Automatic",
    collection: "Dress",
    description:
      "Dial hitam pekat dengan indeks tipis dan strap kulit hitam berjahitan krem.",
    price: 6900000,
    badge: "Favorit",
    image: "/images/watches/noir.webp",
    imageAlt:
      "Jam tangan berdial hitam dengan strap kulit hitam di permukaan gelap",
    marketplaceUrl: DEMO_MARKETPLACE_URL,
    specs: [
      { label: "Casing", value: "40 mm" },
      { label: "Strap", value: "Kulit" },
      { label: "Mesin", value: "Automatic" },
    ],
  },
  {
    id: "savanna-field",
    name: "Savanna Field",
    collection: "Outdoor",
    description:
      "Dial navy mudah dibaca dengan strap kulit mustard, cocok untuk akhir pekan.",
    price: 2980000,
    badge: "Favorit",
    image: "/images/watches/savanna.webp",
    imageAlt:
      "Jam tangan berdial navy dengan strap kulit mustard di atas batu dengan lanskap perbukitan",
    imagePosition: "50% 60%",
    marketplaceUrl: DEMO_MARKETPLACE_URL,
    specs: [
      { label: "Casing", value: "40 mm" },
      { label: "Strap", value: "Kulit" },
      { label: "Mesin", value: "Quartz" },
    ],
  },
  {
    id: "cendana-wood",
    name: "Cendana Wood",
    collection: "Kriya",
    description:
      "Gelang dan casing kayu dua warna. Ringan, hangat, dan tiap unit punya serat berbeda.",
    price: 1950000,
    badge: "Favorit",
    image: "/images/watches/cendana.webp",
    imageAlt: "Jam tangan kayu dengan gelang dua warna di atas papan kayu",
    marketplaceUrl: DEMO_MARKETPLACE_URL,
    specs: [
      { label: "Casing", value: "42 mm" },
      { label: "Strap", value: "Kayu" },
      { label: "Mesin", value: "Quartz" },
    ],
  },
  {
    id: "antik-saku",
    name: "Antik Saku",
    collection: "Vintage",
    description:
      "Jam saku berdial putih dengan angka Romawi dan rantai. Pelengkap setelan klasik.",
    price: 3200000,
    badge: "Stok terbatas",
    image: "/images/watches/antik.webp",
    imageAlt:
      "Jam saku berdial putih dengan angka Romawi tergantung pada rantai di jalan setapak",
    marketplaceUrl: DEMO_MARKETPLACE_URL,
    specs: [
      { label: "Casing", value: "46 mm" },
      { label: "Rantai", value: "Logam" },
      { label: "Mesin", value: "Mekanik" },
    ],
  },
];

export const products: Product[] = [...newArrivals, ...favorites];

/** Nama koleksi unik sesuai urutan kemunculan produk. */
export const collections: string[] = [
  ...new Set(products.map((product) => product.collection)),
];

export const lowestPrice: number = Math.min(
  ...products.map((product) => product.price),
);
