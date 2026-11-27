export function formatRupiah(value: number): string {
  if (!Number.isFinite(value))
    throw new Error("Harga harus berupa angka valid.");
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0,
  }).format(value);
}

/** Bentuk ringkas untuk ringkasan, misalnya "Rp 1,95 jt" atau "Rp 750 rb". */
export function formatRupiahShort(value: number): string {
  if (!Number.isFinite(value))
    throw new Error("Harga harus berupa angka valid.");
  const number = (n: number) =>
    new Intl.NumberFormat("id-ID", { maximumFractionDigits: 2 }).format(n);
  if (value >= 1_000_000) return `Rp ${number(value / 1_000_000)} jt`;
  if (value >= 1_000) return `Rp ${number(value / 1_000)} rb`;
  return `Rp ${number(value)}`;
}
