import { northAreas, westAreas } from "@/lib/areas-data"
import { notFound } from "next/navigation"
import type { Metadata } from "next"
import Link from "next/link"
import { Phone, MessageCircle, CheckCircle, MapPin, Building2, ChevronLeft } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { WhatsAppButton } from "@/components/whatsapp-button"
import { services } from "@/lib/services-data"
import { StepsSection, VisitCenterSection, FaqBlock, LinksGrid } from "@/components/page-extras"

// Slugs can arrive encoded once, twice, or not at all depending on the host.
function decodeSlug(slug: string) {
  let s = slug
  for (let i = 0; i < 3; i++) {
    try {
      const d = decodeURIComponent(s)
      if (d === s) break
      s = d
    } catch {
      break
    }
  }
  return s.normalize("NFC")
}

type Props = {
  params: Promise<{ slug: string }>
}

const allAreas = [...northAreas, ...westAreas]

export async function generateStaticParams() {
  return allAreas.map((area) => ({
    slug: area.slug,
  }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const decodedSlug = decodeSlug(slug)
  const area = allAreas.find((a) => a.slug === decodedSlug)

  if (!area) {
    return { title: "المنطقة غير موجودة" }
  }

  return {
    title: `ورشة متنقلة ${area.name} | مركز الهندسة الفاخرة لصيانة السيارات`,
    description: `${area.fullDescription} اتصل الآن 0505557816`,
    keywords: [area.keywords, "ورشة متنقلة", "صيانة سيارات", area.name, "الرياض"],
    openGraph: {
      title: `ورشة متنقلة ${area.name} | مركز الهندسة الفاخرة`,
      description: area.description,
      url: `https://www.wrshti.com/مناطق/${decodedSlug}`,
    },
    alternates: {
      canonical: `https://www.wrshti.com/مناطق/${decodedSlug}`,
    },
  }
}

export default async function AreaPage({ params }: Props) {
  const { slug } = await params
  const decodedSlug = decodeSlug(slug)
  const area = allAreas.find((a) => a.slug === decodedSlug)

  if (!area) {
    notFound()
  }

  const isNorthArea = northAreas.some((a) => a.slug === decodedSlug)
  const otherAreas = (isNorthArea ? northAreas : westAreas).filter((a) => a.slug !== decodedSlug).slice(0, 4)
  const areaIndex = allAreas.findIndex((a) => a.slug === decodedSlug)
  const isMain = "isMain" in area && Boolean(area.isMain)
  const region = isNorthArea ? "شمال الرياض" : "غرب الرياض"
  const serviceLinks = services.map((s) => ({ href: `/خدمات/${s.slug}`, label: s.title }))
  const areaSteps = [
    { title: "اتصل أو راسلنا", desc: `أخبرنا بموقعك في ${area.name} ونوع السيارة والمشكلة.` },
    { title: "نصلك أو تزورنا", desc: `ترسل لك الورشة المتنقلة إلى ${area.name}، أو تحضر السيارة إلى المركز رقم 4.` },
    { title: "فحص وتشخيص", desc: "نفحص السيارة بالكمبيوتر ونوضح لك العطل والتكلفة قبل البدء." },
    { title: "إصلاح وتجربة", desc: "ننفذ الإصلاح ونجرب السيارة معك للتأكد من النتيجة." },
  ]
  const areaFaqs = isMain
    ? [
        {
          q: "أين يقع مركز الهندسة الفاخرة بالضبط؟",
          a: "في المركز رقم 4 بصناعية المهيلب، حي أم الحمام الشرقي في الرياض. افتح الخريطة من زر الاتجاهات في هذه الصفحة.",
        },
        {
          q: "ما أوقات العمل؟",
          a: "يومياً من 9 صباحاً حتى 9 مساءً. يُفضل الاتصال على 0505557816 قبل الحضور.",
        },
        {
          q: "هل يمكنني انتظار السيارة في المركز؟",
          a: "نعم في أغلب الخدمات السريعة مثل الفحص وتغيير الزيت والفحمات، ونخبرك بالمدة المتوقعة مسبقاً.",
        },
      ]
    : [
        {
          q: `هل تصل الورشة المتنقلة إلى ${area.name}؟`,
          a: `نعم، نخدم ${area.name} ضمن أحياء ${region}. اتصل على 0505557816 وأخبرنا بموقعك.`,
        },
        {
          q: `كم يستغرق الوصول إلى ${area.name}؟`,
          a: "نحرص على الوصول بأسرع وقت، والمدة تعتمد على موقعك والزحام وقت الطلب، ونعطيك وقتاً تقريبياً عند الاتصال.",
        },
        {
          q: "هل يمكنني إحضار السيارة إلى المركز بدلاً من ذلك؟",
          a: "نعم، مركزنا في صناعية المهيلب بحي أم الحمام الشرقي، ومجهز برافعات وأجهزة فحص للأعمال التي تحتاج ورشة.",
        },
      ]

  return (
    <>
      <Header />
      <main>
        {/* Hero Section */}
        <section className="relative py-12 sm:py-16 md:py-20 overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-b from-[#111413] via-[#1d2421] to-[#111413]">
            <div className="absolute top-0 right-0 w-[300px] sm:w-[400px] md:w-[500px] h-[300px] sm:h-[400px] md:h-[500px] bg-[#17a673]/20 rounded-full blur-[80px] sm:blur-[100px] md:blur-[120px]" />
            <div className="absolute bottom-0 left-0 w-[250px] sm:w-[300px] md:w-[400px] h-[250px] sm:h-[300px] md:h-[400px] bg-amber-500/20 rounded-full blur-[60px] sm:blur-[80px] md:blur-[100px]" />
          </div>

          <div className="container mx-auto px-4 sm:px-6 relative">
            {/* Breadcrumb */}
            <nav className="flex items-center gap-2 text-xs sm:text-sm text-white/60 mb-6 sm:mb-8">
              <Link href="/" className="hover:text-[#17a673] transition-colors">
                الرئيسية
              </Link>
              <ChevronLeft className="h-3 w-3 sm:h-4 sm:w-4" />
              <Link href="/#areas" className="hover:text-[#17a673] transition-colors">
                مناطق الخدمة
              </Link>
              <ChevronLeft className="h-3 w-3 sm:h-4 sm:w-4" />
              <span className="text-[#17a673]">{area.name}</span>
            </nav>

            <div className="max-w-4xl mx-auto text-center">
              <div className="inline-flex items-center gap-2 bg-[#17a673]/20 text-[#17a673] px-3 sm:px-4 py-1.5 sm:py-2 rounded-full text-xs sm:text-sm font-semibold mb-4 sm:mb-6">
                <MapPin className="h-3 w-3 sm:h-4 sm:w-4" />
                {isNorthArea ? "شمال الرياض" : "غرب الرياض"}
                {"isMain" in area && Boolean(area.isMain) && (
                  <span className="bg-amber-500 text-white text-[10px] sm:text-xs px-2 py-0.5 rounded-full mr-2">
                    موقعنا الرئيسي
                  </span>
                )}
              </div>
              <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-black text-white mb-4 sm:mb-6 leading-tight">
                ورشة متنقلة في
                <span className="block text-[#17a673] mt-2">{area.name}</span>
              </h1>
              <p className="text-sm sm:text-base md:text-lg text-white/80 leading-relaxed mb-6 sm:mb-8 max-w-3xl mx-auto px-2">
                {area.fullDescription}
              </p>
              <div className="flex flex-wrap justify-center gap-3 sm:gap-4">
                <a href="tel:0505557816">
                  <Button
                    size="lg"
                    className="bg-gradient-to-l from-[#17a673] to-[#0b6e4a] text-white font-bold rounded-xl shadow-lg shadow-[#17a673]/30 text-sm sm:text-base"
                  >
                    <Phone className="h-4 w-4 sm:h-5 sm:w-5 ml-2" />
                    اتصل الآن
                  </Button>
                </a>
                <a href="https://wa.me/966505557816" target="_blank" rel="noopener noreferrer">
                  <Button
                    size="lg"
                    variant="outline"
                    className="border-2 border-green-500 text-green-500 hover:bg-green-500 hover:text-white font-bold rounded-xl bg-transparent text-sm sm:text-base"
                  >
                    <MessageCircle className="h-4 w-4 sm:h-5 sm:w-5 ml-2" />
                    واتساب
                  </Button>
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* Services in Area */}
        <section className="py-12 sm:py-16 md:py-20 bg-white">
          <div className="container mx-auto px-4 sm:px-6">
            <h2 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-bold text-center text-[#111413] mb-8 sm:mb-10 md:mb-12">
              خدماتنا المتوفرة في <span className="text-[#0b6e4a]">{area.name}</span>
            </h2>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5 md:gap-6 max-w-4xl mx-auto">
              {area.services.map((service, index) => (
                <div
                  key={index}
                  className="bg-slate-50 border border-slate-200 rounded-xl sm:rounded-2xl p-4 sm:p-5 md:p-6 hover:shadow-lg hover:border-[#17a673] transition-all duration-300"
                >
                  <div className="flex items-center gap-3 sm:gap-4">
                    <div className="bg-gradient-to-l from-[#17a673] to-[#0b6e4a] p-2 sm:p-3 rounded-lg sm:rounded-xl flex-shrink-0">
                      <CheckCircle className="h-4 w-4 sm:h-5 sm:w-5 md:h-6 md:w-6 text-white" />
                    </div>
                    <span className="font-bold text-sm sm:text-base md:text-lg text-[#111413]">{service}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <StepsSection title={`كيف نخدمك في ${area.name}؟`} steps={areaSteps} />

        <VisitCenterSection
          photoIndex={areaIndex}
          heading={isMain ? "مقرنا في أم الحمام الشرقي" : `قريبون من ${area.name}`}
          text={
            isMain
              ? "زورونا في مركز الهندسة الفاخرة لصيانة السيارات: صالة صيانة مجهزة بالرافعات وأجهزة فحص الكمبيوتر لكل أنواع السيارات."
              : `مركزنا في صناعية المهيلب بأم الحمام الشرقي، ومنه تنطلق الورشة المتنقلة إلى ${area.name} وباقي أحياء ${region}. للأعمال الكبيرة يمكنك إحضار سيارتك إلى المركز.`
          }
        />

        <LinksGrid title={`جميع خدماتنا لسكان ${area.name}`} links={serviceLinks} tone="slate" />

        <FaqBlock title={`أسئلة شائعة - ${area.name}`} items={areaFaqs} />

        {/* CTA Section */}
        <section className="py-12 sm:py-16 md:py-20 relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-l from-[#17a673] to-[#0b6e4a]" />
          <div className="container mx-auto px-4 sm:px-6 relative text-center">
            <h2 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-bold text-white mb-4 sm:mb-6">
              تحتاج ورشة متنقلة في {area.name}؟
            </h2>
            <p className="text-sm sm:text-base md:text-lg lg:text-xl text-white/90 mb-6 sm:mb-8 max-w-2xl mx-auto px-2">
              فريقنا جاهز للوصول إليك في {area.name}. اتصل الآن واحصل على أفضل خدمة صيانة سيارات متنقلة!
            </p>
            <div className="flex flex-wrap justify-center gap-3 sm:gap-4">
              <a href="tel:0505557816">
                <Button
                  size="lg"
                  className="bg-white text-[#0b6e4a] hover:bg-slate-100 font-bold rounded-xl px-4 sm:px-6 md:px-8 text-sm sm:text-base"
                >
                  <Phone className="h-4 w-4 sm:h-5 sm:w-5 ml-2" />
                  0505557816
                </Button>
              </a>
              <a href="https://wa.me/966505557816" target="_blank" rel="noopener noreferrer">
                <Button
                  size="lg"
                  className="bg-green-500 text-white hover:bg-green-600 font-bold rounded-xl px-4 sm:px-6 md:px-8 text-sm sm:text-base"
                >
                  <MessageCircle className="h-4 w-4 sm:h-5 sm:w-5 ml-2" />
                  واتساب الآن
                </Button>
              </a>
            </div>
          </div>
        </section>

        {/* Other Areas */}
        <section className="py-12 sm:py-16 md:py-20 bg-slate-50">
          <div className="container mx-auto px-4 sm:px-6">
            <h2 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-bold text-center text-[#111413] mb-8 sm:mb-10 md:mb-12">
              مناطق أخرى نخدمها في {isNorthArea ? "شمال" : "غرب"} الرياض
            </h2>
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 md:gap-6">
              {otherAreas.map((a, index) => (
                <Link
                  key={index}
                  href={`/مناطق/${a.slug}`}
                  className="bg-white border border-slate-200 rounded-xl sm:rounded-2xl p-4 sm:p-5 md:p-6 hover:shadow-lg hover:border-[#17a673] transition-all duration-300 group"
                >
                  <div className="bg-slate-100 group-hover:bg-gradient-to-l group-hover:from-[#17a673] group-hover:to-[#0b6e4a] p-2 sm:p-3 rounded-lg sm:rounded-xl w-fit mb-3 sm:mb-4 transition-all duration-300">
                    <Building2 className="h-4 w-4 sm:h-5 sm:w-5 md:h-6 md:w-6 text-[#0b6e4a] group-hover:text-white transition-colors" />
                  </div>
                  <h3 className="font-bold text-sm sm:text-base md:text-lg text-[#111413] mb-1 sm:mb-2">{a.name}</h3>
                  <p className="text-xs sm:text-sm text-slate-500">{a.keywords}</p>
                </Link>
              ))}
            </div>
            <div className="text-center mt-8 sm:mt-10">
              <Link href="/#areas">
                <Button
                  variant="outline"
                  className="border-2 border-[#0b6e4a] text-[#0b6e4a] hover:bg-[#0b6e4a] hover:text-white font-bold rounded-xl bg-transparent text-sm sm:text-base"
                >
                  عرض جميع المناطق
                </Button>
              </Link>
            </div>
          </div>
        </section>
      </main>
      <Footer />
      <WhatsAppButton />
    </>
  )
}
