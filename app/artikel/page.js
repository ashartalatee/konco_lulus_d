import Link from "next/link";
import Image from "next/image";
import { BookOpen, Activity, PenLine, Laptop, ArrowRight } from "lucide-react";
import Header from "@/components/Header";
import FooterCta from "@/components/FooterCta";
import Footer from "@/components/Footer";
import Reveal from "@/components/Reveal";
import { getAllArticles } from "@/lib/sanity/articles";
import { urlFor } from "@/lib/sanity/image";
import { site } from "@/data/site";

export const revalidate = 60;

export const metadata = {
  title: "Artikel",
  description: `Kumpulan artikel seputar penelitian dan skripsi dari ${site.name}.`,
};

const thumbIcons = [PenLine, Activity, Laptop, BookOpen];

export default async function ArtikelListPage() {
  const articles = await getAllArticles();

  return (
    <>
      <Header />
      <main className="mx-auto max-w-[900px] px-5 py-14 sm:px-6 sm:py-16 md:px-8">
        <p className="flex items-center gap-2 text-[14px] font-bold uppercase tracking-[.08em] text-blue-600 enter-up">
          <span className="inline-block h-[3px] w-[22px] rounded bg-gold" />
          Artikel
        </p>
        <h1 className="mt-2 font-display text-[28px] font-extrabold tracking-tight text-navy-900 sm:text-[34px] enter-up enter-d1">
          Artikel {site.name}
        </h1>
        <p className="mt-3 max-w-[560px] text-[16px] leading-relaxed text-ink-soft enter-up enter-d2">
          Tips dan panduan seputar penelitian, penyusunan skripsi, hingga
          persiapan sidang.
        </p>

        <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2">
          {articles.map((a, i) => {
            const Icon = thumbIcons[i % thumbIcons.length];
            const imgSrc = a.mainImage ? urlFor(a.mainImage)?.width(600).height(340).url() : null;
            return (
              <Reveal key={a.slug} direction="zoom" delay={(i % 2) * 120} className="h-full">
              <Link
                href={`/artikel/${a.slug}`}
                className="group block h-full overflow-hidden rounded-xl border border-line transition-all hover:-translate-y-1 hover:shadow-card"
              >
                <div className="relative flex h-[130px] items-center justify-center overflow-hidden bg-gradient-to-br from-blue-100 to-[#dbe9fa] text-blue-600">
                  {imgSrc ? (
                    <Image
                      src={imgSrc}
                      alt={a.title}
                      fill
                      sizes="(max-width: 640px) 100vw, 450px"
                      className="object-cover"
                    />
                  ) : (
                    <Icon className="h-8 w-8" />
                  )}
                </div>
                <div className="px-5 pb-5 pt-4">
                  <h2 className="text-[16px] font-bold leading-snug text-navy-900">
                    {a.title}
                  </h2>
                  {a.excerpt && (
                    <p className="mt-2 line-clamp-2 text-[14px] leading-relaxed text-ink-soft">
                      {a.excerpt}
                    </p>
                  )}
                  <div className="mt-3 flex items-center justify-between">
                    <span className="text-[14px] text-ink-soft">{a.date}</span>
                    <span className="flex items-center gap-1 text-[14px] font-bold text-blue-600">
                      Baca
                      <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                    </span>
                  </div>
                </div>
              </Link>
              </Reveal>
            );
          })}
        </div>
        {articles.length === 0 && (
          <p className="mt-10 text-[16px] text-ink-soft">
            Artikel akan segera hadir.
          </p>
        )}
      </main>
      <FooterCta />
      <Footer />
    </>
  );
}
