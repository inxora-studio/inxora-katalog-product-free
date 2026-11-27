import Image from "next/image";
import business from "@/config/business.json";
import { formatRupiah } from "@/lib/format";
import { getHttpsUrl } from "@/lib/links";
import { getInquiryMessage } from "@/lib/order";
import { revealDelay } from "@/lib/motion";
import type { Product } from "@/types/catalog";
import { ContactAction } from "@/components/ui/contact-action";
import { ArrowUpRightIcon, WhatsAppIcon } from "@/components/ui/icons";

type ProductCardProps = {
  product: Product;
  /** "portrait" 4:5 untuk koleksi baru, "square" 1:1 untuk pilihan favorit. */
  variant?: "portrait" | "square";
  /** Urutan kartu pada barisnya, dipakai untuk jeda animasi. */
  index?: number;
  sizes: string;
};

export function ProductCard({
  product,
  variant = "portrait",
  index = 0,
  sizes,
}: ProductCardProps) {
  const price = formatRupiah(product.price);
  const marketplaceUrl = getHttpsUrl(product.marketplaceUrl);
  const delay = (index % 4) * 110;

  return (
    <article className={`product-card product-card-${variant}`}>
      <div
        className="product-media"
        data-reveal="image"
        style={revealDelay(delay)}
      >
        <Image
          src={product.image}
          alt={product.imageAlt}
          width={1000}
          height={1250}
          sizes={sizes}
          style={
            product.imagePosition
              ? { objectPosition: product.imagePosition }
              : undefined
          }
        />
        {product.badge && (
          <span className="product-badge">{product.badge}</span>
        )}
      </div>

      <div
        className="product-info"
        data-reveal
        style={revealDelay(delay + 140)}
      >
        <p className="product-collection">{product.collection}</p>
        <h3 className="product-name display">{product.name}</h3>
        <p className="product-description">{product.description}</p>
        <ul
          className="product-specs"
          aria-label={`Spesifikasi ${product.name}`}
        >
          {product.specs.map((spec) => (
            <li key={spec.label}>
              <span>{spec.label}</span>
              {spec.value}
            </li>
          ))}
        </ul>

        <div className="product-foot">
          <p className="product-price">
            <span className="visually-hidden">Harga </span>
            {price}
          </p>
          {marketplaceUrl && (
            <a
              className="product-market"
              href={marketplaceUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Lihat ${product.name} di marketplace (tab baru)`}
            >
              Marketplace
              <ArrowUpRightIcon />
            </a>
          )}
        </div>

        <ContactAction
          className="button button-outline-dark button-block"
          message={getInquiryMessage(business.name, {
            name: product.name,
            price,
          })}
          label={`Tanya ketersediaan ${product.name}`}
        >
          <WhatsAppIcon />
          <span>Tanya ketersediaan</span>
        </ContactAction>
      </div>
    </article>
  );
}
