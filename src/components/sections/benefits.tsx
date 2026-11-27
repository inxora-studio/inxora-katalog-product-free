import { benefits } from "@/content/site-content";
import { revealDelay } from "@/lib/motion";
import { SectionHeading } from "@/components/ui/section-heading";

export function Benefits() {
  return (
    <section
      className="section section-ivory"
      id="layanan"
      aria-labelledby="layanan-title"
    >
      <div className="container">
        <SectionHeading
          id="layanan-title"
          eyebrow="Cara kami bekerja"
          title={
            <>
              Belanja jam yang <em>tenang</em>
            </>
          }
          description="Membeli jam adalah keputusan yang tidak perlu terburu-buru. Inilah yang kami jaga di setiap transaksi."
        />
        <ol className="benefit-list">
          {benefits.map((benefit, index) => (
            <li
              key={benefit.id}
              className="benefit"
              data-reveal
              style={revealDelay(index * 110)}
            >
              <span className="benefit-number" aria-hidden="true">
                {String(index + 1).padStart(2, "0")}
              </span>
              <h3 className="display">{benefit.title}</h3>
              <p>{benefit.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
