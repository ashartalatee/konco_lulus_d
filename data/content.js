import {
  Users,
  Laptop,
  RefreshCw,
  ShieldCheck,
  Award,
  Star,
  Search,
  FileText,
  TrendingUp,
  FileCheck2,
  MessageCircle,
  LayoutGrid,
  UsersRound,
  ClipboardList,
  GraduationCap,
  SquarePen,
  Trophy,
  BookOpen,
  Newspaper,
} from "lucide-react";

export const whyUs = [
  {
    icon: UsersRound,
    title: "Pendampingan Personal",
    desc: "Bimbingan 1-on-1 sesuai kebutuhan penelitian Anda.",
  },
  {
    icon: Laptop,
    title: "Fleksibel Online",
    desc: "Bisa konsultasi kapan saja dan di mana saja.",
  },
  {
    icon: RefreshCw,
    title: "Revisi Sampai Paham",
    desc: "Kami pastikan Anda benar-benar memahami materi.",
  },
  {
    icon: ShieldCheck,
    title: "Pendekatan Etis",
    desc: "Kami membantu proses belajar, bukan menggantikan.",
  },
  {
    icon: Award,
    title: "Berpengalaman",
    desc: "Berpengalaman di berbagai bidang ilmu dan metode.",
  },
];

export const services = [
  {
    icon: Search,
    title: "Konsultasi & Penentuan Judul",
    desc: "Membantu menentukan topik penelitian yang relevan dan layak.",
    priceLabel: "Mulai dari",
    price: "Rp29.000",
  },
  {
    icon: FileText,
    title: "Bimbingan Proposal Bab 1–3",
    desc: "Pendampingan penyusunan proposal penelitian secara sistematis.",
    price: "Rp199.000",
  },
  {
    icon: TrendingUp,
    title: "Bimbingan Full Bab 4–5 + Data",
    desc: "Pendampingan analisis data dan penyusunan hasil penelitian.",
    price: "Rp299.000",
  },
  {
    icon: FileCheck2,
    title: "Bimbingan Full Bab 1–5 + Data",
    desc: "Pendampingan lengkap sampai skripsi siap diajukan.",
    price: "Rp499.000",
  },
  {
    icon: MessageCircle,
    title: "Simulasi Sempro & Sidang",
    desc: "Latihan presentasi, tanya jawab, dan feedback.",
    price: "Rp29.000",
  },
  {
    icon: LayoutGrid,
    title: "PPT & Editing Skripsi",
    desc: "Desain PPT profesional & editing skripsi sesuai kaidah.",
    priceLabel: "Mulai dari",
    price: "Rp49.000",
  },
  {
    icon: BookOpen,
    title: "Bimbingan Proposal Tesis",
    desc: "Pendampingan penyusunan proposal tesis secara sistematis.",
    price: "Rp349.000",
  },
  {
    icon: GraduationCap,
    title: "Bimbingan Tesis Full Bab",
    desc: "Pendampingan tesis dari awal sampai siap diajukan.",
    price: "Rp799.000",
  },
  {
    icon: Newspaper,
    title: "Jurnal & Artikel Ilmiah",
    desc: "Pendampingan penulisan jurnal dan artikel ilmiah sesuai kaidah.",
    price: "Rp199.000",
  },
];

export const flowSteps = [
  {
    icon: "whatsapp",
    title: "Hubungi Admin",
    desc: "Sampaikan kebutuhan Anda melalui WhatsApp.",
  },
  {
    icon: UsersRound,
    title: "Konsultasi Awal",
    desc: "Diskusi awal untuk memahami kebutuhan dan tujuan Anda.",
  },
  {
    icon: ClipboardList,
    title: "Menentukan Paket",
    desc: "Pilih layanan yang sesuai dengan kebutuhan penelitian Anda.",
  },
  {
    icon: GraduationCap,
    title: "Proses Bimbingan",
    desc: "Pendampingan dilakukan secara bertahap sesuai alur penelitian.",
  },
  {
    icon: SquarePen,
    title: "Revisi & Review",
    desc: "Revisi dilakukan sampai Anda benar-benar memahami.",
  },
  {
    icon: Trophy,
    title: "Selesai",
    desc: "Siap seminar proposal, sidang, dan lulus tepat waktu.",
  },
];

