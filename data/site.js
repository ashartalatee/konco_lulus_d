// Ubah data kontak & pengaturan umum situs di file ini.
// Setelah diubah, cukup deploy ulang (git push) — tidak perlu ubah file lain.

export const site = {
  name: "Konco Lulus Academy",
  tagline: "Pendampingan Penelitian & Skripsi",
  description:
    "Konco Lulus Academy membantu mahasiswa memahami proses penelitian secara sistematis, mulai dari penentuan judul, penyusunan proposal, analisis data, hingga persiapan seminar dan sidang.",
  url: "https://koncolulus.id",
  email: "koncolulusid@gmail.com",
  phoneDisplay: "0852-3223-7429",
  // Nomor WhatsApp dalam format internasional tanpa "+" atau "0" di depan.
  whatsapp: "6285232237429",
  instagram: "@koncolulus.id",
  instagramUrl: "https://instagram.com/koncolulus.id",
  locationLabel: "Indonesia (Online)",
};

export function waLink(message) {
  const base = `https://wa.me/${site.whatsapp}`;
  if (!message) return base;
  return `${base}?text=${encodeURIComponent(message)}`;
}

export const navLinks = [
  { href: "/", label: "Home" },
  { href: "/tentang", label: "Tentang" },
  { href: "/#layanan", label: "Layanan" },
  { href: "/#harga", label: "Harga" },
  { href: "/artikel", label: "Artikel" },
  { href: "/#testimoni", label: "Testimoni" },
  { href: "/#kontak", label: "Kontak" },
];
