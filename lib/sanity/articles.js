import { client } from "./client";
import { allPostsQuery, postBySlugQuery } from "./queries";

function formatDate(isoString) {
  try {
    return new Intl.DateTimeFormat("id-ID", {
      day: "numeric",
      month: "long",
      year: "numeric",
    }).format(new Date(isoString));
  } catch {
    return "";
  }
}

// Mengambil semua artikel yang sudah dipublikasikan di Sanity (/studio).
// Kalau Sanity belum tersambung atau belum ada artikel, hasilnya daftar kosong
// (halaman menampilkan keadaan kosong yang rapi, bukan artikel contoh).
export async function getAllArticles() {
  if (!client) return [];
  try {
    const posts = await client.fetch(allPostsQuery);
    return (posts || []).map((p) => ({
      slug: p.slug,
      title: p.title,
      date: formatDate(p.publishedAt),
      excerpt: p.excerpt,
      mainImage: p.mainImage,
      fromCms: true,
    }));
  } catch (err) {
    console.error("Gagal mengambil artikel dari Sanity:", err);
    return [];
  }
}

// Mengambil satu artikel berdasarkan slug dari Sanity.
export async function getArticleBySlug(slug) {
  if (!client) return null;
  try {
    const post = await client.fetch(postBySlugQuery, { slug });
    if (!post) return null;
    return {
      slug: post.slug,
      title: post.title,
      date: formatDate(post.publishedAt),
      excerpt: post.excerpt,
      mainImage: post.mainImage,
      body: post.body,
      fromCms: true,
    };
  } catch (err) {
    console.error("Gagal mengambil artikel dari Sanity:", err);
    return null;
  }
}
