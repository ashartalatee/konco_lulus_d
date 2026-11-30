"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";

// useLayoutEffect hanya di browser; di server dipakai useEffect (tidak berjalan)
// supaya tidak muncul peringatan saat render di server.
const useIsoLayoutEffect =
  typeof window !== "undefined" ? useLayoutEffect : useEffect;

// Keadaan awal sebelum elemen terlihat.
// Di HP geserannya dibatasi 20px (selebar jarak tepi halaman) supaya tidak pernah
// menimbulkan scroll horizontal; di layar lebar geserannya lebih jauh dan terasa.
const HIDDEN = {
  up: "opacity-0 translate-y-8 md:translate-y-14",
  left: "opacity-0 -translate-x-5 md:-translate-x-16",
  right: "opacity-0 translate-x-5 md:translate-x-16",
  zoom: "opacity-0 scale-95 translate-y-4 md:translate-y-8",
  draw: "opacity-0 scale-x-0 origin-left",
};

const SHOWN =
  "opacity-100 translate-x-0 translate-y-0 scale-100 transition-[opacity,transform] duration-[900ms] ease-[cubic-bezier(0.16,1,0.3,1)]";

/**
 * Memunculkan elemen dengan animasi halus saat di-scroll ke area layar.
 *
 * - Tanpa JavaScript / saat server render: konten langsung terlihat (aman untuk SEO).
 * - Elemen yang sudah terlihat saat halaman dibuka tidak dianimasikan (tidak berkedip).
 * - Hanya berjalan sekali per elemen.
 * - Dimatikan otomatis jika pengunjung memilih "reduce motion" di perangkatnya.
 *
 * Props: as (tag HTML), direction ("up" | "left" | "right" | "zoom" | "draw"),
 * delay (ms), className, style.
 */
export default function Reveal({
  as: Tag = "div",
  direction = "up",
  delay = 0,
  className = "",
  style: styleProp,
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
    if (rect.top < window.innerHeight * 0.9) return undefined;

    setPhase("hidden");
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setPhase("shown");
          observer.disconnect();
        }
      },
      // Mulai begitu bagian atas elemen masuk 10% dari dasar layar.
      { threshold: 0, rootMargin: "0px 0px -10% 0px" }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  let phaseClass = "";
  if (phase === "hidden") phaseClass = HIDDEN[direction] || HIDDEN.up;
  if (phase === "shown") phaseClass = SHOWN;

  const style =
    phase === "shown" && delay
      ? { ...styleProp, transitionDelay: `${delay}ms` }
      : styleProp;

  return (
    <Tag
      ref={ref}
      className={`${className} ${phaseClass}`.trim()}
      style={style}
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
