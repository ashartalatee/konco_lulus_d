import { Phone, Instagram, Mail, MapPin, Youtube, Video } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import WhatsAppIcon from "./WhatsAppIcon";
import { site, navLinks, waLink } from "@/data/site";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer id="kontak" className="bg-navy-900 pb-6 pt-12 text-white/75 sm:pt-14">
      <div className="mx-auto max-w-[1200px] px-5 sm:px-6 md:px-8">
        <div className="grid grid-cols-1 gap-9 border-b border-white/10 pb-8 sm:grid-cols-2 md:grid-cols-[1.2fr_1fr_1fr] md:gap-10 md:pb-8">
          <div>
            <div className="flex items-center gap-3">
              <span className="relative h-11 w-11 flex-shrink-0 overflow-hidden rounded-[11px] ring-1 ring-white/10">
                <Image
                  src="/assets/logo-square.png"
                  alt={`Logo ${site.name}`}
                  fill
                  sizes="44px"
                  className="object-cover"
                />
              </span>
              <div>
                <div className="font-display text-[16px] font-extrabold text-white">
                  {site.name.toUpperCase()}
                </div>
                <div className="text-[11.5px] text-white/55">{site.tagline}</div>
              </div>
            </div>
            <p className="mt-3.5 max-w-[280px] text-[13px] leading-relaxed">
              Partner akademik untuk membantu Anda meneliti, menulis, dan siap
              menghadapi sidang.
            </p>
            <div className="mt-4 flex gap-2.5">
              <a
                href={waLink("Halo Konco Lulus ID, saya ingin konsultasi.")}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp"
                className="flex h-[34px] w-[34px] items-center justify-center rounded-lg bg-white/10 transition-colors hover:bg-white/20"
              >
                <WhatsAppIcon className="h-4 w-4" />
              </a>
              <a
                href={site.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="flex h-[34px] w-[34px] items-center justify-center rounded-lg bg-white/10 transition-colors hover:bg-white/20"
              >
                <Instagram className="h-4 w-4" />
              </a>
              <a
                href="#"
                aria-label="YouTube"
                className="flex h-[34px] w-[34px] items-center justify-center rounded-lg bg-white/10 transition-colors hover:bg-white/20"
              >
                <Youtube className="h-4 w-4" />
              </a>
              <a
                href="#"
                aria-label="TikTok"
                className="flex h-[34px] w-[34px] items-center justify-center rounded-lg bg-white/10 transition-colors hover:bg-white/20"
              >
                <Video className="h-4 w-4" />
              </a>
            </div>
          </div>

          <div>
            <h4 className="mb-3.5 font-display text-[15px] font-bold text-white">
              Hubungi Kami
            </h4>
            <ul className="space-y-2.5">
              <li className="flex items-start gap-2.5 text-[13.5px]">
                <Phone className="mt-0.5 h-4 w-4 flex-shrink-0 text-gold" />
                {site.phoneDisplay}
              </li>
              <li className="flex items-start gap-2.5 text-[13.5px]">
                <Instagram className="mt-0.5 h-4 w-4 flex-shrink-0 text-gold" />
                {site.instagram}
              </li>
              <li className="flex items-start gap-2.5 text-[13.5px] break-all">
                <Mail className="mt-0.5 h-4 w-4 flex-shrink-0 text-gold" />
                {site.email}
              </li>
              <li className="flex items-start gap-2.5 text-[13.5px]">
                <MapPin className="mt-0.5 h-4 w-4 flex-shrink-0 text-gold" />
                {site.locationLabel}
              </li>
            </ul>
          </div>

          <div>
            <h4 className="mb-3.5 font-display text-[15px] font-bold text-white">
              Navigasi
            </h4>
            <ul className="space-y-2.5">
              {navLinks
                .filter((l) => ["/#layanan", "/artikel", "/#testimoni", "/#kontak"].includes(l.href))
                .map((l) => (
                  <li key={l.href}>
                    <Link href={l.href} className="text-[13.5px] hover:text-white">
                      {l.label}
                    </Link>
                  </li>
                ))}
            </ul>
          </div>
        </div>

        <div className="flex flex-col items-start gap-2.5 pt-5 text-[12.5px] sm:flex-row sm:items-center sm:justify-between">
          <span>
            © {year} {site.name}. All Rights Reserved.
          </span>
          <span className="flex gap-4">
            <Link href="/kebijakan-privasi" className="hover:text-white">
              Kebijakan Privasi
            </Link>
            <Link href="/syarat-dan-ketentuan" className="hover:text-white">
              Syarat &amp; Ketentuan
            </Link>
          </span>
        </div>
      </div>
    </footer>
  );
}
