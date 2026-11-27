import business from "@/config/business.json";
import { getHttpsUrl } from "@/lib/links";
import { getInquiryMessage } from "@/lib/order";
import { revealDelay } from "@/lib/motion";
import { ContactAction } from "@/components/ui/contact-action";
import { DialRing } from "@/components/ui/dial-ring";
import {
  ArrowUpRightIcon,
  ClockIcon,
  PinIcon,
  WhatsAppIcon,
} from "@/components/ui/icons";

export function ContactSection() {
  const mapsUrl = getHttpsUrl(business.mapsUrl);
  const marketplaces = business.marketplaces
    .map((item) => ({ name: item.name, url: getHttpsUrl(item.url) }))
    .filter((item): item is { name: string; url: string } => item.url !== null);

  return (
    <section
      className="section section-paper contact-section"
      id="kontak"
      aria-labelledby="kontak-title"
    >
      <div className="container">
        <div className="contact-card" data-reveal>
          <DialRing className="contact-dial" />
          <div className="contact-copy">
            <p className="eyebrow eyebrow-gold">Hubungi kami</p>
            <h2 id="kontak-title" className="display">
              Temukan jam yang <em>tepat untukmu.</em>
            </h2>
            <p>
              Ceritakan kebutuhan dan anggaran Anda. Kami bantu memilih model,
              ukuran, dan strap, lalu mengonfirmasi stok sebelum Anda membayar.
            </p>
            <div className="contact-actions">
              <ContactAction
                className="button button-gold"
                message={getInquiryMessage(business.name)}
              >
                <WhatsAppIcon />
                <span>Tanya lewat WhatsApp</span>
              </ContactAction>
              {marketplaces.map((item) => (
                <a
                  key={item.name}
                  className="button button-ghost"
                  href={item.url}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <span>{item.name}</span>
                  <ArrowUpRightIcon />
                  <span className="visually-hidden"> (tab baru)</span>
                </a>
              ))}
            </div>
          </div>

          <dl className="contact-info">
            <div style={revealDelay(0)}>
              <dt>
                <PinIcon />
                Toko
              </dt>
              <dd>
                {business.address}
                {mapsUrl && (
                  <>
                    <br />
                    <a href={mapsUrl} target="_blank" rel="noopener noreferrer">
                      Buka di peta
                      <span className="visually-hidden"> (tab baru)</span>
                    </a>
                  </>
                )}
              </dd>
            </div>
            <div>
              <dt>
                <ClockIcon />
                Jam buka
              </dt>
              <dd>
                {business.openingHours.map((row) => (
                  <span key={row.days} className="hours-row">
                    <span>{row.days}</span>
                    <span>{row.hours}</span>
                  </span>
                ))}
              </dd>
            </div>
          </dl>
        </div>
      </div>
    </section>
  );
}
