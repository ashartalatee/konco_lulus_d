import Reveal from "./Reveal";
import { services } from "@/data/content";

export default function Services() {
  return (
    <section id="layanan" className="py-14 sm:py-16 md:py-20">
      <div className="mx-auto max-w-[1200px] px-5 sm:px-6 md:px-8">
        <Reveal>
          <p className="flex items-center justify-center gap-2 text-[14px] font-bold uppercase tracking-[.08em] text-blue-600">
            <span className="inline-block h-[3px] w-[22px] rounded bg-gold" />
            Layanan
          </p>
          <h2 className="mt-2 text-center font-display text-[26px] font-extrabold tracking-tight text-navy-900 sm:text-[30px] md:text-[34px]">
            Layanan Kami
          </h2>
        </Reveal>

        <div id="harga" className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 md:mt-11 md:grid-cols-3 md:gap-6">
          {services.map(({ icon: Icon, title, desc, priceLabel, price }, i) => (
            <Reveal
              key={title}
              direction={["left", "up", "right"][i % 3]}
              delay={(i % 3) * 110}
              className="h-full"
            >
              <div className="group h-full rounded-[18px] border border-line px-6 py-7 text-center transition-all hover:-translate-y-1 hover:border-transparent hover:shadow-card sm:px-7 sm:py-[30px]">
                <span className="mx-auto mb-4 flex h-[58px] w-[58px] items-center justify-center rounded-full bg-blue-100 text-blue-600 transition-transform duration-300 group-hover:scale-110">
                  <Icon className="h-6 w-6" />
                </span>
                <h3 className="font-display text-[16.5px] font-bold text-navy-900 sm:text-[17px]">
                  {title}
                </h3>
                <p className="mt-2 text-[14px] leading-relaxed text-ink-soft">{desc}</p>
                <div className="mt-4 text-[14px] text-ink-soft">
                  {priceLabel}
                  <strong className="mt-0.5 block font-display text-[19px] text-navy-900">
                    {price}
                  </strong>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
