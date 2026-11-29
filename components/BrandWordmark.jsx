/**
 * Wordmark "KONCO LULUS / ACADEMY" with flanking thin lines matching the brand reference.
 */
export default function BrandWordmark({ variant = "light" }) {
  const isDark = variant === "dark";
  const titleColor = isDark ? "text-white" : "text-navy-900";
  const subColor = isDark ? "text-white/80" : "text-ink-soft";
  const lineColor = isDark ? "bg-white/40" : "bg-navy-900/25";

  return (
    <span className="inline-flex min-w-0 flex-col leading-none">
      <span
        className={`block whitespace-nowrap font-display text-[13px] font-extrabold tracking-[0.02em] sm:text-[17px] ${titleColor}`}
      >
        KONCO LULUS
      </span>
      <span className="mt-1 flex w-full items-center gap-2">
        <span className={`h-px flex-1 ${lineColor}`} aria-hidden="true" />
        <span
          className={`shrink-0 font-display text-[8px] font-semibold uppercase tracking-[0.26em] sm:text-[9.5px] ${subColor}`}
        >
          ACADEMY
        </span>
        <span className={`h-px flex-1 ${lineColor}`} aria-hidden="true" />
      </span>
    </span>
  );
}

