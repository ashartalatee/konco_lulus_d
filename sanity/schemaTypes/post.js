import { defineField, defineType } from "sanity";

export default defineType({
  name: "post",
  title: "Artikel",
  type: "document",
  fields: [
    defineField({
      name: "title",
      title: "Judul",
      type: "string",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "slug",
      title: "Slug (alamat URL)",
      type: "slug",
      description:
        "Klik 'Generate' untuk membuatnya otomatis dari judul. Ini yang menentukan alamat artikelnya, contoh: /artikel/nama-slug-ini.",
      options: { source: "title", maxLength: 96 },
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "excerpt",
      title: "Ringkasan Singkat",
      type: "text",
      rows: 3,
      description: "Muncul di kartu daftar artikel dan sebagai deskripsi SEO.",
      validation: (Rule) => Rule.max(220),
    }),
    defineField({
      name: "mainImage",
      title: "Gambar Utama",
      type: "image",
      options: { hotspot: true },
    }),
    defineField({
      name: "publishedAt",
      title: "Tanggal Terbit",
      type: "datetime",
      initialValue: () => new Date().toISOString(),
    }),
    defineField({
      name: "body",
      title: "Isi Artikel",
      type: "array",
      of: [{ type: "block" }],
      validation: (Rule) => Rule.required(),
    }),
  ],
  preview: {
    select: { title: "title", subtitle: "excerpt", media: "mainImage" },
  },
});
