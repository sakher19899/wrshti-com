import { MapPin, CheckCircle, Phone, Building2, ArrowLeft } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import Link from "next/link"

const northNeighborhoods = [
  { slug: "حي-العارض", name: "حي العارض", keywords: "ورشة متنقلة العارض" },
  { slug: "حي-الياسمين", name: "حي الياسمين", keywords: "كهربائي سيارات الياسمين" },
  { slug: "حي-النرجس", name: "حي النرجس", keywords: "ميكانيكي متنقل النرجس" },
  { slug: "حي-القيروان", name: "حي القيروان", keywords: "صيانة سيارات القيروان" },
  { slug: "حي-الندى", name: "حي الندى", keywords: "فحص كمبيوتر الندى" },
  { slug: "حي-الملقا", name: "حي الملقا", keywords: "ورشة سيارات الملقا" },
  { slug: "حي-حطين", name: "حي حطين", keywords: "كهربائي متنقل حطين" },
  { slug: "حي-الغدير", name: "حي الغدير", keywords: "صيانة متنقلة الغدير" },
  { slug: "حي-الصحافة", name: "حي الصحافة", keywords: "ورشة متنقلة الصحافة" },
]

const westNeighborhoods = [
  { slug: "ام-الحمام-الشرقي", name: "أم الحمام الشرقي", keywords: "المركز رقم 4 - صناعية المهيلب", isMain: true },
  { slug: "صناعية-ام-الحمام", name: "صناعية أم الحمام", keywords: "ورشة متنقلة صناعية أم الحمام" },
  { slug: "ام-الحمام-الغربي", name: "أم الحمام الغربي", keywords: "ميكانيكي متنقل أم الحمام الغربي" },
  { slug: "حي-العريجاء", name: "حي العريجاء", keywords: "ورشة سيارات العريجاء" },
  { slug: "حي-الدرعية", name: "حي الدرعية", keywords: "كهربائي متنقل الدرعية" },
  { slug: "حي-السويدي", name: "حي السويدي", keywords: "صيانة متنقلة السويدي" },
  { slug: "حي-البديعة", name: "حي البديعة", keywords: "ورشة متنقلة البديعة" },
  { slug: "حي-العريجاء-الغربي", name: "حي العريجاء الغربي", keywords: "فحص كمبيوتر العريجاء" },
]

const areaServices = [
  "ورشة متنقلة تصل إلى منزلك أو مكان عملك",
  "فحص السيارة بالكمبيوتر وتشخيص الأعطال",
  "كهرباء السيارات وبرمجة القطع",
  "ميكانيكا وتوضيب المكينة والقير",
  "تغيير الفحمات والمقصات والمساعدات",
  "صيانة دورية وتغيير الزيت والفلاتر",
  "تبديل البطارية في موقعك",
  "سمكرة ودهان",
  "استقبال سيارتك في المركز رقم 4 بصناعية المهيلب",
]

