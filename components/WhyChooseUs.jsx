import Reveal from "./Reveal";
import { whyUs } from "@/data/content";

export default function WhyChooseUs() {
  return (
    <section className="border-y border-line bg-blue-50 py-10 sm:py-12 md:py-[52px]">
      <div className="mx-auto max-w-[1200px] px-5 sm:px-6 md:px-8">
        <Reveal>
          <h2 className="text-center font-display text-[20px] font-extrabold text-navy-900 sm:text-[24px]">
            Mengapa Memilih Kami?
          </h2>
        </Reveal>
        <div className="mt-6 grid grid-cols-2 gap-x-4 gap-y-6 sm:grid-cols-3 md:mt-9 md:grid-cols-5 md:gap-6">
          {whyUs.map(({ icon: Icon, title, desc }, i) => (
            <Reveal
              key={title}
              direction="zoom"
              delay={(i % 5) * 110}
              className={`flex flex-col gap-3 ${
                i === whyUs.length - 1 ? "col-span-2 sm:col-span-1" : ""
              }`}
            >
              <span className="flex h-[46px] w-[46px] items-center justify-center rounded-xl bg-brand text-white">
                <Icon className="h-[18px] w-[18px]" />
              </span>
              <h3 className="font-display text-[15px] font-bold text-navy-900">
                {title}
              </h3>
              <p className="text-[14px] leading-relaxed text-ink-soft">{desc}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
