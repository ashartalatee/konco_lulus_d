import WhatsAppIcon from "./WhatsAppIcon";
import Reveal from "./Reveal";
import { flowSteps } from "@/data/content";

export default function Flow() {
  return (
    <section id="tentang" className="bg-brand py-14 text-white sm:py-16 md:py-[70px]">
      <div className="mx-auto max-w-[1200px] px-5 sm:px-6 md:px-8">
        <Reveal>
          <h2 className="text-center font-display text-[24px] font-extrabold text-white sm:text-[28px] md:text-[30px]">
            Alur Pendampingan
          </h2>
          <p className="mt-2.5 text-center text-[16px] text-white/90">
            Enam langkah sederhana menuju skripsi yang selesai tepat waktu.
          </p>
        </Reveal>

        <div className="relative mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 md:mt-[50px] md:grid-cols-3 lg:grid-cols-6 lg:gap-y-0">
          <Reveal
            direction="draw"
            delay={250}
            className="absolute left-[8%] right-[8%] top-[29px] hidden h-px lg:block"
            style={{
              backgroundImage:
                "linear-gradient(to right, rgba(255,255,255,.35) 0 6px, transparent 6px 14px)",
              backgroundSize: "14px 1px",
              backgroundRepeat: "repeat-x",
            }}
            aria-hidden="true"
          />
          {flowSteps.map(({ icon: Icon, title, desc }, i) => (
            <Reveal
              key={title}
              direction="zoom"
              delay={(i % 6) * 120}
              className="relative flex items-start gap-4 px-1 text-left sm:block sm:px-2.5 sm:text-center"
            >
              <div className="flex flex-shrink-0 items-center gap-2.5 sm:block">
                <div className="relative z-10 flex h-[30px] w-[30px] items-center justify-center rounded-full border border-white/30 bg-white/10 text-[14px] font-bold sm:mx-auto sm:mb-3">
                  {i + 1}
                </div>
                <div className="relative z-10 flex h-[54px] w-[54px] items-center justify-center rounded-full bg-white text-navy-800 sm:mx-auto sm:mb-4 sm:h-[58px] sm:w-[58px]">
                  {Icon === "whatsapp" ? (
                    <WhatsAppIcon className="h-[22px] w-[22px]" />
                  ) : (
                    <Icon className="h-[22px] w-[22px]" />
                  )}
                </div>
              </div>
              <div className="min-w-0">
                <h3 className="font-display text-[15px] font-bold text-white">
                  {title}
                </h3>
                <p className="mt-1.5 text-[14px] leading-relaxed text-white/90">
                  {desc}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
