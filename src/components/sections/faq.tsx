import { faqs } from "@/content/site-content";
import { FaqList } from "@/components/ui/faq-list";
import { SectionHeading } from "@/components/ui/section-heading";

export function Faq() {
  return (
    <section
      className="section section-ivory"
      id="faq"
      aria-labelledby="faq-title"
    >
      <div className="container faq-layout">
        <SectionHeading
          id="faq-title"
          eyebrow="Pertanyaan umum"
          title={
            <>
              Sebelum <em>Anda bertanya</em>
            </>
          }
          description="Jawaban singkat untuk hal yang paling sering ditanyakan calon pembeli. Kebijakan di sini adalah contoh dan perlu disesuaikan."
        />
        <div data-reveal>
          <FaqList items={faqs} />
        </div>
      </div>
    </section>
  );
}
