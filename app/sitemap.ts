import type { MetadataRoute } from "next"
import { services } from "@/lib/services-data"
import { northAreas, westAreas } from "@/lib/areas-data"

export const dynamic = 'force-static'
const BASE = "https://www.wrshti.com"

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date()
  return [
    { url: BASE, lastModified: now, changeFrequency: "weekly", priority: 1 },
    ...services.map((s) => ({
      url: `${BASE}/${encodeURIComponent("خدمات")}/${encodeURIComponent(s.slug)}`,
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
    ...[...northAreas, ...westAreas].map((a) => ({
      url: `${BASE}/${encodeURIComponent("مناطق")}/${encodeURIComponent(a.slug)}`,
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
  ]
}
