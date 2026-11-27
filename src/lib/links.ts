/**
 * Menerima tautan eksternal (marketplace, Google Maps) hanya bila berupa URL
 * HTTPS tanpa kredensial. Nilai kosong berarti tautan belum diisi.
 */
export function getHttpsUrl(input?: string): string | null {
  const value = input?.trim();
  if (!value) return null;
  let url: URL;
  try {
    url = new URL(value);
  } catch {
    throw new Error("Tautan harus berupa URL yang valid.");
  }
  if (url.protocol !== "https:" || url.username || url.password) {
    throw new Error("Tautan harus HTTPS tanpa kredensial.");
  }
  return url.toString();
}
