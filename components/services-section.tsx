import {
  Zap,
  Settings,
  Monitor,
  Wrench,
  Car,
  Gauge,
  PaintBucket,
  CircleDot,
  Cog,
  Battery,
  Disc,
  Shield,
  ArrowLeft,
} from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import Image from "next/image"
import Link from "next/link"

const services = [
  {
    slug: "ميكانيكي-متنقل",
    icon: Settings,
    title: "ميكانيكي متنقل",
    description: "خدمة ميكانيكي سيارات متنقل محترف لجميع أعمال الصيانة الميكانيكية في موقعك",
    image: "/images/d8-b5-d9-8a-d8-a7-d9-86-d8-a9-20-d8-b3-d9-8a-d8-a7-d8-b1-d8-a7-d8-aa-20-282-29.jpg",
  },
  {
    slug: "كهربائي-سيارات-متنقل",
    icon: Zap,
    title: "كهربائي سيارات متنقل",
    description: "كهربائي سيارات متنقل بالرياض متخصص في إصلاح كهرباء السيارات وتشخيص الأعطال الكهربائية",
    image: "/images/4e5331f6df4bf97b702554fc9665cfe7-1536x1024.jpg",
  },
  {
    slug: "كهربائي-سيارات-فلبيني",
    icon: Battery,
    title: "كهربائي سيارات فلبيني",
    description: "فنيين فلبينيين محترفين متخصصين في كهرباء السيارات بخبرة عالية وأسعار مناسبة",
    image:
      "/images/d8-b5-d9-8a-d8-a7-d9-86-d8-a9-20-d8-b3-d9-8a-d8-a7-d8-b1-d8-a7-d8-aa-20-d8-b5-d9-8a-d9-86-d9-8a-d9-87.jpg",
  },
  {
    slug: "فحص-كمبيوتر-السيارة",
    icon: Monitor,
    title: "فحص كمبيوتر السيارة",
    description: "فحص السيارة بالكمبيوتر بأحدث أجهزة الفحص لتشخيص جميع الأعطال بدقة عالية",
    image: "/images/d8-b5-d9-8a-d8-a7-d9-86-d8-a9-20-d8-b3-d9-8a-d8-a7-d8-b1-d8-a7-d8-aa-20-284-29.jpg",
  },
  {
    slug: "صيانة-سيارات-في-المنزل",
    icon: Car,
    title: "خدمة صيانة السيارات في المنزل",
    description: "صيانة سيارات متنقلة شاملة تصل إليك في منزلك أو موقعك لتوفير وقتك وجهدك",
    image: "/images/d8-b5-d9-8a-d8-a7-d9-86-d8-a9-20-d8-b3-d9-8a-d8-a7-d8-b1-d8-a7-d8-aa.jpg",
  },
  {
    slug: "تغيير-مقصات",
    icon: CircleDot,
    title: "تغيير مقصات",
    description: "خدمة تغيير مقصات السيارة بقطع غيار أصلية وضمان على العمل",
    image: "/images/d8-b5-d9-8a-d8-a7-d9-86-d8-a9-20-d8-af-d9-88-d8-ac-20-d8-ad-d8-af-d9-8a-d8-ab-20-281-29.jpg",
  },
  {
    slug: "تغيير-فحمات",
    icon: Disc,
    title: "تغيير فحمات",
    description: "تغيير فحمات الفرامل بأجود الأنواع لضمان سلامتك على الطريق",
    image: "/images/d8-b5-d9-8a-d8-a7-d9-86-d8-a9-20-d8-b3-d9-8a-d8-a7-d8-b1-d8-a7-d8-aa-20-283-29.jpg",
  },
  {
    slug: "تصليح-مساعدات",
    icon: Gauge,
    title: "تصليح مساعدات",
    description: "إصلاح واستبدال مساعدات السيارة لراحة قيادة مثالية",
    image: "/images/d8-b5-d9-8a-d8-a7-d9-86-d8-a9-20-d8-b3-d9-8a-d8-a7-d8-b1-d8-a7-d8-aa-20-286-29.jpg",
  },
  {
    slug: "توضيب-مكينة",
    icon: Cog,
    title: "توضيب مكينة",
    description: "خدمة توضيب مكينة احترافية بأيدي فنيين متخصصين وقطع غيار عالية الجودة",
    image: "/images/d8-b5-d9-8a-d8-a7-d9-86-d8-a9-20-d8-b3-d9-8a-d8-a7-d8-b1-d8-a7-d8-aa-20-281-29.jpg",
  },
  {
    slug: "توضيب-قير",
    icon: Wrench,
    title: "توضيب قير",
    description: "توضيب قير أوتوماتيك وعادي بضمان على الأداء والجودة",
    image: "/images/d8-b5-d9-8a-d8-a7-d9-86-d8-a9-20-d8-b3-d9-8a-d8-a7-d8-b1-d8-a7-d8-aa-20-282-29.jpg",
  },
  {
    slug: "سمكرة-ودهان",
    icon: PaintBucket,
    title: "سمكرة ودهان",
    description: "خدمات سمكرة ودهان احترافية لإصلاح جميع أضرار الهيكل الخارجي",
    image: "/images/d8-b5-d9-8a-d8-a7-d9-86-d8-a9-20-d8-b3-d9-8a-d8-a7-d8-b1-d8-a7-d8-aa-20-284-29.jpg",
  },
  {
    slug: "بويه-فرن",
    icon: Shield,
    title: "بويه فرن",
    description: "دهان فرن عالي الجودة بألوان مطابقة للأصلي وتشطيب احترافي",
    image: "/images/d8-b5-d9-8a-d8-a7-d9-86-d8-a9-20-d8-b3-d9-8a-d8-a7-d8-b1-d8-a7-d8-aa.jpg",
  },
]

