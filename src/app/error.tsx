"use client";

export default function ErrorPage({ reset }: { reset: () => void }) {
  return (
    <main className="status-page" id="main-content">
      <p className="eyebrow eyebrow-gold">Terjadi kendala</p>
      <h1 className="display">Halaman belum bisa dimuat</h1>
      <p>Silakan coba memuat halaman kembali.</p>
      <button
        className="button button-gold"
        type="button"
        onClick={() => reset()}
      >
        Muat ulang
      </button>
    </main>
  );
}
