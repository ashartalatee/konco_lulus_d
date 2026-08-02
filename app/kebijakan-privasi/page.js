import Header from "@/components/Header";
import FooterCta from "@/components/FooterCta";
import Footer from "@/components/Footer";
import { site } from "@/data/site";

export const metadata = {
  title: "Kebijakan Privasi",
  description: `Kebijakan privasi ${site.name} mengenai data yang dikumpulkan dan bagaimana data tersebut digunakan.`,
};

export default function KebijakanPrivasiPage() {
  return (
    <>
      <Header />
      <main className="mx-auto max-w-[760px] px-5 py-12 sm:px-6 sm:py-14 md:px-8">
        <p className="text-[12.5px] text-ink-soft">
          Terakhir diperbarui: 2 Agustus 2026
        </p>
        <h1 className="mt-2 font-display text-[26px] font-extrabold tracking-tight text-navy-900 sm:text-[32px]">
          Kebijakan Privasi
        </h1>
        <p className="mt-4 text-[15px] leading-relaxed text-ink-soft">
          Halaman ini menjelaskan data apa saja yang kami kumpulkan dari
          pengunjung dan calon klien {site.name}, serta bagaimana data
          tersebut digunakan.
        </p>

        <div className="mt-8 space-y-8 text-[15px] leading-relaxed text-ink">
          <section>
            <h2 className="font-display text-[17px] font-bold text-navy-900">
              1. Data yang Kami Kumpulkan
            </h2>
            <p className="mt-2">
              Saat Anda menghubungi kami (misalnya melalui tombol WhatsApp di
              website ini), kami dapat menerima data seperti nama, nomor
              WhatsApp, alamat email, serta isi pesan atau pertanyaan yang
              Anda sampaikan terkait kebutuhan pendampingan penelitian/skripsi
              Anda.
            </p>
          </section>

          <section>
            <h2 className="font-display text-[17px] font-bold text-navy-900">
              2. Bagaimana Data Digunakan
            </h2>
            <p className="mt-2">Data yang Anda berikan digunakan untuk:</p>
            <ul className="mt-2 list-disc space-y-1.5 pl-5">
              <li>Membalas pertanyaan dan menindaklanjuti permintaan konsultasi.</li>
              <li>Memberikan layanan pendampingan sesuai paket yang dipilih.</li>
              <li>Menghubungi Anda terkait progres bimbingan yang sedang berjalan.</li>
            </ul>
            <p className="mt-2">
              Kami tidak menjual atau menyewakan data pribadi Anda kepada
              pihak ketiga untuk tujuan pemasaran.
            </p>
          </section>

          <section>
            <h2 className="font-display text-[17px] font-bold text-navy-900">
              3. Komunikasi Melalui WhatsApp
            </h2>
            <p className="mt-2">
              Sebagian besar komunikasi dengan kami berlangsung melalui
              WhatsApp, yang dioperasikan oleh pihak ketiga (Meta/WhatsApp).
              Penggunaan WhatsApp tunduk pada kebijakan privasi WhatsApp itu
              sendiri, di luar kendali kami.
            </p>
          </section>

          <section>
            <h2 className="font-display text-[17px] font-bold text-navy-900">
              4. Keamanan Data
            </h2>
            <p className="mt-2">
              Kami berupaya menjaga kerahasiaan data yang Anda percayakan
              kepada kami, termasuk detail terkait penelitian/skripsi Anda.
              Namun demikian, tidak ada metode penyimpanan atau transmisi data
              elektronik yang sepenuhnya bebas risiko.
            </p>
          </section>

          <section>
            <h2 className="font-display text-[17px] font-bold text-navy-900">
              5. Hak Anda
            </h2>
            <p className="mt-2">
              Anda berhak meminta informasi mengenai data apa yang kami
              simpan tentang Anda, serta meminta data tersebut diperbarui
              atau dihapus, dengan menghubungi kami melalui kontak di bawah.
            </p>
          </section>

          <section>
            <h2 className="font-display text-[17px] font-bold text-navy-900">
              6. Perubahan Kebijakan
            </h2>
            <p className="mt-2">
              Kebijakan ini dapat diperbarui dari waktu ke waktu. Perubahan
              akan tercermin melalui tanggal &ldquo;Terakhir diperbarui&rdquo; di bagian
              atas halaman ini.
            </p>
          </section>

          <section>
            <h2 className="font-display text-[17px] font-bold text-navy-900">
              7. Hubungi Kami
            </h2>
            <p className="mt-2">
              Untuk pertanyaan mengenai kebijakan privasi ini, hubungi kami
              melalui email{" "}
              <a href={`mailto:${site.email}`} className="font-semibold text-blue-600">
                {site.email}
              </a>{" "}
              atau WhatsApp di {site.phoneDisplay}.
            </p>
          </section>
        </div>
      </main>
      <FooterCta />
      <Footer />
    </>
  );
}
