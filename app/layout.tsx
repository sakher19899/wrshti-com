import type React from "react"
import type { Metadata, Viewport } from "next"
import { Cairo } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import Script from "next/script"
import "./globals.css"

const cairo = Cairo({
  subsets: ["arabic", "latin"],
  weight: ["400", "600", "700", "800"],
  variable: "--font-cairo",
  display: "swap",
  preload: true,
})

export const metadata: Metadata = {
  title: "ورشتي | ورشة متنقلة في الرياض - صيانة سيارات متنقلة 0505557816",
  description:
    "ورشتي - أفضل ورشة متنقلة في الرياض. كهربائي سيارات متنقل وميكانيكي محترف يصل إليك. فحص كمبيوتر السيارة، تغيير فحمات، مقصات، توضيب قير ومكينة. خدمة صيانة السيارات في المنزل شمال وغرب الرياض. اتصل 0505557816",
  keywords: [
    "ورشتي",
    "wrshti",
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
  authors: [{ name: "ورشتي - ورشة متنقلة الرياض" }],
  creator: "ورشتي",
  publisher: "ورشتي",
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    type: "website",
    locale: "ar_SA",
    url: "https://wrshti.com",
    siteName: "ورشتي - ورشة متنقلة في الرياض",
    title: "ورشتي | ورشة متنقلة في الرياض - صيانة سيارات متنقلة 0505557816",
    description: "ورشتي - أفضل ورشة سيارات متنقلة في الرياض. كهربائي وميكانيكي سيارات متنقل، فحص كمبيوتر، صيانة دورية",
  },
  twitter: {
    card: "summary_large_image",
    title: "ورشتي | ورشة متنقلة في الرياض",
    description: "ورشتي - أفضل خدمة ورشة سيارات متنقلة في الرياض - اتصل 0505557816",
  },
  alternates: {
    canonical: "https://wrshti.com",
  },
  generator: "v0.app",
  icons: {
    icon: "/icon.svg",
    apple: "/apple-icon.jpg",
  },
}

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#1e3a5f",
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
              "@type": "LocalBusiness",
              name: "ورشتي - ورشة متنقلة في الرياض",
              alternateName: ["الهندسة الفاخرة", "Luxury Engineering"],
              hasMap: "https://maps.app.goo.gl/qngm5GyeHxGwkpZe6",
              description:
                "ورشتي - أفضل ورشة سيارات متنقلة في الرياض. كهربائي وميكانيكي سيارات متنقل، فحص كمبيوتر، صيانة دورية",
              telephone: "+966505557816",
              url: "https://wrshti.com",
              address: {
                "@type": "PostalAddress",
                streetAddress: "المركز رقم 4، صناعية المهيلب، حي أم الحمام الشرقي",
                addressLocality: "الرياض",
                addressRegion: "الرياض",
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
                name: "ورشتي - ورشة متنقلة في الرياض",
                telephone: "+966505557816",
              },
              areaServed: "الرياض",
              hasOfferCatalog: {
                "@type": "OfferCatalog",
                name: "خدمات ورشتي المتنقلة",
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
                    text: "تختلف أسعار خدمات ورشتي المتنقلة حسب نوع الخدمة المطلوبة. تبدأ رسوم الكشف من 100 ريال.",
                  },
                },
                {
                  "@type": "Question",
                  name: "هل يوجد كهربائي سيارات متنقل؟",
                  acceptedAnswer: {
                    "@type": "Answer",
                    text: "نعم، لدى ورشتي كهربائي سيارات متنقل بالرياض محترف ومتخصص في جميع أعمال كهرباء السيارات.",
                  },
                },
                {
                  "@type": "Question",
                  name: "هل تقدمون فحص كمبيوتر متنقل؟",
                  acceptedAnswer: {
                    "@type": "Answer",
                    text: "نعم، توفر ورشتي خدمة فحص السيارة بالكمبيوتر في موقعك بأحدث أجهزة الفحص المتطورة.",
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
                { "@type": "ListItem", position: 1, name: "الرئيسية", item: "https://wrshti.com" },
                { "@type": "ListItem", position: 2, name: "خدماتنا", item: "https://wrshti.com/#services" },
                { "@type": "ListItem", position: 3, name: "مناطق الخدمة", item: "https://wrshti.com/#areas" },
                { "@type": "ListItem", position: 4, name: "تواصل معنا", item: "https://wrshti.com/#contact" },
              ],
            }),
          }}
        />
      </head>
      <body className={`${cairo.variable} font-sans antialiased`}>
        {children}
        <Analytics />
      </body>
    </html>
  )
}
