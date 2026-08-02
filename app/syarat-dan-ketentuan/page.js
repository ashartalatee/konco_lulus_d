import Header from "@/components/Header";
import FooterCta from "@/components/FooterCta";
import Footer from "@/components/Footer";
import { site } from "@/data/site";

export const metadata = {
  title: "Syarat & Ketentuan",
  description: `Syarat dan ketentuan penggunaan layanan ${site.name}.`,
};

export default function SyaratKetentuanPage() {
  return (
    <>
      <Header />
      <main className="mx-auto max-w-[760px] px-5 py-12 sm:px-6 sm:py-14 md:px-8">
        <p className="text-[12.5px] text-ink-soft">
          Terakhir diperbarui: 2 Agustus 2026
        </p>
        <h1 className="mt-2 font-display text-[26px] font-extrabold tracking-tight text-navy-900 sm:text-[32px]">
          Syarat &amp; Ketentuan
        </h1>
        <p className="mt-4 text-[15px] leading-relaxed text-ink-soft">
          Dengan menggunakan layanan {site.name}, Anda dianggap telah membaca
          dan menyetujui syarat serta ketentuan berikut.
        </p>

        <div className="mt-8 space-y-8 text-[15px] leading-relaxed text-ink">
          <section>
            <h2 className="font-display text-[17px] font-bold text-navy-900">
              1. Sifat Layanan
            </h2>
            <p className="mt-2">
              {site.name} menyediakan jasa <strong>pendampingan dan
              bimbingan</strong> penelitian/skripsi — mulai dari konsultasi
              judul, penyusunan proposal, bimbingan analisis data, hingga
              simulasi sidang. Layanan kami bersifat mendampingi proses
              belajar Anda, <strong>bukan mengerjakan atau menggantikan</strong>{" "}
              tugas akademik Anda secara penuh, dan{" "}
              <strong>tidak menjamin kelulusan</strong>, karena kelulusan
              sepenuhnya menjadi kewenangan kampus dan dosen pembimbing
              masing-masing.
            </p>
          </section>

          <section>
            <h2 className="font-display text-[17px] font-bold text-navy-900">
              2. Pemesanan Layanan
            </h2>
            <p className="mt-2">
              Pemesanan layanan dilakukan melalui konsultasi awal via
              WhatsApp. Ruang lingkup, jadwal, dan rincian setiap paket
              layanan disepakati bersama antara klien dan tim kami sebelum
              pendampingan dimulai.
            </p>
          </section>

          <section>
            <h2 className="font-display text-[17px] font-bold text-navy-900">
              3. Harga dan Pembayaran
            </h2>
            <p className="mt-2">
              Harga layanan mengikuti daftar yang tercantum di halaman{" "}
              <a href="/#layanan" className="font-semibold text-blue-600">
                Layanan
              </a>{" "}
              pada saat pemesanan dilakukan, kecuali disepakati lain secara
              tertulis antara klien dan {site.name}.
            </p>
            <div className="mt-3 rounded-lg border border-dashed border-line bg-blue-50 p-4 text-[13.5px] text-ink-soft">
              <strong className="text-ink">Catatan untuk pemilik website:</strong>{" "}
              bagian metode pembayaran, kebijakan pembatalan, dan kebijakan
              refund sengaja belum saya isi di sini — ini kebijakan bisnis
              yang sebaiknya Anda tentukan sendiri (atau saya bantu susun
              berdasarkan keputusan Anda), supaya sesuai dengan cara Anda
              sungguhan beroperasi, bukan asumsi dari saya.
            </div>
          </section>

          <section>
            <h2 className="font-display text-[17px] font-bold text-navy-900">
              4. Kewajiban Klien
            </h2>
            <p className="mt-2">
              Klien bertanggung jawab untuk memberikan informasi yang benar
              terkait kebutuhan penelitian, mengikuti sesi bimbingan yang
              telah dijadwalkan, dan memastikan hasil akhir tugas akademik
              tetap merupakan hasil pemahaman dan pekerjaan klien sendiri
              sesuai kaidah integritas akademik kampus masing-masing.
            </p>
          </section>

          <section>
            <h2 className="font-display text-[17px] font-bold text-navy-900">
              5. Kerahasiaan
            </h2>
            <p className="mt-2">
              Kami menjaga kerahasiaan materi penelitian dan data pribadi
              klien, dan tidak akan membagikannya kepada pihak ketiga tanpa
              izin, kecuali diwajibkan oleh hukum yang berlaku.
            </p>
          </section>

          <section>
            <h2 className="font-display text-[17px] font-bold text-navy-900">
              6. Batasan Tanggung Jawab
            </h2>
            <p className="mt-2">
              {site.name} tidak bertanggung jawab atas keputusan akhir dosen
              pembimbing, dosen penguji, atau pihak kampus terkait penilaian,
              revisi, atau kelulusan klien, karena hal tersebut berada di
              luar kendali kami.
            </p>
          </section>

          <section>
            <h2 className="font-display text-[17px] font-bold text-navy-900">
              7. Perubahan Ketentuan
            </h2>
            <p className="mt-2">
              Kami dapat memperbarui syarat dan ketentuan ini dari waktu ke
              waktu. Perubahan akan tercermin melalui tanggal &ldquo;Terakhir
              diperbarui&rdquo; di bagian atas halaman ini.
            </p>
          </section>

          <section>
            <h2 className="font-display text-[17px] font-bold text-navy-900">
              8. Hubungi Kami
            </h2>
            <p className="mt-2">
              Untuk pertanyaan mengenai syarat dan ketentuan ini, hubungi
              kami melalui email{" "}
              <a href={`mailto:${site.email}`} className="font-semibold text-blue-600">
                {site.email}
              </a>{" "}
              atau WhatsApp di {site.phoneDisplay}.
            </p>
          </section>
        </div>

        <div className="mt-10 rounded-lg border border-dashed border-line p-4 text-[13px] text-ink-soft">
          Dokumen ini adalah draf awal yang wajar untuk usaha jasa
          pendampingan skala kecil, bukan nasihat hukum resmi. Untuk
          kepastian hukum penuh (terutama soal kebijakan refund/pembatalan),
          sebaiknya ditinjau oleh konsultan hukum sebelum digunakan secara
          formal.
        </div>
      </main>
      <FooterCta />
      <Footer />
    </>
  );
}
