import WhatsAppIcon from "./WhatsAppIcon";
import Reveal from "./Reveal";
import { site, waLink } from "@/data/site";

export default function FooterCta() {
  return (
    <div className="bg-gradient-to-r from-[#0273CF] to-[#0237B9] py-8">
      <Reveal className="mx-auto flex max-w-[1200px] flex-col items-start justify-between gap-4 px-5 sm:px-6 md:flex-row md:items-center md:gap-6 md:px-8">
        <div>
          <h3 className="font-display text-[19px] font-extrabold text-white sm:text-[20px]">
            Masih bingung memulai skripsi, tesis atau jurnal?
          </h3>
          <p className="mt-1.5 text-[16px] text-white/90">
            Konsultasikan penelitian Anda bersama {site.name}.
          </p>
        </div>
        <a
          href={waLink(`Halo ${site.name}, saya masih bingung memulai skripsi, tesis atau jurnal.`)}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-[10px] bg-white px-6 py-3.5 text-[15px] font-bold text-navy-800 transition-colors hover:bg-blue-100 md:w-auto"
        >
          <WhatsAppIcon className="h-4 w-4" />
          Konsultasi via WhatsApp
        </a>
      </Reveal>
    </div>
  );
}
