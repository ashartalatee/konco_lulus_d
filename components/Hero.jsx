import Image from "next/image";
import WhatsAppIcon from "./WhatsAppIcon";
import { site, waLink } from "@/data/site";
import { heroStats, consultant } from "@/data/content";

export default function Hero() {
  return (
    <section
      id="home"
      className="relative overflow-hidden pb-14 pt-10 sm:pb-16 sm:pt-14 md:pb-20 md:pt-16"
    >
      <div
        className="pointer-events-none absolute right-0 top-0 -z-10 h-[500px] w-[700px] max-w-full"
        style={{
          background:
            "radial-gradient(700px 400px at 88% 12%, #f4f9ff, transparent 60%)",
        }}
        aria-hidden="true"
      />
      <div className="mx-auto grid max-w-[1200px] grid-cols-1 items-center gap-8 px-5 sm:px-6 md:grid-cols-[1.05fr_.95fr] md:gap-12 md:px-8">
        <div>
          <h1 className="font-display text-[29px] font-extrabold leading-[1.18] tracking-tight text-navy-900 sm:text-[38px] md:text-[47px] md:leading-[1.12] enter-up">
            Pendampingan Penelitian &amp; Skripsi Secara Profesional
          </h1>
          <p className="mt-5 max-w-[500px] text-[16px] leading-relaxed text-ink-soft sm:text-[16.5px] enter-up enter-d1">
            {site.slogan}
          </p>

          <div className="mt-7 flex flex-col gap-3.5 sm:flex-row enter-up enter-d2">
            <a
              href={waLink(`Halo ${site.name}, saya ingin konsultasi.`)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-[10px] bg-navy-800 px-6 py-3.5 text-[15px] font-bold text-white transition-transform hover:-translate-y-0.5 hover:bg-navy-900"
            >
              <WhatsAppIcon className="h-4 w-4" />
              Konsultasi Sekarang
            </a>
            <a
              href="#layanan"
              className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-[10px] border-2 border-navy-800 px-6 py-3.5 text-[15px] font-bold text-navy-800 transition-colors hover:bg-blue-50"
            >
              Lihat Layanan
            </a>
          </div>

          <div className="mt-9 flex flex-col gap-4 sm:mt-11 sm:flex-row sm:gap-9 enter-up enter-d3">
            {heroStats.map(({ icon: Icon, num, label }) => (
              <div key={label} className="flex items-center gap-3">
                <span className="flex h-[42px] w-[42px] flex-shrink-0 items-center justify-center rounded-[10px] bg-blue-100 text-blue-600">
                  <Icon className="h-[18px] w-[18px]" />
                </span>
                <div>
                  <div className="font-display text-[18px] font-extrabold text-navy-900 sm:text-[19px]">
                    {num}
                  </div>
                  <div className="text-[14px] leading-tight text-ink-soft">
                    {label}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="relative mx-auto w-full max-w-[340px] px-2 pb-8 enter-right enter-d2">
          <div
            className="absolute right-0 top-0 -z-10 aspect-square w-[88%] max-w-[340px] rounded-full bg-gradient-to-br from-blue-100 to-[#dbe9fa]"
            aria-hidden="true"
          />
          <div className="relative aspect-[340/410] w-full overflow-hidden rounded-[26px] bg-gradient-to-br from-navy-700 to-navy-900 shadow-card">
            <Image
              src="/assets/foto-kholilurrohman.jpg"
              alt={`${consultant.name} — ${consultant.role}`}
              fill
              sizes="(max-width: 768px) 90vw, 340px"
              className="object-cover object-[center_18%]"
              priority
            />
          </div>
          <div className="absolute bottom-5 right-0 z-10 flex w-[min(260px,82%)] items-center gap-3 rounded-[14px] bg-white p-3.5 shadow-card">
            <span className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-full bg-blue-100 text-blue-600">
              <svg viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor">
                <path d="M12 12a5 5 0 1 0 0-10 5 5 0 0 0 0 10zm0 2c-4.4 0-8 2.24-8 5v1a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1v-1c0-2.76-3.6-5-8-5z" />
              </svg>
            </span>
            <div>
              <div className="text-[14px] font-bold text-navy-900">
                {consultant.name}
              </div>
              <div className="mt-0.5 text-[14px] leading-snug text-ink-soft">
                {consultant.role}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
