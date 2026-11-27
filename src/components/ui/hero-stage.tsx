"use client";

import { useEffect, useRef, type ReactNode } from "react";

/**
 * Panggung 3D untuk hero. Kemiringan mengikuti pointer pada seluruh area
 * [data-tilt-area]. Nonaktif pada layar sentuh dan saat reduced motion.
 */
export function HeroStage({ children }: { children: ReactNode }) {
  const stage = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = stage.current;
    if (!element) return;
    const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)");
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (!finePointer.matches || reduceMotion.matches) return;

    const area =
      element.closest<HTMLElement>("[data-tilt-area]") ?? element.parentElement;
    if (!area) return;

    let frame = 0;
    function reset() {
      if (frame) cancelAnimationFrame(frame);
      element?.style.setProperty("--tilt-x", "0deg");
      element?.style.setProperty("--tilt-y", "0deg");
      element?.style.setProperty("--shift-x", "0px");
      element?.style.setProperty("--shift-y", "0px");
    }
    function move(event: PointerEvent) {
      if (frame) cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const rect = area!.getBoundingClientRect();
        const x = (event.clientX - rect.left) / rect.width - 0.5;
        const y = (event.clientY - rect.top) / rect.height - 0.5;
        element!.style.setProperty("--tilt-x", `${(-y * 7).toFixed(2)}deg`);
        element!.style.setProperty("--tilt-y", `${(x * 10).toFixed(2)}deg`);
        element!.style.setProperty("--shift-x", `${(x * 18).toFixed(1)}px`);
        element!.style.setProperty("--shift-y", `${(y * 12).toFixed(1)}px`);
      });
    }

    area.addEventListener("pointermove", move);
    area.addEventListener("pointerleave", reset);
    return () => {
      area.removeEventListener("pointermove", move);
      area.removeEventListener("pointerleave", reset);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <div ref={stage} className="hero-stage">
      {children}
    </div>
  );
}
