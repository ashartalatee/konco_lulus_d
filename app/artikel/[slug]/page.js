import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { PortableText } from "@portabletext/react";
import { ArrowLeft } from "lucide-react";
import Header from "@/components/Header";
import FooterCta from "@/components/FooterCta";
import Footer from "@/components/Footer";
import WhatsAppIcon from "@/components/WhatsAppIcon";
import { getArticleBySlug, getAllArticles } from "@/lib/sanity/articles";
import { urlFor } from "@/lib/sanity/image";
import { articles as fallbackArticles } from "@/data/content";
import { site, waLink } from "@/data/site";

// Halaman ini di-generate ulang otomatis setiap 60 detik, supaya artikel
// baru yang ditulis lewat /studio muncul tanpa perlu deploy ulang.
export const revalidate = 60;
export const dynamicParams = true;

export function generateStaticParams() {
  // Dipakai saat build supaya artikel bawaan sudah siap sejak awal.
  // Artikel baru dari Sanity tetap bisa dibuka berkat dynamicParams di atas.
  return fallbackArticles.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({ params }) {
  const article = await getArticleBySlug(params.slug);
  if (!article) return {};
  return {
    title: article.title,
    description: article.excerpt || site.description,
  };
}

export default async function ArtikelDetailPage({ params }) {
  const article = await getArticleBySlug(params.slug);
  if (!article) return notFound();

  const allArticles = await getAllArticles();
  const others = allArticles.filter((a) => a.slug !== article.slug).slice(0, 3);
  const coverSrc = article.mainImage
    ? urlFor(article.mainImage)?.width(760).height(380).url()
    : null;

  return (
    <>
      <Header />
      <main className="mx-auto max-w-[760px] px-5 py-12 sm:px-6 sm:py-14 md:px-8">
        <Link
          href="/artikel"
          className="inline-flex min-h-[44px] items-center gap-1.5 text-[14px] font-semibold text-blue-600"
        >
          <ArrowLeft className="h-4 w-4" />
          Kembali ke semua artikel
        </Link>

        <p className="mt-6 text-[14px] text-ink-soft">{article.date}</p>
        <h1 className="mt-2 font-display text-[26px] font-extrabold leading-tight tracking-tight text-navy-900 sm:text-[32px]">
          {article.title}
        </h1>

        {coverSrc && (
          <div className="relative mt-6 aspect-[2/1] w-full overflow-hidden rounded-xl">
            <Image
              src={coverSrc}
              alt={article.title}
              fill
              sizes="(max-width: 768px) calc(100vw - 40px), 760px"
              className="object-cover"
              priority
            />
          </div>
        )}

        <div className="mt-7 space-y-4 text-[16px] leading-relaxed text-ink">
          {article.fromCms ? (
            <PortableText value={article.body} />
          ) : (
            article.body?.map((paragraph, i) => <p key={i}>{paragraph}</p>)
          )}
        </div>

        <div className="mt-10 flex flex-col items-start gap-3 rounded-xl border border-line bg-blue-50 p-5 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-[16px] text-ink">
            Butuh pendampingan langsung untuk bagian ini?
          </p>
          <a
            href={waLink(`Halo ${site.name}, saya baru baca artikel "${article.title}" dan ingin konsultasi.`)}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[44px] items-center gap-2 whitespace-nowrap rounded-[10px] bg-navy-800 px-5 py-2.5 text-[14px] font-bold text-white hover:bg-navy-900"
          >
            <WhatsAppIcon className="h-4 w-4" />
            Konsultasi Sekarang
          </a>
        </div>

        {others.length > 0 && (
          <div className="mt-12">
            <h2 className="font-display text-[16px] font-bold text-navy-900">
              Artikel lainnya
            </h2>
            <ul className="mt-2 space-y-1">
              {others.map((a) => (
                <li key={a.slug}>
                  <Link
                    href={`/artikel/${a.slug}`}
                    className="inline-flex min-h-[44px] items-center text-[14px] font-semibold text-blue-600 hover:underline"
                  >
                    {a.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        )}
      </main>
      <FooterCta />
      <Footer />
    </>
  );
}
