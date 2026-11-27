import { newArrivals } from "@/content/products";
import { ProductCard } from "@/features/catalog/product-card";
import { SectionHeading } from "@/components/ui/section-heading";
import { ArrowIcon } from "@/components/ui/icons";

export function NewArrivals() {
  return (
    <section
      className="section section-ivory"
      id="koleksi"
      aria-labelledby="koleksi-title"
    >
      <div className="container">
        <SectionHeading
          id="koleksi-title"
          eyebrow="Koleksi terbaru"
          title={
            <>
              Baru <em>datang</em> di etalase
            </>
          }
          description="Model yang baru kami seleksi. Setiap harga tercantum jelas, dan stok selalu dikonfirmasi sebelum Anda membayar."
          action={
            <a className="text-link" href="#favorit">
              Lihat pilihan favorit
              <ArrowIcon />
            </a>
          }
        />
        <div className="product-grid">
          {newArrivals.map((product, index) => (
            <ProductCard
              key={product.id}
              product={product}
              index={index}
              sizes="(max-width: 560px) 92vw, (max-width: 1023px) 46vw, 290px"
            />
          ))}
        </div>
      </div>
    </section>
  );
}
