import type { ReactNode } from "react";
import { revealDelay } from "@/lib/motion";

type SectionHeadingProps = {
  id: string;
  eyebrow: string;
  /** Judul. Bungkus kata penekanan dengan <em>. */
  title: ReactNode;
  description?: string;
  action?: ReactNode;
  tone?: "light" | "dark";
  align?: "start" | "center";
};

export function SectionHeading({
  id,
  eyebrow,
  title,
  description,
  action,
  tone = "light",
  align = "start",
}: SectionHeadingProps) {
  return (
    <header
      className={`section-head section-head-${tone} section-head-${align}`}
    >
      <div className="section-head-copy">
        <p className="eyebrow" data-reveal>
          {eyebrow}
        </p>
        <h2 id={id} className="display" data-reveal style={revealDelay(90)}>
          {title}
        </h2>
        {description && (
          <p className="section-lead" data-reveal style={revealDelay(180)}>
            {description}
          </p>
        )}
      </div>
      {action && (
        <div
          className="section-head-action"
          data-reveal
          style={revealDelay(240)}
        >
          {action}
        </div>
      )}
    </header>
  );
}
