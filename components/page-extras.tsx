import Image from "next/image"
import Link from "next/link"
import { AlertTriangle, MapPin, Clock, Phone, Navigation, ChevronDown, ArrowLeft } from "lucide-react"

const MAP_URL = "https://maps.app.goo.gl/k3i1XvGZmLywMFH56"

const centerPhotos = [
  {
    src: "/images/luxury-engineering-center-service-bays.webp",
    alt: "صالة الصيانة والرافعات في مركز الهندسة الفاخرة لصيانة السيارات",
    w: 900,
    h: 675,
  },
  {
    src: "/images/luxury-engineering-center-front-night.webp",
    alt: "واجهة مركز الهندسة الفاخرة لصيانة السيارات ليلاً - المركز رقم 4",
    w: 900,
    h: 750,
  },
  {
    src: "/images/luxury-engineering-center-front-day.webp",
    alt: "واجهة مركز الهندسة الفاخرة لصيانة السيارات - صناعية المهيلب",
    w: 900,
    h: 750,
  },
]

export function SignsSection({ title, signs }: { title: string; signs: string[] }) {
  if (!signs?.length) return null
  return (
    <section className="py-12 sm:py-16 bg-slate-50">
      <div className="container mx-auto px-4 sm:px-6">
        <h2 className="text-xl sm:text-2xl md:text-3xl font-bold text-center text-[#111413] mb-8 sm:mb-10">{title}</h2>
        <div className="grid sm:grid-cols-2 gap-3 sm:gap-4 max-w-4xl mx-auto">
          {signs.map((s, i) => (
            <div key={i} className="flex items-center gap-3 bg-white border border-slate-200 rounded-xl p-4">
              <div className="bg-[#e8b220]/15 p-2 rounded-lg flex-shrink-0">
                <AlertTriangle className="h-5 w-5 text-[#c98a00]" />
              </div>
              <span className="text-sm sm:text-base font-semibold text-[#111413]">{s}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export function StepsSection({ title, steps }: { title: string; steps: { title: string; desc: string }[] }) {
  return (
    <section className="py-12 sm:py-16 bg-white">
      <div className="container mx-auto px-4 sm:px-6">
        <h2 className="text-xl sm:text-2xl md:text-3xl font-bold text-center text-[#111413] mb-8 sm:mb-10">{title}</h2>
        <ol className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {steps.map((s, i) => (
            <li key={i} className="relative bg-slate-50 border border-slate-200 rounded-2xl p-5 sm:p-6">
              <span className="absolute -top-4 right-5 w-9 h-9 rounded-full bg-gradient-to-l from-[#17a673] to-[#0b6e4a] text-white font-black flex items-center justify-center shadow-lg">
                {i + 1}
              </span>
              <h3 className="font-bold text-base sm:text-lg text-[#111413] mt-3 mb-2">{s.title}</h3>
              <p className="text-sm text-slate-600 leading-relaxed">{s.desc}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}

export function VisitCenterSection({ heading, text, photoIndex = 0 }: { heading: string; text: string; photoIndex?: number }) {
  const photo = centerPhotos[Math.abs(photoIndex) % centerPhotos.length]
  return (
    <section className="py-12 sm:py-16 md:py-20 bg-[#111413] relative overflow-hidden">
      <div className="absolute top-0 left-0 w-[400px] h-[400px] bg-[#17a673]/15 rounded-full blur-[110px]" />
      <div className="container mx-auto px-4 sm:px-6 relative">
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center [&>*]:min-w-0">
          <div className="relative rounded-2xl sm:rounded-3xl overflow-hidden border-2 border-white/10 shadow-2xl">
            <Image
              src={photo.src}
              alt={photo.alt}
              width={photo.w}
              height={photo.h}
              className="w-full h-auto object-cover"
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
          </div>
          <div>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-black text-white mb-4 leading-tight">{heading}</h2>
            <p className="text-white/75 text-sm sm:text-base md:text-lg leading-relaxed mb-6">{text}</p>
            <ul className="space-y-3 mb-8 text-white/85 text-sm sm:text-base">
              <li className="flex items-start gap-3">
                <MapPin className="h-5 w-5 text-[#e8b220] mt-0.5 flex-shrink-0" />
                المركز رقم 4 - صناعية المهيلب، حي أم الحمام الشرقي، الرياض
              </li>
              <li className="flex items-start gap-3">
                <Clock className="h-5 w-5 text-[#e8b220] mt-0.5 flex-shrink-0" />
                يومياً من 9 صباحاً حتى 9 مساءً
              </li>
            </ul>
            <div className="flex flex-col sm:flex-row gap-3">
              <a
                href={MAP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 bg-gradient-to-l from-[#f0c040] via-[#e8b220] to-[#c98a00] text-[#111413] font-black px-6 py-3.5 rounded-xl hover:opacity-90 transition-opacity"
              >
                <Navigation className="h-5 w-5" />
                الاتجاهات في خرائط جوجل
              </a>
              <a
                href="tel:0505557816"
                className="inline-flex items-center justify-center gap-2 border-2 border-[#17a673] text-white font-bold px-6 py-3.5 rounded-xl hover:bg-[#17a673]/15 transition-colors"
              >
                <Phone className="h-5 w-5" />
                0505557816
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export function FaqBlock({ title, items }: { title: string; items: { q: string; a: string }[] }) {
  if (!items?.length) return null
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  }
  return (
    <section className="py-12 sm:py-16 bg-slate-50">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <div className="container mx-auto px-4 sm:px-6 max-w-3xl">
        <h2 className="text-xl sm:text-2xl md:text-3xl font-bold text-center text-[#111413] mb-8 sm:mb-10">{title}</h2>
        <div className="space-y-3">
          {items.map((f, i) => (
            <details
              key={i}
              className="group bg-white border border-slate-200 rounded-2xl open:border-[#17a673] open:shadow-lg transition-all"
              open={i === 0}
            >
              <summary className="flex items-center justify-between gap-4 cursor-pointer list-none p-4 sm:p-5 font-bold text-sm sm:text-base text-[#111413] [&::-webkit-details-marker]:hidden">
                {f.q}
                <ChevronDown className="h-5 w-5 text-[#0b6e4a] flex-shrink-0 transition-transform group-open:rotate-180" />
              </summary>
              <p className="px-4 sm:px-5 pb-5 text-sm sm:text-base text-slate-600 leading-relaxed">{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  )
}

export function LinksGrid({
  title,
  links,
  tone = "white",
}: {
  title: string
  links: { href: string; label: string }[]
  tone?: "white" | "slate"
}) {
  return (
    <section className={`py-12 sm:py-16 ${tone === "white" ? "bg-white" : "bg-slate-50"}`}>
      <div className="container mx-auto px-4 sm:px-6">
        <h2 className="text-xl sm:text-2xl md:text-3xl font-bold text-center text-[#111413] mb-8 sm:mb-10">{title}</h2>
        <div className="flex flex-wrap justify-center gap-2 sm:gap-3 max-w-5xl mx-auto">
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className="group inline-flex items-center gap-1.5 text-sm sm:text-base text-[#111413] bg-white border border-slate-200 hover:border-[#17a673] hover:text-[#0b6e4a] px-4 py-2 rounded-full transition-colors"
            >
              {l.label}
              <ArrowLeft className="h-3.5 w-3.5 opacity-50 group-hover:opacity-100" />
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
