import { Star } from "lucide-react";
import { testimonials } from "@/data/content";
import { site, waLink } from "@/data/site";

export default function Testimonials() {
  return (
    <section id="testimoni" className="py-14 sm:py-16 md:py-20">
      <div className="mx-auto max-w-[1200px] px-5 sm:px-6 md:px-8">
        <p className="flex items-center gap-2 text-[14px] font-bold uppercase tracking-[.08em] text-blue-600">
          <span className="inline-block h-[3px] w-[22px] rounded bg-gold" />
          Testimoni
        </p>
        <h2 className="mt-2 font-display text-[26px] font-extrabold tracking-tight text-navy-900 sm:text-[30px]">
          Testimoni Klien
        </h2>

        <div className="mt-7 grid grid-cols-1 items-stretch gap-6 md:mt-[30px] md:grid-cols-[.9fr_2.4fr]">
          <div className="flex flex-col justify-between rounded-[18px] bg-navy-800 p-7 text-white">
            <div>
              <div
                className="font-serif text-[34px] leading-none text-gold"
                aria-hidden="true"
              >
                &ldquo;
              </div>
              <p className="mt-3.5 text-[16px] leading-relaxed text-white/85">
                Terima kasih kepada semua mahasiswa yang telah percaya dan
                berhasil menyelesaikan penelitiannya bersama {site.name}.
              </p>
            </div>
            <a
              href={waLink(`Halo, saya ingin bertanya tentang testimoni ${site.name}.`)}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex min-h-[44px] items-center justify-center self-start rounded-[10px] bg-white px-5 py-3 text-[14px] font-bold text-navy-800 transition-colors hover:bg-blue-100"
            >
              Lihat Semua Testimoni
            </a>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {testimonials.map((t) => (
              <div
                key={t.name}
                className="rounded-xl border border-line p-5"
              >
                <div className="flex items-center gap-3">
                  <span className="flex h-[42px] w-[42px] flex-shrink-0 items-center justify-center rounded-full bg-blue-100 text-[14px] font-bold text-blue-600">
                    {t.initials}
                  </span>
                  <div className="flex gap-0.5 text-gold" aria-label="Rating 5 dari 5">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star key={i} className="h-3 w-3 fill-gold" />
                    ))}
                  </div>
                </div>
                <blockquote className="mt-3.5 text-[14px] italic leading-relaxed text-ink">
                  &ldquo;{t.quote}&rdquo;
                </blockquote>
                <div className="mt-3 text-[14px] font-bold text-navy-900">
                  — {t.name}
                </div>
                <div className="text-[14px] text-ink-soft">{t.role}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
