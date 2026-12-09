import type React from "react"
import type { Metadata, Viewport } from "next"
import { Cairo } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import Script from "next/script"
import { ContactTracking } from "@/components/contact-tracking"
import "./globals.css"

const cairo = Cairo({
  subsets: ["arabic", "latin"],
  weight: ["400", "600", "700", "800"],
  variable: "--font-cairo",
  display: "swap",
  preload: true,
})

export const metadata: Metadata = {
  metadataBase: new URL("https://www.wrshti.com"),
  title: "مركز الهندسة الفاخرة لصيانة السيارات | ورشة متنقلة في الرياض 0505557816",
  description:
    "مركز الهندسة الفاخرة لصيانة السيارات - أم الحمام الشرقي، الرياض. ورشة متنقلة كهربائي سيارات متنقل وميكانيكي محترف يصل إليك. فحص كمبيوتر السيارة، تغيير فحمات، مقصات، توضيب قير ومكينة. خدمة صيانة السيارات في المنزل شمال وغرب الرياض. اتصل 0505557816",
  keywords: [
    "مركز الهندسة الفاخرة",
    "الهندسة الفاخرة لصيانة السيارات",
    "ورشتي",
    "wrshti",
    "ورشة صناعية المهيلب",
    "صيانة سيارات أم الحمام",
    "ورشة متنقلة في الرياض",
    "ورشة متنقلة الرياض",
    "ورشة سيارات متنقلة",
    "كهربائي سيارات متنقل",
    "كهربائي سيارات متنقل بالرياض",
    "صيانة سيارات متنقلة",
    "خدمة صيانة السيارات في المنزل",
    "فحص كمبيوتر السيارة",
    "ميكانيكي متنقل",
    "اقرب ورشة سيارات من موقعي",
  ],
  authors: [{ name: "مركز الهندسة الفاخرة لصيانة السيارات" }],
  creator: "مركز الهندسة الفاخرة لصيانة السيارات",
  publisher: "مركز الهندسة الفاخرة لصيانة السيارات",
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    type: "website",
    locale: "ar_SA",
    url: "https://www.wrshti.com",
    siteName: "مركز الهندسة الفاخرة لصيانة السيارات",
    title: "مركز الهندسة الفاخرة لصيانة السيارات | ورشة متنقلة في الرياض",
    description: "فحص كمبيوتر، ميكانيكا وكهرباء السيارات - المركز رقم 4، صناعية المهيلب، أم الحمام الشرقي. اتصل 0505557816",
    images: [{ url: "/og-image.jpg", width: 1200, height: 630, alt: "مركز الهندسة الفاخرة لصيانة السيارات - المركز رقم 4" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "مركز الهندسة الفاخرة لصيانة السيارات",
    description: "فحص كمبيوتر، ميكانيكا وكهرباء السيارات في الرياض - اتصل 0505557816",
    images: ["/og-image.jpg"],
  },
  alternates: {
    canonical: "https://www.wrshti.com",
  },
  generator: "v0.app",
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/icon.svg", type: "image/svg+xml" },
      { url: "/icon-32x32.png", sizes: "32x32", type: "image/png" },
    ],
    apple: [{ url: "/apple-icon.png", sizes: "180x180" }],
  },
  manifest: "/site.webmanifest",
}

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#111413",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="ar" dir="rtl">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link rel="dns-prefetch" href="https://wa.me" />
        <Script src="https://www.googletagmanager.com/gtag/js?id=AW-17797800521" strategy="afterInteractive" />
        <Script id="google-analytics" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'AW-17797800521');
          `}
        </Script>
        {/* End Google Ads/Analytics tracking */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "AutoRepair",
              name: "مركز الهندسة الفاخرة لصيانة السيارات",
              alternateName: ["الهندسة الفاخرة", "Luxury Engineering", "ورشتي"],
              image: "https://www.wrshti.com/og-image.jpg",
              logo: "https://www.wrshti.com/icon-512.png",
              geo: { "@type": "GeoCoordinates", latitude: 24.6995167, longitude: 46.6548495 },
              hasMap: "https://maps.app.goo.gl/k3i1XvGZmLywMFH56",
              sameAs: ["https://maps.app.goo.gl/k3i1XvGZmLywMFH56"],
              description:
                "مركز الهندسة الفاخرة لصيانة السيارات في أم الحمام الشرقي بالرياض: فحص كمبيوتر، ميكانيكا وكهرباء السيارات، مع خدمة ورشة متنقلة.",
              telephone: "+966505557816",
              url: "https://www.wrshti.com",
              address: {
                "@type": "PostalAddress",
                streetAddress: "المركز رقم 4، صناعية المهيلب، حي أم الحمام الشرقي",
                addressLocality: "الرياض",
                addressRegion: "الرياض",
                postalCode: "12326",
                addressCountry: "SA",
              },
              areaServed: [
                { "@type": "City", name: "الرياض" },
                { "@type": "Place", name: "شمال الرياض" },
                { "@type": "Place", name: "غرب الرياض" },
              ],
              serviceArea: {
                "@type": "GeoCircle",
                geoMidpoint: {
                  "@type": "GeoCoordinates",
                  latitude: 24.7136,
                  longitude: 46.6753,
                },
                geoRadius: "50000",
              },
              priceRange: "$$",
              openingHoursSpecification: {
                "@type": "OpeningHoursSpecification",
                dayOfWeek: ["Saturday", "Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
                opens: "09:00",
                closes: "21:00",
              },
            }),
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Service",
              serviceType: "صيانة سيارات متنقلة",
              provider: {
                "@type": "LocalBusiness",
                name: "مركز الهندسة الفاخرة لصيانة السيارات",
                telephone: "+966505557816",
              },
              areaServed: "الرياض",
              hasOfferCatalog: {
                "@type": "OfferCatalog",
                name: "خدمات مركز الهندسة الفاخرة",
                itemListElement: [
                  { "@type": "Offer", itemOffered: { "@type": "Service", name: "كهربائي سيارات متنقل" } },
                  { "@type": "Offer", itemOffered: { "@type": "Service", name: "ميكانيكي سيارات متنقل" } },
                  { "@type": "Offer", itemOffered: { "@type": "Service", name: "فحص كمبيوتر السيارة" } },
                  { "@type": "Offer", itemOffered: { "@type": "Service", name: "صيانة دورية" } },
                ],
              },
            }),
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "FAQPage",
              mainEntity: [
                {
                  "@type": "Question",
                  name: "كم سعر الورشة المتنقلة في الرياض؟",
                  acceptedAnswer: {
                    "@type": "Answer",
                    text: "تختلف أسعار خدمات مركز الهندسة الفاخرة حسب نوع الخدمة المطلوبة. تبدأ رسوم الكشف من 100 ريال.",
                  },
                },
                {
                  "@type": "Question",
                  name: "هل يوجد كهربائي سيارات متنقل؟",
                  acceptedAnswer: {
                    "@type": "Answer",
                    text: "نعم، لدى مركز الهندسة الفاخرة كهربائي سيارات متنقل بالرياض محترف ومتخصص في جميع أعمال كهرباء السيارات.",
                  },
                },
                {
                  "@type": "Question",
                  name: "هل تقدمون فحص كمبيوتر متنقل؟",
                  acceptedAnswer: {
                    "@type": "Answer",
                    text: "نعم، يوفر مركز الهندسة الفاخرة خدمة فحص السيارة بالكمبيوتر في موقعك بأحدث أجهزة الفحص المتطورة.",
                  },
                },
              ],
            }),
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "BreadcrumbList",
              itemListElement: [
                { "@type": "ListItem", position: 1, name: "الرئيسية", item: "https://www.wrshti.com" },
                { "@type": "ListItem", position: 2, name: "خدماتنا", item: "https://www.wrshti.com/#services" },
                { "@type": "ListItem", position: 3, name: "مناطق الخدمة", item: "https://www.wrshti.com/#areas" },
                { "@type": "ListItem", position: 4, name: "تواصل معنا", item: "https://www.wrshti.com/#contact" },
              ],
            }),
          }}
        />
      </head>
      <body className={`${cairo.variable} font-sans antialiased`}>
        {children}
        <ContactTracking />
        <Analytics />
      </body>
    </html>
  )
}
