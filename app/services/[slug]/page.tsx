import { services } from "@/lib/services-data"
import { notFound } from "next/navigation"
import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"
import { Phone, MessageCircle, CheckCircle, ChevronLeft } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { WhatsAppButton } from "@/components/whatsapp-button"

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

export async function generateStaticParams() {
  return services.map((service) => ({
    slug: service.slug,
  }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const decodedSlug = decodeSlug(slug)
  const service = services.find((s) => s.slug === decodedSlug)

  if (!service) {
    return { title: "الخدمة غير موجودة" }
  }

  return {
    title: `${service.title} | ورشتي - ورشة متنقلة في الرياض`,
    description: `${service.fullDesc} اتصل الآن 0505557816`,
    keywords: service.keywords,
    openGraph: {
      title: `${service.title} | ورشتي`,
      description: service.shortDesc,
      url: `https://wrshti.com/خدمات/${decodedSlug}`,
    },
    alternates: {
      canonical: `https://wrshti.com/خدمات/${decodedSlug}`,
    },
  }
}

export default async function ServicePage({ params }: Props) {
  const { slug } = await params
  const decodedSlug = decodeSlug(slug)
  const service = services.find((s) => s.slug === decodedSlug)

  if (!service) {
    notFound()
  }

  const otherServices = services.filter((s) => s.slug !== decodedSlug).slice(0, 4)

  return (
    <>
      <Header />
      <main className="pt-32">
        {/* Hero Section */}
        <section className="relative py-12 sm:py-16 md:py-20 overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-b from-[#0f172a] via-[#1e293b] to-[#0f172a]">
            <div className="absolute top-0 right-0 w-[300px] sm:w-[400px] md:w-[500px] h-[300px] sm:h-[400px] md:h-[500px] bg-[#00b4d8]/20 rounded-full blur-[80px] sm:blur-[100px] md:blur-[120px]" />
            <div className="absolute bottom-0 left-0 w-[250px] sm:w-[300px] md:w-[400px] h-[250px] sm:h-[300px] md:h-[400px] bg-[#0077b6]/20 rounded-full blur-[60px] sm:blur-[80px] md:blur-[100px]" />
          </div>

          <div className="container mx-auto px-4 sm:px-6 relative">
            {/* Breadcrumb */}
            <nav className="flex items-center gap-2 text-xs sm:text-sm text-white/60 mb-6 sm:mb-8">
              <Link href="/" className="hover:text-[#00b4d8] transition-colors">
                الرئيسية
              </Link>
              <ChevronLeft className="h-3 w-3 sm:h-4 sm:w-4" />
              <Link href="/#services" className="hover:text-[#00b4d8] transition-colors">
                خدماتنا
              </Link>
              <ChevronLeft className="h-3 w-3 sm:h-4 sm:w-4" />
              <span className="text-[#00b4d8]">{service.title}</span>
            </nav>

            <div className="grid lg:grid-cols-2 gap-8 sm:gap-10 lg:gap-12 items-center">
              <div>
                <div className="inline-flex items-center gap-2 bg-[#00b4d8]/20 text-[#00b4d8] px-3 sm:px-4 py-1.5 sm:py-2 rounded-full text-xs sm:text-sm font-semibold mb-4 sm:mb-6">
                  <service.icon className="h-3 w-3 sm:h-4 sm:w-4" />
                  خدمة متنقلة
                </div>
                <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-black text-white mb-4 sm:mb-6 leading-tight">
                  {service.title}
                  <span className="block text-lg sm:text-xl md:text-2xl lg:text-3xl font-semibold text-[#00b4d8] mt-2">
                    في الرياض
                  </span>
                </h1>
                <p className="text-sm sm:text-base md:text-lg text-white/80 leading-relaxed mb-6 sm:mb-8">
                  {service.fullDesc}
                </p>
                <div className="flex flex-wrap gap-3 sm:gap-4">
                  <a href="tel:0505557816">
                    <Button
                      size="lg"
                      className="bg-gradient-to-l from-[#00b4d8] to-[#0077b6] text-white font-bold rounded-xl shadow-lg shadow-[#00b4d8]/30 text-sm sm:text-base"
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
              <div className="relative">
                <div className="absolute inset-0 bg-gradient-to-l from-[#00b4d8]/30 to-[#0077b6]/30 rounded-2xl sm:rounded-3xl blur-xl" />
                <div className="relative rounded-2xl sm:rounded-3xl overflow-hidden shadow-2xl">
                  <Image
                    src={service.image || "/placeholder.svg"}
                    alt={service.title}
                    width={600}
                    height={400}
                    className="w-full h-[250px] sm:h-[300px] md:h-[350px] lg:h-[400px] object-cover"
                    priority
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section className="py-12 sm:py-16 md:py-20 bg-white">
          <div className="container mx-auto px-4 sm:px-6">
            <h2 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-bold text-center text-[#0f172a] mb-8 sm:mb-10 md:mb-12">
              مميزات خدمة <span className="text-[#0077b6]">{service.title}</span>
            </h2>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5 md:gap-6">
              {service.features.map((feature, index) => (
                <div
                  key={index}
                  className="bg-slate-50 border border-slate-200 rounded-xl sm:rounded-2xl p-4 sm:p-5 md:p-6 hover:shadow-lg hover:border-[#00b4d8] transition-all duration-300"
                >
                  <div className="flex items-center gap-3 sm:gap-4">
                    <div className="bg-gradient-to-l from-[#00b4d8] to-[#0077b6] p-2 sm:p-3 rounded-lg sm:rounded-xl flex-shrink-0">
                      <CheckCircle className="h-4 w-4 sm:h-5 sm:w-5 md:h-6 md:w-6 text-white" />
                    </div>
                    <span className="font-bold text-sm sm:text-base md:text-lg text-[#0f172a]">{feature}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-12 sm:py-16 md:py-20 relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-l from-[#00b4d8] to-[#0077b6]" />
          <div className="container mx-auto px-4 sm:px-6 relative text-center">
            <h2 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-bold text-white mb-4 sm:mb-6">
              تحتاج خدمة {service.title}؟
            </h2>
            <p className="text-sm sm:text-base md:text-lg lg:text-xl text-white/90 mb-6 sm:mb-8 max-w-2xl mx-auto px-2">
              فريقنا جاهز للوصول إليك في أي مكان بالرياض. اتصل الآن واحصل على الخدمة في موقعك!
            </p>
            <div className="flex flex-wrap justify-center gap-3 sm:gap-4">
              <a href="tel:0505557816">
                <Button
                  size="lg"
                  className="bg-white text-[#0077b6] hover:bg-slate-100 font-bold rounded-xl px-4 sm:px-6 md:px-8 text-sm sm:text-base"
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

        {/* Other Services */}
        <section className="py-12 sm:py-16 md:py-20 bg-slate-50">
          <div className="container mx-auto px-4 sm:px-6">
            <h2 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-bold text-center text-[#0f172a] mb-8 sm:mb-10 md:mb-12">
              خدمات أخرى قد تهمك
            </h2>
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 md:gap-6">
              {otherServices.map((s, index) => (
                <Link
                  key={index}
                  href={`/خدمات/${s.slug}`}
                  className="bg-white border border-slate-200 rounded-xl sm:rounded-2xl p-4 sm:p-5 md:p-6 hover:shadow-lg hover:border-[#00b4d8] transition-all duration-300 group"
                >
                  <div className="bg-slate-100 group-hover:bg-gradient-to-l group-hover:from-[#00b4d8] group-hover:to-[#0077b6] p-2 sm:p-3 rounded-lg sm:rounded-xl w-fit mb-3 sm:mb-4 transition-all duration-300">
                    <s.icon className="h-4 w-4 sm:h-5 sm:w-5 md:h-6 md:w-6 text-[#0077b6] group-hover:text-white transition-colors" />
                  </div>
                  <h3 className="font-bold text-sm sm:text-base md:text-lg text-[#0f172a] mb-1 sm:mb-2">{s.title}</h3>
                  <p className="text-xs sm:text-sm text-slate-500 line-clamp-2">{s.shortDesc}</p>
                </Link>
              ))}
            </div>
            <div className="text-center mt-8 sm:mt-10">
              <Link href="/#services">
                <Button
                  variant="outline"
                  className="border-2 border-[#0077b6] text-[#0077b6] hover:bg-[#0077b6] hover:text-white font-bold rounded-xl bg-transparent text-sm sm:text-base"
                >
                  عرض جميع الخدمات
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
