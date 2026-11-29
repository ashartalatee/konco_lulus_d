import { Phone, Instagram, Mail, MapPin, Youtube, Facebook } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import WhatsAppIcon from "./WhatsAppIcon";
import BrandWordmark from "./BrandWordmark";
import Reveal from "./Reveal";
import { site, navLinks, waLink } from "@/data/site";

function TikTokIcon({ className }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden="true">
      <path d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.15 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07z" />
    </svg>
  );
}

const socials = [
  {
    label: "WhatsApp",
    href: waLink(`Halo ${site.name}, saya ingin konsultasi.`),
    icon: WhatsAppIcon,
  },
  { label: "Instagram", href: site.instagramUrl, icon: Instagram },
  { label: "YouTube", href: site.youtubeUrl, icon: Youtube },
  { label: "TikTok", href: site.tiktokUrl, icon: TikTokIcon },
  { label: "Facebook", href: site.facebookUrl, icon: Facebook },
];

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer
      id="kontak"
      className="bg-gradient-to-br from-[#0237B9] to-[#0273CF] pb-6 pt-12 text-white/90 sm:pt-14"
    >
      <Reveal className="mx-auto max-w-[1200px] px-5 sm:px-6 md:px-8">
        <div className="grid grid-cols-1 gap-9 border-b border-white/20 pb-8 sm:grid-cols-2 md:grid-cols-[1.15fr_1.1fr_0.75fr] md:gap-8 md:pb-8">
          <div>
            <div className="flex items-center gap-3">
              <span className="relative h-11 w-11 flex-shrink-0 overflow-hidden rounded-[11px] ring-1 ring-white/20">
                <Image
                  src="/assets/logo-kl.jpg"
                  alt={`Logo ${site.name}`}
                  fill
                  sizes="44px"
                  className="object-cover"
                />
              </span>
              <BrandWordmark variant="dark" />
            </div>
            <p className="mt-3.5 max-w-[320px] text-[14px] leading-relaxed">
              {site.slogan}
            </p>
            <div className="mt-4 flex flex-wrap gap-2.5">
              {socials.map(({ label, href, icon: Icon }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="flex h-11 w-11 items-center justify-center rounded-lg bg-white/15 transition-colors hover:bg-white/25"
                >
                  <Icon className="h-[18px] w-[18px]" />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="mb-3.5 font-display text-[15px] font-bold text-white">
              Hubungi Kami
            </h4>
            <ul className="space-y-2.5">
              <li className="flex items-start gap-2.5 text-[14px]">
                <Phone className="mt-0.5 h-4 w-4 flex-shrink-0 text-[#5DFCFF]" />
                {site.phoneDisplay}
              </li>
              <li className="flex items-start gap-2.5 text-[14px]">
                <Instagram className="mt-0.5 h-4 w-4 flex-shrink-0 text-[#5DFCFF]" />
                {site.instagram}
              </li>
              <li className="flex items-start gap-2.5 text-[14px] break-all">
                <Mail className="mt-0.5 h-4 w-4 flex-shrink-0 text-[#5DFCFF]" />
                {site.email}
              </li>
              <li className="flex items-start gap-2.5 text-[14px]">
                <MapPin className="mt-0.5 h-4 w-4 flex-shrink-0 text-[#5DFCFF]" />
                {site.locationLabel}
              </li>
            </ul>
          </div>

          <div>
            <h4 className="mb-1.5 font-display text-[15px] font-bold text-white">
              Navigasi
            </h4>
            <ul>
              {navLinks
                .filter((l) =>
                  ["/#layanan", "/artikel", "/#testimoni", "/#kontak"].includes(l.href)
                )
                .map((l) => (
                  <li key={l.href}>
                    <Link
                      href={l.href}
                      className="inline-flex min-h-[44px] items-center text-[14px] hover:text-white"
                    >
                      {l.label}
                    </Link>
                  </li>
                ))}
            </ul>
          </div>
        </div>

        <div className="flex flex-col items-start gap-1 pt-4 text-[14px] sm:flex-row sm:items-center sm:justify-between">
          <span>
            © {year} {site.name}. All Rights Reserved.
          </span>
          <span className="flex flex-wrap gap-x-5">
            <Link
              href="/kebijakan-privasi"
              className="inline-flex min-h-[44px] items-center hover:text-white"
            >
              Kebijakan Privasi
            </Link>
            <Link
              href="/syarat-dan-ketentuan"
              className="inline-flex min-h-[44px] items-center hover:text-white"
            >
              Syarat &amp; Ketentuan
            </Link>
          </span>
        </div>
      </Reveal>
    </footer>
  );
}
