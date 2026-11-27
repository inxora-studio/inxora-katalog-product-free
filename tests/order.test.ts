import assert from "node:assert/strict";
import test from "node:test";
import { formatRupiah, formatRupiahShort } from "../src/lib/format.ts";
import { getHttpsUrl } from "../src/lib/links.ts";
import { getInquiryMessage, getOrderUrl } from "../src/lib/order.ts";

test("demo tidak membuka kontak nyata walaupun nomor sudah diisi", () => {
  assert.equal(
    getOrderUrl({ demo: true, whatsapp: "081234567890" }, "Pesan contoh"),
    null,
  );
});

test("kontak kosong tetap memakai pratinjau saat demo dinonaktifkan", () => {
  assert.equal(
    getOrderUrl({ demo: false, whatsapp: "" }, "Pesan contoh"),
    null,
  );
});

test("pertanyaan produk diteruskan utuh ke WhatsApp pada mode usaha", () => {
  const message = getInquiryMessage("Toko & Waktu", {
    name: "Jam + Rantai",
    price: "Rp 2.450.000",
  });
  const href = getOrderUrl(
    { demo: false, whatsapp: "0812-3456-7890" },
    message,
  );
  assert.ok(href);
  const url = new URL(href);
  assert.equal(url.origin, "https://wa.me");
  assert.equal(url.pathname, "/6281234567890");
  assert.equal(url.searchParams.get("text"), message);
  assert.ok(message.includes("Toko & Waktu"));
  assert.ok(message.includes("Jam + Rantai"));
  assert.ok(message.includes("Rp 2.450.000"));
});

test("pesan umum tidak menyebut produk", () => {
  const message = getInquiryMessage("Kairos");
  assert.ok(message.includes("Kairos"));
  assert.ok(!message.includes("tertarik dengan"));
});

test("tautan kosong dianggap belum diisi", () => {
  assert.equal(getHttpsUrl(), null);
  assert.equal(getHttpsUrl("   "), null);
});

test("tautan eksternal hanya menerima HTTPS tanpa kredensial", () => {
  assert.equal(
    getHttpsUrl("https://www.tokopedia.com/toko/jam"),
    "https://www.tokopedia.com/toko/jam",
  );
  for (const value of [
    "http://toko.id/jam",
    "javascript:alert(1)",
    "https://user:pass@toko.id/jam",
    "bukan url",
  ]) {
    assert.throws(() => getHttpsUrl(value), value);
  }
});

test("harga diformat penuh dan ringkas dalam rupiah", () => {
  assert.equal(formatRupiah(4850000).replace(/\s/g, " "), "Rp 4.850.000");
  assert.equal(formatRupiahShort(1950000), "Rp 1,95 jt");
  assert.equal(formatRupiahShort(2000000), "Rp 2 jt");
  assert.equal(formatRupiahShort(750000), "Rp 750 rb");
  assert.throws(() => formatRupiahShort(Number.NaN));
});
