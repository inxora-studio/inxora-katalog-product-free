import type { SVGProps } from "react";
type IconProps = SVGProps<SVGSVGElement>;

const base = {
  viewBox: "0 0 24 24",
  fill: "none",
  "aria-hidden": true,
} as const;

export function ArrowIcon(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <path
        d="M5 12h14m-6-6 6 6-6 6"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
export function ArrowUpRightIcon(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <path
        d="M7 17 17 7m0 0H8m9 0v9"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
export function ChevronIcon(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <path
        d="m9 6 6 6-6 6"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
export function WhatsAppIcon(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <path
        d="M20.5 11.7a8.5 8.5 0 0 1-12.6 7.5L3 20.5l1.3-4.8A8.5 8.5 0 1 1 20.5 11.7Z"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      <path
        d="m8.3 7.7 1.1 2.4-.8 1.1c.8 1.5 1.7 2.4 3.2 3.2l1.1-.8 2.4 1.1c.3.2.3.5.2.8-.4 1-1.1 1.5-2.1 1.3-3.8-.8-6.3-3.3-7.1-7.1-.2-1 .3-1.7 1.3-2.1.3-.1.6-.1.7.1Z"
        fill="currentColor"
      />
    </svg>
  );
}
export function PinIcon(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <path
        d="M19 10c0 5-7 11-7 11S5 15 5 10a7 7 0 1 1 14 0Z"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      <circle cx="12" cy="10" r="2.5" stroke="currentColor" strokeWidth="1.6" />
    </svg>
  );
}
export function ClockIcon(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="1.6" />
      <path
        d="M12 7v5l3 2"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
    </svg>
  );
}
export function CloseIcon(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <path
        d="m6 6 12 12M18 6 6 18"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
      />
    </svg>
  );
}
export function PlusIcon(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <path
        d="M12 5v14M5 12h14"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
      />
    </svg>
  );
}
export function QuoteIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 48 36" fill="currentColor" aria-hidden="true" {...props}>
      <path d="M0 36V19.6C0 8.3 6.1 1.2 17.6 0l1.4 5.6C13.1 7 10.2 10.4 9.8 15.6H19V36H0Zm27 0V19.6C27 8.3 33.1 1.2 44.6 0L46 5.6C40.1 7 37.2 10.4 36.8 15.6H46V36H27Z" />
    </svg>
  );
}

/** Tanda merek demo: dial dengan dua jarum. Ganti dengan logo usaha. */
export function LogoMark(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="1.2" />
      <circle cx="12" cy="12" r="7.4" stroke="currentColor" strokeWidth="0.6" />
      <path
        d="M12 12V6.4M12 12l3.6 2.2"
        stroke="currentColor"
        strokeWidth="1.3"
        strokeLinecap="round"
      />
      <circle cx="12" cy="12" r="1" fill="currentColor" />
    </svg>
  );
}
