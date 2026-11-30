// Ubah data kontak & pengaturan umum situs di file ini.
// Setelah diubah, cukup deploy ulang (git push) — tidak perlu ubah file lain.

export const site = {
  name: "Konco Lulus Academy",
  tagline: "Pendampingan Penelitian & Skripsi",
  slogan:
    "Akademi yang jadi teman kamu saat pusing skripsi, tesis, jurnal, tugas kuliah dan ruang bertumbuh untuk meniti kariermu",
  description:
    "Konco Lulus Academy membantu mahasiswa memahami proses penelitian secara sistematis, mulai dari penentuan judul, penyusunan proposal, analisis data, hingga persiapan seminar dan sidang.",
  url: "https://koncolulus.id",
  email: "koncolulusid@gmail.com",
  phoneDisplay: "0852-3223-7429",
  // Nomor WhatsApp dalam format internasional tanpa "+" atau "0" di depan.
  whatsapp: "6285232237429",
  instagram: "@koncolulus.id",
  instagramUrl: "https://instagram.com/koncolulus.id",
  youtubeUrl: "https://www.youtube.com/@koncolulusid",
  tiktokUrl: "https://www.tiktok.com/@koncolulus.id",
  // TODO: konfirmasi link Facebook yang persis ke klien
  facebookUrl: "https://www.facebook.com/koncolulus.id",
  locationLabel: "Malang, Jawa Timur, Indonesia (Online)",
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
