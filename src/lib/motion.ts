import type { CSSProperties } from "react";

/** Jeda animasi kemunculan (ms) untuk elemen ber-atribut data-reveal. */
export function revealDelay(ms: number): CSSProperties {
  return { "--reveal-delay": `${ms}ms` } as CSSProperties;
}

/** Urutan animasi berjenjang untuk elemen yang tampil saat halaman dimuat. */
export function stagger(index: number): CSSProperties {
  return { "--i": index } as CSSProperties;
}
