"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import WhatsAppIcon from "./WhatsAppIcon";
import BrandWordmark from "./BrandWordmark";
import { site, navLinks, waLink } from "@/data/site";

export default function Header() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open]);

  return (
    <header className="sticky top-0 z-50 border-b border-line bg-white/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-[1200px] items-center justify-between gap-2 px-3 py-2 sm:gap-4 sm:px-6 sm:py-2.5 md:px-8">
        <Link
          href="/"
          className="flex min-h-[44px] min-w-0 items-center gap-2 sm:gap-3"
          aria-label={site.name}
        >
          <span className="relative h-10 w-10 flex-shrink-0 overflow-hidden rounded-[10px] ring-1 ring-black/5 sm:h-11 sm:w-11 sm:rounded-[11px]">
            <Image
              src="/assets/logo-kl.jpg"
              alt={`Logo ${site.name}`}
              fill
              sizes="44px"
              className="object-cover"
              priority
            />
          </span>
          <BrandWordmark variant="light" />
        </Link>

        <nav className="hidden lg:block" aria-label="Navigasi utama">
          <ul className="flex gap-6 xl:gap-8">
            {navLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="inline-flex min-h-[44px] items-center text-[14.5px] font-semibold text-ink transition-colors hover:text-blue-600"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex flex-shrink-0 items-center gap-2 sm:gap-2.5">
          <a
            href={waLink(`Halo ${site.name}, saya ingin konsultasi.`)}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Konsultasi Sekarang via WhatsApp"
            className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center gap-1.5 whitespace-nowrap rounded-[10px] bg-brand px-3 text-[14px] font-bold text-white transition-[filter] hover:brightness-110 sm:gap-2 sm:px-5"
          >
            <WhatsAppIcon className="h-4 w-4 flex-shrink-0" />
            <span className="sm:hidden">Chat</span>
            <span className="hidden sm:inline">Konsultasi Sekarang</span>
          </a>
          <button
            type="button"
            className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-lg border border-line bg-white text-navy-900 transition-all duration-150 active:scale-90 active:bg-blue-50 lg:hidden"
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
        aria-hidden={!open}
        className={`grid overflow-hidden border-line bg-white transition-all duration-300 ease-in-out lg:hidden ${
          open
            ? "visible pointer-events-auto grid-rows-[1fr] border-t opacity-100"
            : "invisible pointer-events-none grid-rows-[0fr] border-t-0 opacity-0"
        }`}
        aria-label="Navigasi mobile"
      >
        <div className="min-h-0">
          <div className="flex flex-col px-4 pb-2 pt-1">
            {navLinks.map((link, i) => (
              <Link
                key={link.href}
                href={link.href}
                tabIndex={open ? undefined : -1}
                onClick={() => setOpen(false)}
                className={`flex min-h-[44px] items-center py-3 text-[15px] font-semibold text-ink transition-colors active:text-blue-600 ${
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


