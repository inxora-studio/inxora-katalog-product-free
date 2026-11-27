import Image from "next/image";
import business from "@/config/business.json";
import {
  collections,
  lowestPrice,
  newArrivals,
  products,
} from "@/content/products";
import { formatRupiah, formatRupiahShort } from "@/lib/format";
import { getInquiryMessage } from "@/lib/order";
import { stagger } from "@/lib/motion";
import { ContactAction } from "@/components/ui/contact-action";
import { DialRing } from "@/components/ui/dial-ring";
import { HeroStage } from "@/components/ui/hero-stage";
import { ArrowIcon, WhatsAppIcon } from "@/components/ui/icons";

export function Hero() {
  const spotlight = newArrivals[0];
  const stats = [
    { value: String(products.length), label: "Model pilihan" },
    { value: String(collections.length), label: "Koleksi" },
    { value: formatRupiahShort(lowestPrice), label: "Harga mulai" },
  ];

  return (
    <section
      className="hero"
      id="beranda"
      aria-labelledby="hero-title"
      data-tilt-area
    >
      <div className="hero-bg" aria-hidden="true" />
      <div className="container hero-grid">
        <div className="hero-copy">
          <p className="eyebrow eyebrow-gold rise" style={stagger(0)}>
            Koleksi jam tangan pilihan
          </p>
          <h1 id="hero-title" className="display hero-title">
            <span className="line">
              <span className="line-inner" style={stagger(1)}>
                Jam tangan yang
              </span>
            </span>
            <span className="line">
              <span className="line-inner" style={stagger(2)}>
                pantas menemani
              </span>
            </span>
            <span className="line">
              <span className="line-inner" style={stagger(3)}>
                <em>momen terbaikmu.</em>
              </span>
            </span>
          </h1>
          <p className="hero-lead rise" style={stagger(4)}>
            {business.name} menyeleksi jam klasik dan modern satu per satu.
            Lihat koleksinya, bandingkan harga, lalu tanyakan ketersediaan
            langsung lewat WhatsApp.
          </p>
          <div className="hero-actions rise" style={stagger(5)}>
            <a className="button button-gold" href="#koleksi">
              <span>Lihat koleksi</span>
              <span className="icon-chip">
                <ArrowIcon />
              </span>
            </a>
            <ContactAction
              className="button button-ghost"
              message={getInquiryMessage(business.name)}
            >
              <WhatsAppIcon />
              <span>Tanya lewat WhatsApp</span>
            </ContactAction>
          </div>
          <dl className="hero-stats rise" style={stagger(6)}>
            {stats.map((stat) => (
              <div key={stat.label}>
                <dt>{stat.label}</dt>
                <dd>{stat.value}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="hero-visual">
          <HeroStage>
            <DialRing className="hero-dial hero-dial-outer" />
            <DialRing className="hero-dial hero-dial-inner" />
            <div className="hero-outline" aria-hidden="true" />
            <div className="hero-frame">
              <Image
                src="/images/watches/hero-aurum.webp"
                alt="Jam tangan chronograph berdial hitam dengan aksen emas dan strap kulit cokelat di atas permukaan gelap"
                fill
                priority
                sizes="(max-width: 959px) 88vw, 560px"
                style={{ objectPosition: "50% 50%" }}
              />
            </div>
            <div className="hero-chip hero-chip-product">
              <span className="chip-dot" aria-hidden="true" />
              <div>
                <p>{spotlight.name}</p>
                <p>{formatRupiah(spotlight.price)}</p>
              </div>
            </div>
            <div className="hero-chip hero-chip-note">
              <p>Dipilih satu per satu</p>
            </div>
          </HeroStage>
        </div>
      </div>

      <a className="scroll-cue rise" style={stagger(8)} href="#koleksi">
        <span>Gulir</span>
        <i aria-hidden="true" />
      </a>
    </section>
  );
}
