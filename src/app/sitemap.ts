import type { MetadataRoute } from "next";

import { getAllPosts } from "@/lib/blog";

const BASE = "https://leko.ia.br";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: BASE },
    { url: `${BASE}/blog` },
    { url: `${BASE}/eventos` },
    { url: `${BASE}/projetos/pulse` },
    ...getAllPosts().map((post) => ({
      url: `${BASE}/blog/${post.slug}`,
      lastModified: new Date(post.date),
    })),
  ];
}
