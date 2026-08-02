# Konco Lulus ID — Website (Next.js)

Website resmi Konco Lulus ID, dibangun dengan **Next.js 14** + **Tailwind CSS**.
Siap di-deploy ke **Vercel** (gratis).

---

## 1. Isi project ini

```
konco-lulus-next/
├── app/                  # Halaman & pengaturan SEO (metadata, sitemap, robots)
│   ├── layout.js         # Judul, deskripsi, dan info SEO global
│   ├── page.js           # Susunan halaman utama (urutan section)
│   └── globals.css
├── components/           # Setiap bagian halaman (Header, Hero, Layanan, dst.)
├── data/
│   ├── site.js           # ⭐ Nomor WA, email, Instagram, menu navigasi
│   └── content.js        # ⭐ Isi Layanan, Testimoni, Artikel, FAQ, dll.
├── public/assets/         # Foto & gambar
└── package.json
```

**Yang paling sering perlu diubah ada di folder `data/`.** Tidak perlu
menyentuh file lain untuk mengganti teks, harga, nomor kontak, atau
testimoni.

---

## 2. Mengubah kontak (email, WA, Instagram)

Buka `data/site.js`, ubah bagian ini lalu simpan:

```js
export const site = {
  email: "koncolulusid@gmail.com",
  phoneDisplay: "0852-3223-7429",
  whatsapp: "6285232231479", // format internasional, tanpa + atau 0 di depan
  instagram: "@koncolulus.id",
  instagramUrl: "https://instagram.com/koncolulus.id",
};
```

## 3. Mengubah Layanan, Harga, Testimoni, Artikel, FAQ

Semua ada di `data/content.js`, berbentuk daftar yang tinggal
ditambah/diubah/dihapus mengikuti pola yang sudah ada.

**Artikel** sekarang sudah punya halaman sendiri (bisa dibuka dan dibaca
penuh) di `/artikel` (daftar) dan `/artikel/nama-slug` (isi lengkap).
Untuk menambah artikel baru, tambahkan satu objek baru di array
`articles` pada `data/content.js`, dengan format:

```js
{
  slug: "judul-url-tanpa-spasi",       // dipakai untuk alamat /artikel/...
  title: "Judul Artikel",
  date: "1 Agustus 2026",
  excerpt: "Ringkasan singkat 1-2 kalimat.",
  body: [
    "Paragraf pertama.",
    "Paragraf kedua.",
    "dan seterusnya — satu paragraf per baris.",
  ],
},
```

**Catatan:** cara di atas (edit `data/content.js`) tetap berfungsi sebagai
data cadangan. Tapi sekarang **dashboard admin sungguhan sudah terpasang**
di `/studio` — begitu Sanity disambungkan (lihat bagian 7), menulis artikel
baru tidak perlu edit kode sama sekali.

## 4. Mengganti foto

Ganti file `public/assets/konsultan.jpg` dengan foto baru **memakai nama
file yang sama** — otomatis tampil di halaman.

---

## 5. Menjalankan di komputer sendiri (opsional, untuk developer)

```bash
npm install
npm run dev
```

Buka `http://localhost:3000`.

## 6. Deploy ke Vercel (gratis, tanpa perlu server sendiri)

1. Buat akun di [vercel.com](https://vercel.com) (bisa login pakai GitHub).
2. Upload/push folder project ini ke sebuah repository GitHub.
3. Di dashboard Vercel, klik **Add New → Project**, lalu pilih repository
   tersebut.
4. Biarkan pengaturan default (Vercel otomatis mendeteksi Next.js), lalu
   klik **Deploy**.
5. Setelah selesai, Anda akan mendapat alamat seperti
   `nama-project.vercel.app`. Domain sendiri (misalnya `koncolulus.id`)
   bisa dihubungkan lewat menu **Settings → Domains**.

Setiap kali ada perubahan (via GitHub atau nanti via CMS), Vercel otomatis
build ulang dan mempublikasikan versi terbaru — tidak perlu upload manual.

---

## 7. Mengaktifkan dashboard admin (Sanity CMS) — supaya bisa login & tulis artikel sendiri

Kode untuk dashboard admin **sudah terpasang** di project ini (di folder
`sanity/`, file `sanity.config.js`, dan halaman `/studio`). Yang belum
ada hanya akun Sanity-nya sendiri — ini **harus Anda buat sendiri**
karena itu akun pribadi/bisnis Anda, saya tidak bisa membuatkannya atas
nama Anda. Langkahnya:

1. Buat akun gratis di **[sanity.io](https://www.sanity.io)** (bisa pakai
   Google/GitHub).
2. Buat satu project baru di sana (nama bebas, dataset pakai nama
   default `production`).
3. Salin **Project ID**-nya dari dashboard project tersebut
   ([sanity.io/manage](https://www.sanity.io/manage)).
4. Buka file `.env.local.example` di project ini, salin jadi file baru
   bernama **`.env.local`**, lalu isi:
   ```
   NEXT_PUBLIC_SANITY_PROJECT_ID=isi-project-id-anda
   NEXT_PUBLIC_SANITY_DATASET=production
   ```
5. Masih di dashboard [sanity.io/manage](https://www.sanity.io/manage),
   buka project Anda → menu **API** → bagian **CORS Origins** → tambahkan:
   - `http://localhost:3000` (untuk uji coba di komputer)
   - alamat website Anda setelah online, misalnya `https://koncolulus.id`

   Centang **"Allow credentials"** untuk keduanya, lalu simpan. Tanpa
   langkah ini, halaman `/studio` akan gagal terhubung.
6. Isi juga kedua variabel di atas (`NEXT_PUBLIC_SANITY_PROJECT_ID` dan
   `NEXT_PUBLIC_SANITY_DATASET`) di **Vercel** → project Anda → Settings
   → Environment Variables, supaya versi online-nya ikut tersambung.
   Setelah menambahkan, deploy ulang sekali (Redeploy).
7. Jalankan `npm install` lagi (ada package baru), lalu buka
   `http://localhost:3000/studio` — akan muncul dashboard untuk login
   dan menulis artikel: klik **"Artikel" → "Create"**, isi judul, isi
   lengkap, gambar, lalu klik **Publish**.

Setelah artikel di-publish, dalam waktu maksimal 1 menit akan otomatis
muncul di `/artikel` di website Anda — **tanpa perlu edit kode atau
deploy ulang.**

**Sebelum langkah-langkah di atas dilakukan**, website tetap berjalan
normal — artikel akan otomatis memakai data sementara di
`data/content.js` seperti biasa. Jadi aman untuk publikasi duluan,
lalu urus Sanity-nya belakangan kapan saja.

---

## 8. Catatan keamanan & kualitas yang sudah diterapkan

- Header keamanan dasar (`X-Frame-Options`, `X-Content-Type-Options`,
  `Referrer-Policy`) aktif di `next.config.mjs`.
- SEO: metadata, Open Graph, sitemap.xml, robots.txt, dan data terstruktur
  (JSON-LD) sudah disiapkan di `app/layout.js`.
- Gambar dioptimasi otomatis lewat `next/image` (format WebP/AVIF, lazy
  loading).
- Tampilan sudah responsif untuk HP, tablet, dan desktop.
- Fokus keyboard (accessibility) terlihat jelas saat navigasi pakai
  Tab, dan animasi dimatikan otomatis untuk pengguna yang mengaktifkan
  "reduce motion".
