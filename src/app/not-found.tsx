import Link from "next/link";

export default function NotFound() {
  return (
    <main className="status-page" id="main-content">
      <p className="eyebrow eyebrow-gold">Error 404</p>
      <h1 className="display">Halaman tidak ditemukan</h1>
      <p>Alamat yang Anda tuju tidak ada atau sudah dipindahkan.</p>
      <Link className="button button-gold" href="/">
        Kembali ke beranda
      </Link>
    </main>
  );
}
