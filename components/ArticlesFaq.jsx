import Link from "next/link";
import Image from "next/image";
import { BookOpen, Activity, PenLine, Laptop } from "lucide-react";
import { getAllArticles } from "@/lib/sanity/articles";
import { urlFor } from "@/lib/sanity/image";
import FaqAccordion from "./FaqAccordion";
import Reveal from "./Reveal";

const thumbIcons = [PenLine, Activity, Laptop, BookOpen];

export default async function ArticlesFaq() {
  const articles = (await getAllArticles()).slice(0, 4);
  const hasArticles = articles.length > 0;

  return (
    <section id="artikel" className="pb-14 sm:pb-16 md:pb-20">
      <div
        className={`mx-auto grid max-w-[1200px] grid-cols-1 gap-10 px-5 sm:px-6 md:gap-11 md:px-8 ${
          hasArticles ? "md:grid-cols-[1.55fr_1fr]" : "md:max-w-[760px]"
        }`}
      >
        {hasArticles && (
          <div>
            <Reveal direction="left">
              <div className="mb-5 flex flex-wrap items-center justify-between gap-x-3 md:mb-[22px]">
                <h2 className="font-display text-[20px] font-extrabold text-navy-900 sm:text-[24px]">
                  Artikel Terbaru
                </h2>
                <Link
                  href="/artikel"
                  className="inline-flex min-h-[44px] items-center whitespace-nowrap text-[14px] font-bold text-blue-600"
                >
                  Lihat Semua Artikel &rarr;
                </Link>
              </div>
            </Reveal>
            <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
              {articles.map((a, i) => {
                const Icon = thumbIcons[i % thumbIcons.length];
                const imgSrc = a.mainImage
                  ? urlFor(a.mainImage)?.width(600).height(340).url()
                  : null;
                return (
                  <Reveal
                    key={a.slug}
                    direction="zoom"
                    delay={(i % 2) * 130}
                    className="h-full"
                  >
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
                            sizes="(max-width: 640px) 100vw, 320px"
                            className="object-cover transition-transform duration-500 group-hover:scale-105"
                          />
                        ) : (
                          <Icon className="h-7 w-7" />
                        )}
                      </div>
                      <div className="px-4 pb-[18px] pt-3.5">
                        <h3 className="text-[15px] font-bold leading-snug text-navy-900 group-hover:text-blue-600">
                          {a.title}
                        </h3>
                        <div className="mt-2 text-[14px] text-ink-soft">
                          {a.date}
                        </div>
                      </div>
                    </Link>
                  </Reveal>
                );
              })}
            </div>
          </div>
        )}

        <Reveal direction={hasArticles ? "right" : "up"} delay={hasArticles ? 150 : 0}>
          <div className="mb-5 md:mb-[22px]">
            <h2 className="font-display text-[20px] font-extrabold text-navy-900 sm:text-[24px]">
              Pertanyaan yang Sering Diajukan
            </h2>
          </div>
          <FaqAccordion />
        </Reveal>
      </div>
    </section>
  );
}
