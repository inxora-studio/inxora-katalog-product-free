"use client";

import { useEffect } from "react";

/**
 * Satu-satunya pendengar gulir halaman. Tugasnya:
 * 1. Menampilkan elemen [data-reveal] saat masuk layar.
 * 2. Mengisi --scroll-progress dan atribut data-scrolled pada <html>.
 * 3. Menggeser elemen [data-parallax] secara halus.
 * Dengan prefers-reduced-motion, semua konten langsung tampil tanpa gerak.
 */
export function PageEffects() {
  useEffect(() => {
    const root = document.documentElement;
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const targets = Array.from(
      document.querySelectorAll<HTMLElement>("[data-reveal]"),
    );

    let observer: IntersectionObserver | undefined;
    if (reduceMotion.matches || !("IntersectionObserver" in window)) {
      targets.forEach((element) => element.classList.add("is-visible"));
    } else {
      observer = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            if (!entry.isIntersecting) continue;
            entry.target.classList.add("is-visible");
            observer?.unobserve(entry.target);
          }
        },
        { threshold: 0.12, rootMargin: "0px 0px -6% 0px" },
      );
      targets.forEach((element) => observer?.observe(element));
    }

    const parallax = Array.from(
      document.querySelectorAll<HTMLElement>("[data-parallax]"),
    );
    let frame = 0;

    function update() {
      frame = 0;
      const offset = window.scrollY;
      const range = root.scrollHeight - window.innerHeight;
      root.style.setProperty(
        "--scroll-progress",
        range > 0 ? Math.min(1, offset / range).toFixed(4) : "0",
      );
      root.toggleAttribute("data-scrolled", offset > 24);

      if (reduceMotion.matches) return;
      for (const element of parallax) {
        const rect = element.getBoundingClientRect();
        if (rect.bottom < -240 || rect.top > window.innerHeight + 240) continue;
        const speed = Number(element.dataset.parallax) || 0.1;
        const fromCenter = rect.top + rect.height / 2 - window.innerHeight / 2;
        element.style.setProperty(
          "--parallax",
          `${(-fromCenter * speed).toFixed(1)}px`,
        );
      }
    }

    function schedule() {
      if (!frame) frame = window.requestAnimationFrame(update);
    }

    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      observer?.disconnect();
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, []);

  return null;
}
