import business from "@/config/business.json";
import { navLinks } from "@/config/navigation";
import { getHttpsUrl } from "@/lib/links";
import { getInquiryMessage } from "@/lib/order";
import { ContactAction } from "@/components/ui/contact-action";
import {
  ArrowUpRightIcon,
  LogoMark,
  WhatsAppIcon,
} from "@/components/ui/icons";

export function Footer() {
  const mapsUrl = getHttpsUrl(business.mapsUrl);
  const marketplaces = business.marketplaces
    .map((item) => ({ name: item.name, url: getHttpsUrl(item.url) }))
    .filter((item): item is { name: string; url: string } => item.url !== null);

  return (
    <footer className="site-footer" data-page-region>
      <div className="container footer-top">
        <div className="footer-brand">
          <a
            className="brand"
            href="#beranda"
            aria-label="Kembali ke awal halaman"
          >
            <LogoMark />
            <span>{business.wordmark}</span>
          </a>
          <p>
            {business.tagline}. Dipilih satu per satu, dijelaskan apa adanya.
          </p>
          <ContactAction
            className="button button-gold"
            message={getInquiryMessage(business.name)}
          >
            <WhatsAppIcon />
            <span>Tanya lewat WhatsApp</span>
          </ContactAction>
        </div>

        <nav className="footer-column" aria-label="Navigasi footer">
          <h2>Jelajahi</h2>
          <ul>
            {navLinks.map((link) => (
              <li key={link.href}>
                <a href={link.href}>{link.label}</a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="footer-column">
          <h2>Kunjungi</h2>
          <address>
            {business.address}
            {mapsUrl && (
              <>
                <br />
                <a href={mapsUrl} target="_blank" rel="noopener noreferrer">
                  Buka di peta
                  <ArrowUpRightIcon aria-hidden="true" />
                  <span className="visually-hidden"> (tab baru)</span>
                </a>
              </>
            )}
          </address>
          {business.email && (
            <p>
              <a href={`mailto:${business.email}`}>{business.email}</a>
            </p>
          )}
        </div>

        <div className="footer-column">
          <h2>Jam buka</h2>
          <dl className="hours">
            {business.openingHours.map((row) => (
              <div key={row.days}>
                <dt>{row.days}</dt>
                <dd>{row.hours}</dd>
              </div>
            ))}
          </dl>
          {marketplaces.length > 0 && (
            <>
              <h2 className="footer-subhead">Belanja online</h2>
              <ul>
                {marketplaces.map((item) => (
                  <li key={item.name}>
                    <a
                      href={item.url}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      {item.name}
                      <ArrowUpRightIcon aria-hidden="true" />
                      <span className="visually-hidden"> (tab baru)</span>
                    </a>
                  </li>
                ))}
              </ul>
            </>
          )}
        </div>
      </div>

      <p className="footer-mark" aria-hidden="true">
        {business.wordmark}
      </p>

      <div className="container footer-bottom">
        <p>
          © {new Date().getFullYear()} {business.name}. Seluruh hak cipta
          dimiliki pemilik toko.
        </p>
        <a href="#beranda">Kembali ke atas</a>
      </div>
    </footer>
  );
}
