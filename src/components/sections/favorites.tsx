import business from "@/config/business.json";
import { favorites } from "@/content/products";
import { getInquiryMessage } from "@/lib/order";
import { revealDelay } from "@/lib/motion";
import { ProductCard } from "@/features/catalog/product-card";
import { ContactAction } from "@/components/ui/contact-action";
import { WhatsAppIcon } from "@/components/ui/icons";

export function Favorites() {
  return (
    <section
      className="section section-paper"
      id="favorit"
      aria-labelledby="favorit-title"
    >
      <div className="container favorites-layout">
        <div className="favorites-intro">
          <p className="eyebrow" data-reveal>
            Pilihan editor
          </p>
          <h2
            id="favorit-title"
            className="display"
            data-reveal
            style={revealDelay(90)}
          >
            Favorit yang mudah <em>dicintai</em>
          </h2>
          <p className="section-lead" data-reveal style={revealDelay(180)}>
            Empat model yang menurut kami seimbang antara tampilan, kenyamanan,
            dan harga. Cocok untuk pembeli pertama maupun yang sedang menambah
            koleksi.
          </p>
          <div data-reveal style={revealDelay(260)}>
            <ContactAction
              className="button button-dark"
              message={getInquiryMessage(business.name)}
            >
              <WhatsAppIcon />
              <span>Minta rekomendasi</span>
            </ContactAction>
          </div>
        </div>
        <div className="product-grid product-grid-two">
          {favorites.map((product, index) => (
            <ProductCard
              key={product.id}
              product={product}
              variant="square"
              index={index}
              sizes="(max-width: 560px) 92vw, (max-width: 1023px) 46vw, 380px"
            />
          ))}
        </div>
      </div>
    </section>
  );
}
