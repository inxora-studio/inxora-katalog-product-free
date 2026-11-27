const ticks = Array.from({ length: 60 }, (_, index) => index);

/** Cincin indeks menit ala dial jam. Dekoratif, diputar lambat lewat CSS. */
export function DialRing({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 200 200"
      fill="none"
      aria-hidden="true"
      focusable="false"
    >
      <circle
        cx="100"
        cy="100"
        r="99"
        stroke="currentColor"
        strokeWidth="0.5"
      />
      <circle
        cx="100"
        cy="100"
        r="82"
        stroke="currentColor"
        strokeWidth="0.35"
      />
      {ticks.map((tick) => {
        const major = tick % 5 === 0;
        return (
          <line
            key={tick}
            x1="100"
            y1={major ? 3 : 6}
            x2="100"
            y2={major ? 15 : 11}
            stroke="currentColor"
            strokeWidth={major ? 1.1 : 0.5}
            transform={`rotate(${tick * 6} 100 100)`}
          />
        );
      })}
    </svg>
  );
}
