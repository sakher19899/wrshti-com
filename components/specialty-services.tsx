import Image from "next/image"
import Link from "next/link"
import { ArrowLeft, Gem } from "lucide-react"
import { services } from "@/lib/services-data"

const specialty = services.filter((s) => "category" in s && s.category === "specialty")

export function SpecialtyServices() {
  return (
    <section id="specialty" className="py-16 sm:py-20 md:py-24 bg-[#111413] relative overflow-hidden">
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-[#17a673]/10 rounded-full blur-[120px]" />
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-[#e8b220]/10 rounded-full blur-[120px]" />
      <div className="container mx-auto px-4 sm:px-6 relative">
        <div className="text-center mb-10 sm:mb-14">
          <span className="inline-flex items-center gap-2 bg-[#e8b220]/15 border border-[#e8b220]/40 text-[#f0c040] px-5 py-2 rounded-full text-xs sm:text-sm font-bold mb-5">
            <Gem className="h-4 w-4" />
            صيانة متخصصة
          </span>
          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-black text-white mb-4 leading-tight">
            صيانة السيارات الفاخرة <span className="text-[#17a673]">وخدمات متخصصة</span>
          </h2>
          <p className="text-sm sm:text-base md:text-lg text-white/70 max-w-3xl mx-auto">
            خبرة بمرسيدس وبي إم دبليو وبورش ولكزس والسيارات الأمريكية، إضافة إلى الفحص قبل الشراء والصيانة الدورية
            والمكيف والبطاريات.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
          {specialty.map((s) => (
            <Link
              key={s.slug}
              href={`/خدمات/${s.slug}`}
              className="group rounded-2xl overflow-hidden bg-white/5 border border-white/10 hover:border-[#17a673]/60 transition-all duration-300 hover:-translate-y-1"
            >
              <div className="relative h-44 sm:h-48 overflow-hidden">
                <Image
                  src={s.image}
                  alt={`${s.title} - مركز الهندسة الفاخرة`}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#111413] via-[#111413]/20 to-transparent" />
                <div className="absolute bottom-3 right-3 bg-gradient-to-l from-[#17a673] to-[#0b6e4a] p-2.5 rounded-xl shadow-lg">
                  <s.icon className="h-5 w-5 text-white" />
                </div>
              </div>
              <div className="p-5">
                <h3 className="font-bold text-lg text-white mb-2 flex items-center gap-2">
                  {s.title}
                  <ArrowLeft className="h-4 w-4 text-[#e8b220] opacity-0 group-hover:opacity-100 transition-opacity" />
                </h3>
                <p className="text-sm text-white/65 leading-relaxed line-clamp-2">{s.shortDesc}</p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
