import Image from "next/image";
import { lookbook } from "@/content/site-content";
import { revealDelay } from "@/lib/motion";
import { SectionHeading } from "@/components/ui/section-heading";

export function Lookbook() {
  return (
    <section
      className="section section-sand"
      id="lookbook"
      aria-labelledby="lookbook-title"
    >
      <div className="container">
        <SectionHeading
          id="lookbook-title"
          eyebrow="Lookbook"
          title={
            <>
              Dipakai dari pagi sampai <em>malam</em>
            </>
          }
          description="Jam yang baik tidak hanya duduk di etalase. Ia menemani akhir pekan, rapat penting, dan acara malam."
        />
        <ul className="lookbook-grid">
          {lookbook.map((item, index) => (
            <li
              key={item.id}
              className={`look look-${item.id}`}
              data-reveal="image"
              style={revealDelay(index * 120)}
            >
              <Image
                src={item.image}
                alt={item.imageAlt}
                width={item.width}
                height={item.height}
                sizes="(max-width: 700px) 92vw, (max-width: 1023px) 46vw, 480px"
                style={
                  item.imagePosition
                    ? { objectPosition: item.imagePosition }
                    : undefined
                }
              />
              <span className="look-caption">{item.caption}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
