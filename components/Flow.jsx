import WhatsAppIcon from "./WhatsAppIcon";
import { flowSteps } from "@/data/content";

export default function Flow() {
  return (
    <section id="tentang" className="bg-navy-900 py-14 text-white sm:py-16 md:py-[70px]">
      <div className="mx-auto max-w-[1200px] px-5 sm:px-6 md:px-8">
        <h2 className="text-center font-display text-[24px] font-extrabold text-white sm:text-[28px] md:text-[30px]">
          Alur Pendampingan
        </h2>
        <p className="mt-2.5 text-center text-white/65">
          Enam langkah sederhana menuju skripsi yang selesai tepat waktu.
        </p>

        <div className="relative mt-10 grid grid-cols-2 gap-x-4 gap-y-9 sm:grid-cols-3 md:mt-[50px] md:grid-cols-6 md:gap-y-0">
          <div
            className="absolute left-[8%] right-[8%] top-[29px] hidden h-px md:block"
            style={{
              backgroundImage:
                "linear-gradient(to right, rgba(255,255,255,.35) 0 6px, transparent 6px 14px)",
              backgroundSize: "14px 1px",
              backgroundRepeat: "repeat-x",
            }}
            aria-hidden="true"
          />
          {flowSteps.map(({ icon: Icon, title, desc }, i) => (
            <div key={title} className="relative px-1 text-center sm:px-2.5">
              <div className="relative z-10 mx-auto mb-3 flex h-[30px] w-[30px] items-center justify-center rounded-full border border-white/30 bg-white/10 text-[12px] font-bold">
                {i + 1}
              </div>
              <div className="relative z-10 mx-auto mb-4 flex h-[58px] w-[58px] items-center justify-center rounded-full bg-white text-navy-800">
                {Icon === "whatsapp" ? (
                  <WhatsAppIcon className="h-[22px] w-[22px]" />
                ) : (
                  <Icon className="h-[22px] w-[22px]" />
                )}
              </div>
              <h3 className="font-display text-[14.5px] font-bold text-white">
                {title}
              </h3>
              <p className="mt-1.5 text-[12px] leading-relaxed text-white/60">
                {desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
