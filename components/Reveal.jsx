"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";

// useLayoutEffect hanya di browser; di server dipakai useEffect (tidak berjalan)
// supaya tidak muncul peringatan saat render di server.
const useIsoLayoutEffect =
  typeof window !== "undefined" ? useLayoutEffect : useEffect;

// Keadaan awal sebelum elemen terlihat. Di layar kecil semua arah jadi "dari bawah"
// supaya tidak pernah menimbulkan scroll horizontal di HP.
const HIDDEN = {
  up: "opacity-0 translate-y-6",
  left: "opacity-0 translate-y-6 md:translate-y-0 md:-translate-x-8",
  right: "opacity-0 translate-y-6 md:translate-y-0 md:translate-x-8",
};

const SHOWN =
  "opacity-100 translate-x-0 translate-y-0 transition-[opacity,transform] duration-[700ms] ease-[cubic-bezier(0.22,1,0.36,1)]";

/**
 * Memunculkan elemen dengan animasi halus saat di-scroll ke area layar.
 *
 * - Tanpa JavaScript / saat server render: konten langsung terlihat (aman untuk SEO).
 * - Elemen yang sudah terlihat saat halaman dibuka tidak dianimasikan (tidak berkedip).
 * - Hanya berjalan sekali per elemen.
 * - Dimatikan otomatis jika pengunjung memilih "reduce motion" di perangkatnya.
 *
 * Props: as (tag HTML), direction ("up" | "left" | "right"), delay (ms), className.
 */
export default function Reveal({
  as: Tag = "div",
  direction = "up",
  delay = 0,
  className = "",
  children,
  ...rest
}) {
  const ref = useRef(null);
  // idle (terlihat apa adanya) -> hidden -> shown -> done
  const [phase, setPhase] = useState("idle");

  useIsoLayoutEffect(() => {
    const el = ref.current;
    if (!el) return undefined;

    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (reduceMotion || !("IntersectionObserver" in window)) return undefined;

    // Sudah terlihat (atau sudah terlewat) saat halaman dibuka: biarkan apa adanya.
    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight * 0.92) return undefined;

    setPhase("hidden");
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setPhase("shown");
          observer.disconnect();
        }
      },
      { threshold: 0.12, rootMargin: "0px 0px -6% 0px" }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  let phaseClass = "";
  if (phase === "hidden") phaseClass = HIDDEN[direction] || HIDDEN.up;
  if (phase === "shown") phaseClass = SHOWN;

  return (
    <Tag
      ref={ref}
      className={`${className} ${phaseClass}`.trim()}
      style={
        phase === "shown" && delay
          ? { transitionDelay: `${delay}ms` }
          : undefined
      }
      onTransitionEnd={(e) => {
        // Setelah animasi selesai, lepas semua class animasi (termasuk transform).
        if (e.target === e.currentTarget && phase === "shown") setPhase("done");
      }}
      {...rest}
    >
      {children}
    </Tag>
  );
}
