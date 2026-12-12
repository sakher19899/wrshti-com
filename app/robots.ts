import type { MetadataRoute } from "next"

export const dynamic = 'force-static'
export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: "https://www.wrshti.com/sitemap.xml",
    host: "https://www.wrshti.com",
  }
}