export const testimonials = [
  {
    initials: "SA",
    quote:
      "Bimbingannya sangat jelas dan sabar. Saya jadi paham alur penelitian dari awal sampai sidang.",
    name: "Siti A.",
    role: "Manajemen, UIN Surabaya",
  },
  {
    initials: "RD",
    quote:
      "Terbantu banget dari penentuan judul sampai analisis data. Hasilnya memuaskan!",
    name: "Rafi D.",
    role: "Ekonomi, UNESA",
  },
  {
    initials: "NH",
    quote:
      "Simulasi sidangnya sangat membantu, jadi lebih percaya diri saat menghadapi dosen.",
    name: "Nurul H.",
    role: "Psikologi, UMM",
  },
  {
    initials: "AP",
    quote: "Pelayanannya cepat, profesional, dan selalu dibimbing sampai tuntas.",
    name: "Andi P.",
    role: "Teknik, ITS",
  },
];

// Catatan: array di bawah ini adalah data sementara (belum tersambung CMS).
// Begitu Sanity CMS dipasang, bagian ini akan diganti dengan data yang
// diambil otomatis dari artikel yang Anda tulis di dashboard admin.
// Untuk sekarang, menambah/mengubah artikel dilakukan dengan menambah
// objek baru di array ini (isi "body" berupa array paragraf).
export const articles = [
  {
    slug: "cara-menentukan-judul-skripsi-yang-tepat",
    title: "Cara Menentukan Judul Skripsi yang Tepat",
    date: "28 Mei 2024",
    excerpt:
      "Bingung menentukan judul skripsi? Berikut langkah-langkah praktis agar judul yang Anda pilih relevan, layak diteliti, dan tidak menyulitkan di kemudian hari.",
    body: [
      "Menentukan judul skripsi sering menjadi tahap yang paling lama dilalui mahasiswa, padahal langkah ini menentukan arah seluruh proses penelitian selanjutnya. Judul yang terlalu luas akan membuat penelitian sulit difokuskan, sementara judul yang terlalu sempit bisa kekurangan bahan pembahasan.",
      "Langkah pertama adalah memilih bidang atau topik yang benar-benar Anda minati, karena proses penelitian akan berlangsung berbulan-bulan. Minat yang kuat membantu Anda tetap termotivasi saat menghadapi kesulitan di tengah jalan.",
      "Selanjutnya, pastikan topik tersebut memiliki cukup referensi dan penelitian terdahulu yang bisa dijadikan acuan, namun juga menyisakan celah atau sudut pandang baru yang belum banyak dibahas.",
      "Terakhir, diskusikan rencana judul dengan dosen pembimbing sejak awal. Masukan dari pembimbing akan membantu Anda menghindari judul yang terlalu ambisius atau justru sudah terlalu umum diteliti.",
    ],
  },
  {
    slug: "perbedaan-penelitian-kuantitatif-dan-kualitatif",
    title: "Perbedaan Penelitian Kuantitatif dan Kualitatif",
    date: "25 Mei 2024",
    excerpt:
      "Sebelum menyusun proposal, penting memahami perbedaan mendasar antara pendekatan kuantitatif dan kualitatif agar metode penelitian Anda tepat sasaran.",
    body: [
      "Penelitian kuantitatif berfokus pada data berupa angka yang diolah secara statistik untuk menguji hipotesis atau melihat hubungan antar variabel. Pendekatan ini cocok digunakan ketika Anda ingin mengukur, membandingkan, atau memprediksi suatu fenomena secara objektif.",
      "Sebaliknya, penelitian kualitatif menekankan pemahaman mendalam terhadap suatu fenomena melalui wawancara, observasi, atau studi dokumen. Hasilnya berupa narasi atau deskripsi yang menjelaskan konteks dan makna di balik suatu peristiwa.",
      "Pemilihan pendekatan sebaiknya disesuaikan dengan rumusan masalah penelitian Anda, bukan sekadar mengikuti metode yang paling familiar. Beberapa penelitian bahkan menggabungkan keduanya (mixed methods) untuk mendapatkan gambaran yang lebih lengkap.",
      "Konsultasikan pilihan metode ini dengan dosen pembimbing, karena setiap program studi biasanya memiliki preferensi dan pedoman metodologi yang berbeda-beda.",
    ],
  },
  {
    slug: "cara-analisis-data-dengan-spss",
    title: "Cara Analisis Data dengan SPSS",
    date: "20 Mei 2024",
    excerpt:
      "Panduan singkat memahami alur dasar analisis data kuantitatif menggunakan SPSS, mulai dari input data hingga membaca hasil output.",
    body: [
      "SPSS adalah salah satu perangkat lunak statistik yang paling umum digunakan mahasiswa untuk mengolah data penelitian kuantitatif karena tampilannya yang relatif mudah dipahami pemula.",
      "Tahap awal yang perlu dilakukan adalah memastikan data sudah diinput dengan benar pada 'Data View', serta variabel sudah didefinisikan dengan tepat pada 'Variable View', termasuk skala pengukurannya (nominal, ordinal, atau interval/rasio).",
      "Setelah data siap, uji instrumen seperti uji validitas dan reliabilitas sebaiknya dilakukan lebih dulu sebelum masuk ke uji hipotesis, agar hasil penelitian dapat dipertanggungjawabkan secara metodologis.",
      "Membaca output SPSS memerlukan pemahaman dasar statistik, terutama dalam menafsirkan nilai signifikansi. Jika Anda masih kesulitan, pendampingan langsung akan sangat membantu memastikan interpretasi hasil sudah tepat.",
    ],
  },
  {
    slug: "tips-lolos-sidang-skripsi-dengan-percaya-diri",
    title: "Tips Lolos Sidang Skripsi dengan Percaya Diri",
    date: "18 Mei 2024",
    excerpt:
      "Sidang skripsi kerap menjadi momen yang menegangkan. Berikut beberapa persiapan yang bisa membantu Anda tampil lebih percaya diri di depan dosen penguji.",
    body: [
      "Persiapan terbaik untuk sidang skripsi dimulai jauh sebelum hari-H, yaitu dengan benar-benar memahami isi skripsi Anda sendiri — bukan sekadar menghafal, tetapi memahami alasan di balik setiap keputusan metodologis yang diambil.",
      "Latihan presentasi secara berulang, termasuk simulasi tanya jawab dengan teman atau pendamping, akan membantu Anda terbiasa menjelaskan penelitian secara ringkas dan runtut dalam waktu terbatas.",
      "Siapkan juga jawaban untuk pertanyaan-pertanyaan umum seperti alasan pemilihan judul, kelemahan penelitian, serta kontribusi hasil penelitian Anda terhadap bidang ilmu yang dipelajari.",
      "Terakhir, jaga kondisi fisik dan mental menjelang hari sidang. Istirahat yang cukup dan datang lebih awal akan membantu Anda tetap tenang saat menjawab pertanyaan dosen penguji.",
    ],
  },
];

export const faqs = [
  {
    q: "Apakah dijamin lulus?",
    a: "Kami mendampingi proses belajar dan penelitian Anda secara maksimal, namun kelulusan tetap ditentukan oleh kampus dan dosen pembimbing masing-masing.",
  },
  {
    q: "Bagaimana cara konsultasi?",
    a: "Anda cukup menghubungi admin kami melalui WhatsApp untuk menjadwalkan sesi konsultasi awal secara online.",
  },
  {
    q: "Apakah bisa konsultasi di luar jam kerja?",
    a: "Bisa. Kami menyediakan jadwal konsultasi yang fleksibel, termasuk di luar jam kerja, sesuai kesepakatan bersama.",
  },
];

export const heroStats = [
  { icon: Users, num: "1000+", label: "Mahasiswa Terbantu" },
  { icon: ShieldCheck, num: "5+ Tahun", label: "Pengalaman Pendampingan" },
  { icon: Star, num: "4.9/5", label: "Rating Kepuasan Klien" },
];

export const consultant = {
  name: "Kholilurrohman R",
  role: "Co-Founder & CEO Konco Lulus Academy",
};