export function AreasSection() {
  return (
    <section id="areas" className="py-16 sm:py-20 md:py-28 relative overflow-hidden bg-white">
      <div className="container mx-auto px-4 sm:px-6 relative">
        <div className="text-center mb-10 sm:mb-12 md:mb-16">
          <span className="inline-flex items-center gap-2 bg-gradient-to-l from-[#17a673] to-[#0b6e4a] text-white px-4 sm:px-5 py-2 sm:py-2.5 rounded-full text-xs sm:text-sm font-semibold mb-4 sm:mb-6">
            <MapPin className="h-3 w-3 sm:h-4 sm:w-4" />
            مناطق الخدمة
          </span>
          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-[#111413] mb-4 sm:mb-5 leading-tight">
            <span className="text-transparent bg-clip-text bg-gradient-to-l from-[#17a673] to-[#0b6e4a]">
              ورشة سيارات متنقلة شمال وغرب الرياض
            </span>
            <span className="block mt-2 text-lg sm:text-xl md:text-2xl lg:text-3xl font-semibold text-slate-600">
              نصل إليك في كل الأحياء
            </span>
          </h2>
          <p className="text-sm sm:text-base md:text-lg text-slate-600 max-w-4xl mx-auto leading-relaxed px-2">
            نفتخر بتقديم خدمات <strong className="text-[#0b6e4a]">ورشة سيارات متنقلة</strong> لجميع سكان شمال وغرب
            الرياض. موقعنا الرئيسي في <strong className="text-[#0b6e4a]">المركز رقم 4 - صناعية المهيلب، حي أم الحمام الشرقي - الرياض</strong>، سواء
            كنت تبحث عن <strong className="text-[#0b6e4a]">اقرب ورشة سيارات من موقعي</strong> أو{" "}
            <strong className="text-[#0b6e4a]">اقرب كهربائي سيارات من موقعي</strong>، فإن فريقنا جاهز للوصول إليك في
            أسرع وقت.
          </p>
        </div>

        <div className="mb-8 sm:mb-10 md:mb-12">
          <div className="flex items-center gap-2 sm:gap-3 mb-4 sm:mb-6">
            <div className="bg-gradient-to-l from-[#17a673] to-[#0b6e4a] p-2 sm:p-2.5 rounded-lg sm:rounded-xl">
              <MapPin className="h-4 w-4 sm:h-5 sm:w-5 text-white" />
            </div>
            <h3 className="text-lg sm:text-xl md:text-2xl font-bold text-[#111413]">أحياء شمال الرياض</h3>
          </div>
          <div className="grid grid-cols-1 xs:grid-cols-2 md:grid-cols-3 gap-3 sm:gap-4">
            {northNeighborhoods.map((neighborhood, index) => (
              <Link href={`/مناطق/${neighborhood.slug}`} key={index}>
                <Card className="group border border-slate-200 hover:border-[#17a673] bg-white hover:shadow-xl transition-all duration-300 rounded-lg sm:rounded-xl overflow-hidden card-hover cursor-pointer h-full">
                  <CardContent className="p-3 sm:p-4 md:p-5 flex items-center gap-3 sm:gap-4">
                    <div className="bg-slate-100 group-hover:bg-gradient-to-l group-hover:from-[#17a673] group-hover:to-[#0b6e4a] p-2 sm:p-3 rounded-lg sm:rounded-xl transition-all duration-300 flex-shrink-0">
                      <MapPin className="h-4 w-4 sm:h-5 sm:w-5 text-[#0b6e4a] group-hover:text-white transition-colors" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <h3 className="font-bold text-sm sm:text-base md:text-lg text-[#111413] flex items-center gap-1 sm:gap-2">
                        {neighborhood.name}
                        <ArrowLeft className="h-3 w-3 sm:h-4 sm:w-4 opacity-0 group-hover:opacity-100 transition-opacity text-[#17a673] flex-shrink-0" />
                      </h3>
                      <p className="text-xs sm:text-sm text-slate-500 truncate">{neighborhood.keywords}</p>
                    </div>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>
        </div>

        <div className="mb-8 sm:mb-10 md:mb-12">
          <div className="flex flex-wrap items-center gap-2 sm:gap-3 mb-4 sm:mb-6">
            <div className="bg-gradient-to-l from-amber-500 to-amber-600 p-2 sm:p-2.5 rounded-lg sm:rounded-xl">
              <Building2 className="h-4 w-4 sm:h-5 sm:w-5 text-white" />
            </div>
            <h3 className="text-lg sm:text-xl md:text-2xl font-bold text-[#111413]">أحياء غرب الرياض</h3>
            <span className="bg-amber-100 text-amber-700 text-[10px] sm:text-xs font-semibold px-2 sm:px-3 py-1 rounded-full">
              موقعنا الرئيسي
            </span>
          </div>
          <div className="grid grid-cols-1 xs:grid-cols-2 md:grid-cols-3 gap-3 sm:gap-4">
            {westNeighborhoods.map((neighborhood, index) => (
              <Link href={`/مناطق/${neighborhood.slug}`} key={index}>
                <Card
                  className={`group border ${neighborhood.isMain ? "border-amber-400 bg-amber-50/50" : "border-slate-200 bg-white"} hover:border-amber-500 hover:shadow-xl transition-all duration-300 rounded-lg sm:rounded-xl overflow-hidden card-hover relative cursor-pointer h-full`}
                >
                  {neighborhood.isMain && (
                    <div className="absolute top-1.5 sm:top-2 left-1.5 sm:left-2">
                      <span className="bg-amber-500 text-white text-[8px] sm:text-[10px] font-bold px-1.5 sm:px-2 py-0.5 sm:py-1 rounded-full">
                        موقعنا
                      </span>
                    </div>
                  )}
                  <CardContent className="p-3 sm:p-4 md:p-5 flex items-center gap-3 sm:gap-4">
                    <div
                      className={`${neighborhood.isMain ? "bg-amber-500" : "bg-slate-100 group-hover:bg-gradient-to-l group-hover:from-amber-500 group-hover:to-amber-600"} p-2 sm:p-3 rounded-lg sm:rounded-xl transition-all duration-300 flex-shrink-0`}
                    >
                      <Building2
                        className={`h-4 w-4 sm:h-5 sm:w-5 ${neighborhood.isMain ? "text-white" : "text-amber-600 group-hover:text-white"} transition-colors`}
                      />
                    </div>
                    <div className="flex-1 min-w-0">
                      <h3 className="font-bold text-sm sm:text-base md:text-lg text-[#111413] flex items-center gap-1 sm:gap-2">
                        {neighborhood.name}
                        <ArrowLeft className="h-3 w-3 sm:h-4 sm:w-4 opacity-0 group-hover:opacity-100 transition-opacity text-amber-500 flex-shrink-0" />
                      </h3>
                      <p className="text-xs sm:text-sm text-slate-500 truncate">{neighborhood.keywords}</p>
                    </div>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>
        </div>

        <div className="relative rounded-2xl sm:rounded-3xl overflow-hidden">
          <div className="absolute inset-0 bg-[#111413]">
            <div className="absolute inset-0 opacity-30">
              <div className="absolute top-0 right-0 w-1/2 h-full bg-[#17a673] rounded-full blur-[100px] sm:blur-[150px]" />
              <div className="absolute bottom-0 left-0 w-1/2 h-full bg-amber-500 rounded-full blur-[100px] sm:blur-[150px]" />
            </div>
          </div>

          <div className="relative p-5 sm:p-6 md:p-8 lg:p-12">
            <h3 className="text-xl sm:text-2xl md:text-3xl font-bold mb-6 sm:mb-8 text-center text-white">
              خدماتنا المتوفرة في شمال وغرب الرياض
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4 mb-6 sm:mb-8">
              {areaServices.map((service, index) => (
                <div
                  key={index}
                  className="flex items-center gap-2 sm:gap-3 bg-white/5 backdrop-blur-sm rounded-lg sm:rounded-xl p-2.5 sm:p-3 border border-white/10"
                >
                  <CheckCircle className="h-4 w-4 sm:h-5 sm:w-5 text-[#17a673] flex-shrink-0" />
                  <span className="text-white/90 text-xs sm:text-sm md:text-base">{service}</span>
                </div>
              ))}
            </div>
            <div className="bg-amber-500/20 border border-amber-500/30 rounded-xl sm:rounded-2xl p-4 sm:p-5 md:p-6 mb-6 sm:mb-8 text-center">
              <p className="text-amber-400 font-bold text-sm sm:text-base md:text-lg mb-1 sm:mb-2">موقعنا الرئيسي</p>
              <p className="text-white text-base sm:text-lg md:text-xl">المركز رقم 4 - صناعية المهيلب، حي أم الحمام الشرقي - الرياض</p>
              <a
                href="https://maps.app.goo.gl/qngm5GyeHxGwkpZe6"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 mt-3 text-amber-300 hover:text-white text-sm sm:text-base font-semibold underline underline-offset-4"
              >
                <MapPin className="h-4 w-4" />
                افتح الموقع على الخريطة
              </a>
            </div>
            <div className="text-center">
              <p className="text-white/70 mb-4 sm:mb-6 max-w-2xl mx-auto text-xs sm:text-sm md:text-base px-2">
                نوفر <strong className="text-[#17a673]">أفضل ورشة متنقلة في شمال وغرب الرياض</strong> مع خدمة{" "}
                <strong className="text-[#17a673]">فحص السيارة بالكمبيوتر</strong> وجميع أعمال الصيانة.
              </p>
              <a href="tel:0505557816">
                <Button
                  size="lg"
                  className="bg-gradient-to-l from-[#17a673] to-[#0b6e4a] text-white hover:opacity-90 font-bold rounded-lg sm:rounded-xl shadow-lg shadow-[#17a673]/25 px-5 sm:px-6 md:px-8 text-sm sm:text-base"
                >
                  <Phone className="h-4 w-4 sm:h-5 sm:w-5 ml-2" />
                  اتصل الآن: 0505557816
                </Button>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
