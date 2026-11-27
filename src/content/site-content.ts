import type {
  Benefit,
  FaqItem,
  LookbookItem,
  Testimonial,
} from "@/types/catalog";

export const marqueeItems = [
  "Dipilih satu per satu",
  "Cek unit sebelum dikirim",
  "Garansi toko tertulis",
  "Kemasan hadiah",
  "Pengiriman berasuransi",
  "Konsultasi lewat WhatsApp",
];

/** Kebijakan di bawah adalah contoh. Sesuaikan dengan aturan toko sebenarnya. */
export const benefits: Benefit[] = [
  {
    id: "seleksi",
    title: "Seleksi tangan pertama",
    text: "Setiap model dipilih dari desain, bahan, dan reputasi mesinnya, bukan dari seberapa mudah dijual.",
  },
  {
    id: "pemeriksaan",
    title: "Pemeriksaan unit",
    text: "Fungsi, goresan, dan kelengkapan dicek sebelum unit difoto dan ditawarkan.",
  },
  {
    id: "garansi",
    title: "Garansi toko",
    text: "Masa garansi dan layanan servis dicatat tertulis agar jelas sebelum Anda membeli.",
  },
  {
    id: "pengiriman",
    title: "Pengiriman aman",
    text: "Jam dikemas berlapis dalam kotak hadiah dan dapat diasuransikan selama perjalanan.",
  },
];

export const lookbook: LookbookItem[] = [
  {
    id: "senja",
    caption: "Akhir pekan",
    image: "/images/watches/lookbook-senja.webp",
    imageAlt: "Jam tangan di atas batu karang menghadap matahari terbenam",
    width: 1200,
    height: 1575,
  },
  {
    id: "kerja",
    caption: "Hari kerja",
    image: "/images/watches/lookbook-pergelangan.webp",
    imageAlt: "Jam tangan berdial putih di pergelangan tangan berlengan gelap",
    width: 1400,
    height: 934,
    imagePosition: "40% 55%",
  },
  {
    id: "rapat",
    caption: "Rapat penting",
    image: "/images/watches/lookbook-jas.webp",
    imageAlt:
      "Pria berjas biru tua merapikan kancing dengan jam di pergelangan",
    width: 1400,
    height: 934,
    imagePosition: "50% 72%",
  },
  {
    id: "malam",
    caption: "Acara malam",
    image: "/images/watches/lookbook-formal.webp",
    imageAlt:
      "Pria berjas cokelat merapikan dasi dengan jam emas di pergelangan",
    width: 1200,
    height: 1248,
    imagePosition: "15% 60%",
  },
];

/**
 * Ulasan contoh. Tampil dengan label "Contoh ulasan" selama sample bernilai
 * true. Ganti dengan ulasan asli beserta izin nama, lalu ubah sample ke false.
 * Bila daftar kosong pada mode usaha, bagian ulasan disembunyikan.
 */
export const testimonials: Testimonial[] = [
  {
    id: "t1",
    quote:
      "Jam sampai rapi dan sama seperti di foto. Admin menjelaskan ukuran strap dengan sabar sebelum saya memutuskan.",
    name: "Pelanggan contoh A",
    context: "Membeli jam dress",
    sample: true,
  },
  {
    id: "t2",
    quote:
      "Proses tanya stok lewat WhatsApp cepat. Kemasannya cukup pantas untuk dijadikan hadiah ulang tahun.",
    name: "Pelanggan contoh B",
    context: "Membeli sebagai hadiah",
    sample: true,
  },
  {
    id: "t3",
    quote:
      "Saya dibantu memilih antara dua model. Rekomendasinya jujur, termasuk saat saya sebenarnya ingin yang lebih murah.",
    name: "Pelanggan contoh C",
    context: "Pembeli pertama",
    sample: true,
  },
];

export const faqs: FaqItem[] = [
  {
    id: "stok",
    question: "Apakah semua jam ready stock?",
    answer:
      "Stok dikonfirmasi pemilik. Kirim nama model lewat WhatsApp dan kami cek unitnya sebelum Anda membayar apa pun.",
  },
  {
    id: "pesan",
    question: "Bagaimana cara memesan?",
    answer:
      "Pilih model, tekan Tanya ketersediaan, lalu kami membalas dengan detail unit, ongkos kirim, dan cara pembayaran. Website ini tidak memiliki checkout otomatis.",
  },
  {
    id: "garansi",
    question: "Apakah ada garansi?",
    answer:
      "Contoh kebijakan: garansi toko 12 bulan untuk mesin, tidak termasuk kerusakan akibat benturan atau air pada model non water resistant. Ganti dengan aturan toko Anda.",
  },
  {
    id: "strap",
    question: "Bisa mengganti strap?",
    answer:
      "Bisa untuk sebagian besar model. Tanyakan lebar lug model yang Anda pilih supaya strap pengganti tepat ukurannya.",
  },
  {
    id: "marketplace",
    question: "Bisakah membeli lewat marketplace?",
    answer:
      "Bisa. Tombol marketplace pada tiap produk membuka halaman produk di toko online kami bila tautannya sudah diisi.",
  },
];
