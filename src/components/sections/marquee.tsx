import { marqueeItems } from "@/content/site-content";

/** Pita jaminan berjalan. Salinan kedua disembunyikan dari pembaca layar. */
export function Marquee() {
  return (
    <div className="marquee">
      <div className="marquee-track">
        <ul>
          {marqueeItems.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
        <ul aria-hidden="true">
          {marqueeItems.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </div>
    </div>
  );
}