export function ServicesSection() {
  return (
    <section id="services" className="py-16 sm:py-20 md:py-28 lg:py-32 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-slate-50 via-white to-slate-50">
        <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-[#00b4d8]/5 rounded-full blur-[100px]" />
        <div className="absolute bottom-0 left-0 w-[350px] h-[350px] bg-[#0077b6]/5 rounded-full blur-[80px]" />
      </div>

      <div className="container mx-auto px-4 sm:px-6 relative">
        <div className="text-center mb-12 sm:mb-16 md:mb-20">
          <span className="inline-flex items-center gap-2 bg-gradient-to-l from-[#0f172a] to-[#1e293b] text-[#00b4d8] px-4 sm:px-6 py-2 sm:py-3 rounded-full text-xs sm:text-sm font-bold mb-6 sm:mb-8 shadow-xl shadow-slate-900/10 border border-slate-700/50">
            <Settings className="h-3 w-3 sm:h-4 sm:w-4" />
            خدماتنا المتنقلة
          </span>
          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-black text-[#0f172a] mb-4 sm:mb-6 leading-tight">
            خدمات <span className="text-gradient">ورشة صيانة سيارات</span>
            <br />
            <span className="text-xl sm:text-2xl md:text-3xl lg:text-4xl xl:text-5xl font-bold text-slate-600">
              متكاملة واحترافية
            </span>
          </h2>
          <p className="text-sm sm:text-base md:text-lg lg:text-xl text-slate-600 max-w-3xl mx-auto leading-relaxed px-2">
            نقدم جميع خدمات <strong className="text-[#0077b6]">صيانة السيارات المتنقلة</strong> من كهرباء وميكانيكا وفحص
            كمبيوتر. أفضل <strong className="text-[#0077b6]">ورشة سيارات متنقلة</strong> في الرياض تصل إليك أينما كنت.
          </p>
        </div>

        <div className="grid grid-cols-1 xs:grid-cols-2 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-5 md:gap-6 lg:gap-8">
          {services.map((service, index) => (
            <Link href={`/خدمات/${service.slug}`} key={index}>
              <Card className="group overflow-hidden border-0 bg-white shadow-lg hover:shadow-2xl transition-all duration-300 rounded-2xl sm:rounded-3xl h-full cursor-pointer hover:-translate-y-2">
                <div className="relative h-40 sm:h-44 md:h-48 lg:h-52 overflow-hidden">
                  <Image
                    src={service.image || "/placeholder.svg"}
                    alt={`${service.title} - ورشة متنقلة الرياض`}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                    loading="lazy"
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0f172a] via-[#0f172a]/50 to-transparent" />
                  <div className="absolute bottom-3 sm:bottom-4 right-3 sm:right-4 bg-gradient-to-l from-[#00b4d8] to-[#0077b6] p-2.5 sm:p-3 md:p-4 rounded-xl sm:rounded-2xl shadow-xl shadow-[#00b4d8]/40 group-hover:scale-110 transition-transform duration-300">
                    <service.icon className="h-4 w-4 sm:h-5 sm:w-5 md:h-6 md:w-6 text-white" />
                  </div>
                  <div className="absolute top-3 sm:top-4 left-3 sm:left-4 bg-white/10 backdrop-blur-md px-2 sm:px-3 py-1 rounded-full border border-white/20">
                    <span className="text-white/80 text-xs sm:text-sm font-bold">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                  </div>
                </div>
                <CardContent className="p-4 sm:p-5 md:p-6">
                  <h3 className="font-bold text-base sm:text-lg md:text-xl text-[#0f172a] mb-2 sm:mb-3 group-hover:text-[#0077b6] transition-colors flex items-center gap-2">
                    {service.title}
                    <ArrowLeft className="h-3 w-3 sm:h-4 sm:w-4 opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all text-[#00b4d8]" />
                  </h3>
                  <p className="text-slate-500 leading-relaxed text-xs sm:text-sm md:text-base line-clamp-2">
                    {service.description}
                  </p>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>

        <div className="mt-12 sm:mt-16 md:mt-20 relative">
          <div className="relative bg-white/80 backdrop-blur-sm border border-slate-200 rounded-2xl sm:rounded-3xl p-6 sm:p-8 md:p-12 text-center shadow-lg">
            <p className="text-slate-600 mb-6 sm:mb-8 text-sm sm:text-base md:text-lg">
              بالإضافة إلى <strong className="text-[#0077b6]">خدمة اصلاح السيارات</strong> و
              <strong className="text-[#0077b6]"> الصيانة الدورية</strong> الشاملة
            </p>
            <a href="tel:0505557816">
              <button className="bg-gradient-to-l from-[#00b4d8] to-[#0077b6] text-white px-6 sm:px-8 md:px-12 py-3 sm:py-4 md:py-5 rounded-xl sm:rounded-2xl font-bold text-sm sm:text-base md:text-lg lg:text-xl shadow-2xl shadow-[#00b4d8]/30 hover:shadow-[#00b4d8]/50 hover:scale-105 transition-all duration-300">
                اتصل للاستفسار: 0505557816
              </button>
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
