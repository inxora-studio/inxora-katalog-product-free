import business from "@/config/business.json";
import { testimonials } from "@/content/site-content";
import { SectionHeading } from "@/components/ui/section-heading";
import { TestimonialSlider } from "@/components/ui/testimonial-slider";

/**
 * Pada mode usaha (demo: false), ulasan bertanda sample disembunyikan. Bila
 * tidak ada ulasan asli, seluruh bagian tidak ditampilkan.
 */
export function Testimonials() {
  const items = business.demo
    ? testimonials
    : testimonials.filter((item) => !item.sample);
  if (items.length === 0) return null;

  return (
    <section
      className="section section-ink"
      id="ulasan"
      aria-labelledby="ulasan-title"
    >
      <div className="container">
        <SectionHeading
          id="ulasan-title"
          tone="dark"
          eyebrow="Ulasan"
          title={
            <>
              Kata mereka yang <em>sudah memilih</em>
            </>
          }
          description={
            business.demo
              ? "Ulasan di bawah adalah contoh untuk menunjukkan tata letak. Ganti dengan ulasan asli sebelum template dipakai."
              : undefined
          }
        />
        <div data-reveal>
          <TestimonialSlider items={items} />
        </div>
      </div>
    </section>
  );
}
