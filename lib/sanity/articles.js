import { client } from "./client";
import { allPostsQuery, postBySlugQuery } from "./queries";
import { articles as fallbackArticles } from "@/data/content";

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

// Mengambil semua artikel. Kalau Sanity belum disambungkan (client null)
// atau belum ada artikel yang ditulis di sana, otomatis pakai data
// sementara di data/content.js supaya halaman tidak pernah kosong.
export async function getAllArticles() {
  if (client) {
    try {
      const posts = await client.fetch(allPostsQuery);
      if (posts && posts.length > 0) {
        return posts.map((p) => ({
          slug: p.slug,
          title: p.title,
          date: formatDate(p.publishedAt),
          excerpt: p.excerpt,
          mainImage: p.mainImage,
          fromCms: true,
        }));
      }
    } catch (err) {
      console.error("Gagal mengambil artikel dari Sanity:", err);
    }
  }
  return fallbackArticles;
}

// Mengambil satu artikel berdasarkan slug — coba dari Sanity dulu,
// kalau tidak ada/tidak tersambung, cari di data sementara.
export async function getArticleBySlug(slug) {
  if (client) {
    try {
      const post = await client.fetch(postBySlugQuery, { slug });
      if (post) {
        return {
          slug: post.slug,
          title: post.title,
          date: formatDate(post.publishedAt),
          excerpt: post.excerpt,
          mainImage: post.mainImage,
          body: post.body,
          fromCms: true,
        };
      }
    } catch (err) {
      console.error("Gagal mengambil artikel dari Sanity:", err);
    }
  }
  return fallbackArticles.find((a) => a.slug === slug) || null;
}
