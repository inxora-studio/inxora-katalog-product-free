import Image from "next/image";
import { ArrowIcon } from "@/components/ui/icons";
import { revealDelay } from "@/lib/motion";

export function FeatureBanner() {
  return (
    <section className="banner" id="detail" aria-labelledby="detail-title">
      <div className="banner-media" data-parallax="0.09">
        <Image
          src="/images/watches/detail-moonphase.webp"
          alt="Dial jam tangan analog dengan angka Romawi, penunjuk tanggal, hari, bulan, dan fase bulan"
          fill
          sizes="100vw"
        />
      </div>
      <div className="banner-shade" aria-hidden="true" />
      <div className="container banner-inner">
        <div className="banner-copy">
          <p className="eyebrow eyebrow-gold" data-reveal>
            Detail
          </p>
          <h2
            id="detail-title"
            className="display"
            data-reveal
            style={revealDelay(90)}
          >
            Keindahan jam ada di <em>hal yang kecil.</em>
          </h2>
          <p data-reveal style={revealDelay(180)}>
            Angka Romawi, sub-dial tanggal, dan fase bulan. Kami memotret dari
            dekat supaya Anda tahu persis apa yang dibeli, tanpa kejutan saat
            paket tiba.
          </p>
          <a
            className="button button-gold"
            href="#favorit"
            data-reveal
            style={revealDelay(260)}
          >
            <span>Jelajahi pilihan editor</span>
            <span className="icon-chip">
              <ArrowIcon />
            </span>
          </a>
        </div>
      </div>
    </section>
  );
}
