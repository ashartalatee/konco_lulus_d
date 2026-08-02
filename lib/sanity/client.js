import { createClient } from "next-sanity";
import { projectId, dataset, apiVersion } from "@/sanity/env";

// Selama NEXT_PUBLIC_SANITY_PROJECT_ID belum diisi di .env.local / Vercel,
// client ini bernilai null — kode yang memanggilnya (lihat app/artikel/)
// akan otomatis memakai data sementara di data/content.js sebagai gantinya.
export const client = projectId
  ? createClient({
      projectId,
      dataset,
      apiVersion,
      useCdn: true,
    })
  : null;
