"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import WhatsAppIcon from "./WhatsAppIcon";
import { site, navLinks, waLink } from "@/data/site";

export default function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-line bg-white/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-[1200px] items-center justify-between gap-2 px-3 py-2.5 sm:gap-0 sm:px-6 sm:py-3 md:px-8">
        <Link
          href="/"
          className="flex min-w-0 items-center gap-2 sm:gap-3"
          aria-label={site.name}
        >
          <span className="relative h-9 w-9 flex-shrink-0 overflow-hidden rounded-[10px] ring-1 ring-black/5 sm:h-11 sm:w-11 sm:rounded-[11px]">
            <Image
              src="/assets/logo-square.png"
              alt={`Logo ${site.name}`}
              fill
              sizes="44px"
              className="object-cover"
              priority
            />
          </span>
          <span className="min-w-0 leading-tight">
            <span className="block truncate font-display text-[13.5px] font-extrabold text-navy-900 sm:text-lg">
              {site.name.toUpperCase()}
            </span>
            <span className="hidden text-[11.5px] text-ink-soft sm:block">
              {site.tagline}
            </span>
          </span>
        </Link>

        <nav className="hidden md:block" aria-label="Navigasi utama">
          <ul className="flex gap-8">
            {navLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="text-[14.5px] font-semibold text-ink transition-colors hover:text-blue-600"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex flex-shrink-0 items-center gap-2 sm:gap-2.5">
          <a
            href={waLink("Halo Konco Lulus ID, saya ingin konsultasi.")}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 whitespace-nowrap rounded-[10px] bg-navy-800 px-3 py-2.5 text-[13px] font-bold text-white transition-colors hover:bg-navy-900 sm:px-5 sm:text-[14px]"
          >
            <WhatsAppIcon className="h-4 w-4" />
            <span className="hidden sm:inline">Konsultasi Sekarang</span>
          </a>
          <button
            type="button"
            className="flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-lg border border-line bg-white text-navy-900 transition-all duration-150 active:scale-90 active:bg-blue-50 sm:h-10 sm:w-10 md:hidden"
            aria-label={open ? "Tutup menu" : "Buka menu"}
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
          >
            <span className="relative flex h-5 w-5 items-center justify-center">
              <Menu
                className={`absolute h-5 w-5 transition-all duration-200 ${
                  open ? "rotate-90 scale-0 opacity-0" : "rotate-0 scale-100 opacity-100"
                }`}
              />
              <X
                className={`absolute h-5 w-5 transition-all duration-200 ${
                  open ? "rotate-0 scale-100 opacity-100" : "-rotate-90 scale-0 opacity-0"
                }`}
              />
            </span>
          </button>
        </div>
      </div>

      <nav
        className={`grid overflow-hidden border-line bg-white transition-all duration-300 ease-in-out md:hidden ${
          open ? "grid-rows-[1fr] border-t opacity-100" : "grid-rows-[0fr] border-t-0 opacity-0"
        }`}
        aria-label="Navigasi mobile"
      >
        <div className="min-h-0">
          <div className="flex flex-col px-4 pb-2 pt-1">
            {navLinks.map((link, i) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className={`py-3 text-[15px] font-semibold text-ink transition-colors active:text-blue-600 ${
                  i !== navLinks.length - 1 ? "border-b border-line" : ""
                }`}
              >
                {link.label}
              </Link>
            ))}
          </div>
        </div>
      </nav>
    </header>
  );
}


