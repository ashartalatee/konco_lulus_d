import Image from "next/image";
import Header from "@/components/Header";
import FooterCta from "@/components/FooterCta";
import Footer from "@/components/Footer";
import WhatsAppIcon from "@/components/WhatsAppIcon";
import Reveal from "@/components/Reveal";
import { whyUs, heroStats, consultant } from "@/data/content";
import { site, waLink } from "@/data/site";

export const metadata = {
  title: "Tentang Kami",
  description: `Kenalan lebih dekat dengan ${site.name} — layanan pendampingan penelitian dan skripsi.`,
};

export default function TentangPage() {
  return (
    <>
      <Header />
      <main>
        <section className="mx-auto max-w-[840px] px-5 py-12 sm:px-6 sm:py-14 md:px-8">
          <p className="flex items-center gap-2 text-[14px] font-bold uppercase tracking-[.08em] text-blue-600 enter-up">
            <span className="inline-block h-[3px] w-[22px] rounded bg-gold" />
            Tentang Kami
          </p>
          <h1 className="mt-2 font-display text-[28px] font-extrabold tracking-tight text-navy-900 sm:text-[34px] enter-up enter-d1">
            Partner Akademik untuk Perjalanan Skripsi Anda
          </h1>
          <p className="mt-4 max-w-[620px] text-[16px] leading-relaxed text-ink-soft enter-up enter-d2">
            {site.name} hadir untuk mahasiswa yang butuh arah yang jelas dalam
            mengerjakan penelitian — mulai dari menentukan judul, menyusun
            proposal, mengolah data, sampai siap menghadapi sidang. Kami
            percaya setiap mahasiswa berhak memahami penelitiannya sendiri,
            bukan sekadar menyerahkan dan menerima hasil jadi.
          </p>

          <div className="mt-8 grid grid-cols-1 divide-y divide-line rounded-xl border border-line px-4 py-1 enter-up enter-d3 sm:grid-cols-3 sm:divide-x sm:divide-y-0 sm:px-0 sm:py-5">
            {heroStats.map(({ icon: Icon, num, label }) => (
              <div
                key={label}
                className="flex items-center gap-3.5 py-3 text-left sm:block sm:px-4 sm:py-0 sm:text-center"
              >
                <span className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full bg-blue-100 text-blue-600 sm:mx-auto">
                  <Icon className="h-4 w-4" />
                </span>
                <div className="min-w-0 sm:mt-2">
                  <div className="font-display text-[16px] font-extrabold text-navy-900 sm:text-[18px]">
                    {num}
                  </div>
                  <div className="mt-0.5 text-[14px] leading-tight text-ink-soft">
                    {label}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="border-y border-line bg-blue-50 py-12 sm:py-14">
          <Reveal className="mx-auto max-w-[840px] px-5 sm:px-6 md:px-8">
            <h2 className="font-display text-[20px] font-extrabold text-navy-900 sm:text-[24px]">
              Prinsip Kami
            </h2>
            <p className="mt-2 max-w-[600px] text-[16px] leading-relaxed text-ink-soft">
              Pendampingan yang kami berikan berpegang pada satu batas yang
              jelas: kami membantu Anda memahami dan mengerjakan penelitian
              sendiri, bukan mengerjakannya untuk Anda.
            </p>
            <div className="mt-7 grid grid-cols-1 gap-6 sm:grid-cols-2">
              {whyUs.map(({ icon: Icon, title, desc }) => (
                <div key={title} className="flex gap-3.5">
                  <span className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-[10px] bg-brand text-white">
                    <Icon className="h-[18px] w-[18px]" />
                  </span>
                  <div>
                    <h3 className="font-display text-[15px] font-bold text-navy-900">
                      {title}
                    </h3>
                    <p className="mt-1 text-[14px] leading-relaxed text-ink-soft">{desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </Reveal>
        </section>

        <Reveal as="section" direction="left" className="mx-auto max-w-[840px] px-5 py-12 sm:px-6 sm:py-14 md:px-8">
          <h2 className="font-display text-[20px] font-extrabold text-navy-900 sm:text-[24px]">
            Konsultan Akademik
          </h2>
          <div className="mt-6 flex flex-col items-start gap-5 rounded-xl border border-line p-5 sm:flex-row sm:items-center sm:p-6">
            <div className="relative h-20 w-20 flex-shrink-0 overflow-hidden rounded-full">
              <Image
                src="/assets/kholilurrohman.jpg"
                alt={consultant.name}
                fill
                sizes="80px"
                className="object-cover object-[center_18%]"
              />
            </div>
            <div>
              <div className="font-display text-[16px] font-bold text-navy-900">
                {consultant.name}
              </div>
              <div className="mt-0.5 text-[14px] text-ink-soft">
                {consultant.role}
              </div>
              <p className="mt-2.5 text-[14px] leading-relaxed text-ink-soft">
                Menemani mahasiswa berdiskusi soal arah penelitian, membaca
                data, dan mempersiapkan diri menghadapi dosen pembimbing
                maupun penguji.
              </p>
            </div>
          </div>
        </Reveal>

        <Reveal as="section" direction="zoom" className="mx-auto max-w-[840px] px-5 pb-14 sm:px-6 sm:pb-16 md:px-8">
          <div className="flex flex-col items-start gap-4 rounded-xl bg-brand p-7 text-white sm:flex-row sm:items-center sm:justify-between sm:p-8">
            <div>
              <h2 className="font-display text-[18px] font-extrabold sm:text-[20px]">
                Ingin ngobrol dulu soal penelitian Anda?
              </h2>
              <p className="mt-1.5 text-[16px] text-white/90">
                Ceritakan kebutuhan Anda, kami bantu carikan langkah yang
                paling pas.
              </p>
            </div>
            <a
              href={waLink(`Halo ${site.name}, saya ingin kenal lebih dekat dengan layanan Anda.`)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 whitespace-nowrap rounded-[10px] bg-white px-5 py-3 text-[14px] font-bold text-navy-800 hover:bg-blue-100 sm:w-auto"
            >
              <WhatsAppIcon className="h-4 w-4" />
              Konsultasi Sekarang
            </a>
          </div>
        </Reveal>
      </main>
      <FooterCta />
      <Footer />
    </>
  );
}
