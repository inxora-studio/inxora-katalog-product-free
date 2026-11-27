"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import type { Testimonial } from "@/types/catalog";
import { ChevronIcon, QuoteIcon } from "./icons";

export function TestimonialSlider({ items }: { items: Testimonial[] }) {
  const track = useRef<HTMLUListElement>(null);
  const [index, setIndex] = useState(0);
  const [canPrev, setCanPrev] = useState(false);
  const [canNext, setCanNext] = useState(false);
  const [scrollable, setScrollable] = useState(false);

  const measure = useCallback(() => {
    const element = track.current;
    if (!element) return;
    const first = element.firstElementChild as HTMLElement | null;
    const step = first ? first.offsetWidth + 20 : element.clientWidth;
    const max = element.scrollWidth - element.clientWidth;
    setScrollable(max > 4);
    setCanPrev(element.scrollLeft > 4);
    setCanNext(element.scrollLeft < max - 4);
    setIndex(
      Math.min(
        items.length - 1,
        Math.max(0, Math.round(element.scrollLeft / step)),
      ),
    );
  }, [items.length]);

  useEffect(() => {
    measure();
    const element = track.current;
    if (!element) return;
    element.addEventListener("scroll", measure, { passive: true });
    window.addEventListener("resize", measure);
    return () => {
      element.removeEventListener("scroll", measure);
      window.removeEventListener("resize", measure);
    };
  }, [measure]);

  function move(direction: 1 | -1) {
    const element = track.current;
    if (!element) return;
    const first = element.firstElementChild as HTMLElement | null;
    const step = first ? first.offsetWidth + 20 : element.clientWidth;
    element.scrollBy({ left: direction * step, behavior: "smooth" });
  }

  return (
    <div className="slider">
      <ul
        ref={track}
        className="slider-track"
        tabIndex={0}
        aria-label="Ulasan pelanggan, geser untuk melihat lainnya"
      >
        {items.map((item) => (
          <li key={item.id} className="review">
            <QuoteIcon className="review-mark" />
            <blockquote>
              <p>{item.quote}</p>
            </blockquote>
            <footer>
              <p className="review-name">{item.name}</p>
              <p className="review-context">{item.context}</p>
              {item.sample && <p className="review-sample">Contoh ulasan</p>}
            </footer>
          </li>
        ))}
      </ul>

      {scrollable && (
        <div className="slider-controls">
          <p className="slider-count" aria-live="polite">
            <span>{String(index + 1).padStart(2, "0")}</span>
            {" / "}
            {String(items.length).padStart(2, "0")}
          </p>
          <div className="slider-buttons">
            <button
              type="button"
              className="icon-button slider-prev"
              onClick={() => move(-1)}
              disabled={!canPrev}
              aria-label="Ulasan sebelumnya"
            >
              <ChevronIcon />
            </button>
            <button
              type="button"
              className="icon-button"
              onClick={() => move(1)}
              disabled={!canNext}
              aria-label="Ulasan berikutnya"
            >
              <ChevronIcon />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
