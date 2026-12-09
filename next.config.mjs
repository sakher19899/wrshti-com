/** @type {import('next').NextConfig} */
// The service/area pages live in ASCII folders (app/services, app/areas) because
// Next.js fails to prerender routes whose folder names are Arabic.
// These rewrites keep the public Arabic URLs (/خدمات/..., /مناطق/...) working.
const enc = (s) => encodeURIComponent(s)

const nextConfig = {
  typescript: {
    ignoreBuildErrors: true,
  },
  images: {
    unoptimized: true,
  },
  async rewrites() {
    return [
      { source: `/${enc("خدمات")}/:slug`, destination: "/services/:slug" },
      { source: `/${enc("مناطق")}/:slug`, destination: "/areas/:slug" },
      { source: "/خدمات/:slug", destination: "/services/:slug" },
      { source: "/مناطق/:slug", destination: "/areas/:slug" },
    ]
  },
}

export default nextConfig
