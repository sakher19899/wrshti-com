/** @type {import('next').NextConfig} */
// The service/area pages live in ASCII folders (app/services, app/areas) because
// Next.js fails to prerender routes whose folder names are Arabic.
// These rewrites keep the public Arabic URLs (/خدمات/..., /مناطق/...) working.
const enc = (s) => encodeURIComponent(s)

const nextConfig = {
  output: 'export',
  trailingSlash: false,
  typescript: {
    ignoreBuildErrors: true,
  },
  images: {
    unoptimized: true,
  },
  
}

export default nextConfig
