// Nilai-nilai ini diambil dari environment variable (lihat .env.local.example).
// Sebelum Anda mengisi NEXT_PUBLIC_SANITY_PROJECT_ID, nilainya kosong —
// dan seluruh website akan otomatis memakai data sementara di data/content.js.

export const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID || "";
export const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET || "production";
export const apiVersion =
  process.env.NEXT_PUBLIC_SANITY_API_VERSION || "2025-01-01";
