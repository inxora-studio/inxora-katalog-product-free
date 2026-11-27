export type ProductBadge = "Baru" | "Favorit" | "Stok terbatas";

export type ProductSpec = { label: string; value: string };

export type Product = {
  id: string;
  name: string;
  collection: string;
  description: string;
  /** Harga dalam rupiah, tanpa pemisah ribuan. */
  price: number;
  badge?: ProductBadge;
  image: string;
  imageAlt: string;
  /** Posisi object-position bila subjek foto berada di tepi. */
  imagePosition?: string;
  specs: ProductSpec[];
  /** Tautan HTTPS ke halaman produk di marketplace. Kosongkan bila belum ada. */
  marketplaceUrl?: string;
};

export type Testimonial = {
  id: string;
  quote: string;
  name: string;
  context: string;
  /** Tandai true selama isi masih contoh. Ulasan asli wajib false. */
  sample: boolean;
};

export type FaqItem = { id: string; question: string; answer: string };

export type Benefit = { id: string; title: string; text: string };

export type LookbookItem = {
  id: string;
  caption: string;
  image: string;
  imageAlt: string;
  width: number;
  height: number;
  /** Posisi object-position agar jam tetap terlihat saat foto dipotong. */
  imagePosition?: string;
};
