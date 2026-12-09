import { Clock, Wrench, Users, BadgeDollarSign, Search, Settings, Star, CheckCircle2, Sparkles } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import Image from "next/image"

const features = [
  {
    icon: Clock,
    title: "سرعة الوصول",
    description: "نصل إليك خلال 30 دقيقة في جميع أحياء الرياض بفضل فريقنا المنتشر في كل المناطق",
    color: "from-[#17a673] to-[#0b6e4a]",
  },
  {
    icon: Wrench,
    title: "صيانة متنقلة لمختلف الأعطال",
    description: "نقدم خدمات صيانة سيارات متنقلة شاملة تغطي جميع أنواع الأعطال الميكانيكية والكهربائية",
    color: "from-[#1d2421] to-[#3a4540]",
  },
  {
    icon: Users,
    title: "كهربائي وميكانيكي متنقل محترف",
    description: "فريق من الفنيين المدربين والمعتمدين بخبرة تتجاوز 10 سنوات في صيانة السيارات",
    color: "from-[#1d2421] to-[#3a4540]",
  },
  {
    icon: BadgeDollarSign,
    title: "أسعار مناسبة",
    description: "نقدم أفضل الأسعار مع ضمان الجودة. لا رسوم خفية ولا مفاجآت في الفاتورة",
    color: "from-emerald-500 to-teal-500",
  },
  {
    icon: Search,
    title: "خدمة فحص قبل الشراء",
    description: "فحص شامل للسيارات المستعملة قبل الشراء لحمايتك من الغش والعيوب المخفية",
    color: "from-[#e8b220] to-[#c98a00]",
  },
  {
    icon: Settings,
    title: "معدات فحص حديثة",
    description: "نستخدم أحدث أجهزة فحص كمبيوتر السيارة لتشخيص دقيق لجميع الأعطال",
    color: "from-[#e8b220] to-[#c98a00]",
  },
]

const stats = [
  { value: "+5000", label: "عميل راضٍ" },
  { value: "10+", label: "سنوات خبرة" },
  { value: "9ص - 9م", label: "يومياً" },
  { value: "30", label: "دقيقة للوصول" },
]

export function WhyUsSection() {
  return (
    <section id="why-us" className="py-24 md:py-32 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-slate-50 via-white to-emerald-50/30">
        <div className="absolute top-1/4 left-0 w-[500px] h-[500px] bg-[#17a673]/10 rounded-full blur-[100px] animate-glow-pulse" />
        <div className="absolute bottom-1/4 right-0 w-[400px] h-[400px] bg-[#0b6e4a]/10 rounded-full blur-[80px] animate-glow-pulse delay-500" />
      </div>

      <div className="container mx-auto px-4 relative">
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-20 items-center">
          <div className="relative">
            {/* Decorative elements */}
            <div className="absolute -inset-4 bg-gradient-to-l from-[#17a673]/20 to-[#0b6e4a]/20 rounded-[2rem] blur-2xl animate-glow-pulse" />
            <div className="absolute -top-8 -right-8 w-24 h-24 bg-gradient-to-l from-[#17a673] to-[#0b6e4a] rounded-2xl rotate-12 opacity-20" />
            <div className="absolute -bottom-8 -left-8 w-32 h-32 bg-gradient-to-l from-[#0b6e4a] to-[#08402c] rounded-full opacity-20" />

            <div className="relative rounded-[2rem] overflow-hidden shadow-2xl border-4 border-white">
              <Image
                src="/images/luxury-engineering-center-front-night.webp"
                alt="مركز الهندسة الفاخرة لصيانة السيارات ليلاً - رافعات وأجهزة فحص حديثة"
                width={900}
                height={750}
                className="w-full h-auto object-cover"
              />
              {/* Overlay gradient */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#111413]/40 via-transparent to-transparent" />
            </div>

            <div className="absolute -bottom-6 -left-6 lg:-left-10 bg-white p-6 rounded-2xl shadow-2xl border border-slate-100 animate-float">
              <div className="flex gap-6 text-center">
                {stats.slice(0, 2).map((stat, i) => (
                  <div key={i} className={i > 0 ? "border-r border-slate-200 pr-6" : ""}>
                    <p className="text-3xl font-black text-gradient">{stat.value}</p>
                    <p className="text-sm text-slate-500 font-medium">{stat.label}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="absolute -top-4 -right-4 lg:-right-8 bg-gradient-to-l from-[#17a673] to-[#0b6e4a] p-4 rounded-2xl shadow-xl shadow-[#17a673]/30 animate-bounce-soft">
              <div className="flex items-center gap-2 text-white">
                <Sparkles className="h-5 w-5 text-[#f0c040]" />
                <span className="font-bold text-base">خبرة بالسيارات الفاخرة</span>
              </div>
              <p className="text-white/80 text-xs mt-1">مرسيدس · بي إم دبليو · بورش · لكزس</p>
            </div>
          </div>

          <div>
            <span className="inline-flex items-center gap-2 bg-gradient-to-l from-[#111413] to-[#1d2421] text-[#17a673] px-6 py-3 rounded-full text-sm font-bold mb-8 shadow-lg border border-slate-700/50">
              <Sparkles className="h-4 w-4" />
              لماذا تختارنا؟
            </span>
            <h2 className="text-4xl md:text-5xl font-black text-[#111413] mb-6 leading-tight">
              <span className="text-gradient-animated">مركز الهندسة الفاخرة</span>
              <br />
              خبرة وثقة في الرياض
            </h2>
            <p className="text-lg text-slate-600 mb-12 leading-relaxed">
              نحن <strong className="text-[#0b6e4a]">محل صيانة السيارات</strong> المتنقل الأول في الرياض. نقدم{" "}
              <strong className="text-[#0b6e4a]">خدمة اصلاح السيارات</strong> المتنقلة بأعلى معايير الجودة والاحترافية.
            </p>

            <div className="grid sm:grid-cols-2 gap-5">
              {features.map((feature, index) => (
                <Card
                  key={index}
                  className="group border-2 border-slate-100 hover:border-[#17a673]/30 shadow-sm hover:shadow-xl transition-all duration-500 rounded-2xl bg-white overflow-hidden card-hover"
                >
                  <CardContent className="p-5">
                    <div className="flex gap-4">
                      <div
                        className={`bg-gradient-to-l ${feature.color} p-3 rounded-xl h-fit shadow-lg group-hover:scale-110 transition-transform duration-300`}
                      >
                        <feature.icon className="h-5 w-5 text-white" />
                      </div>
                      <div>
                        <h3 className="font-bold text-[#111413] mb-2 group-hover:text-[#0b6e4a] transition-colors">
                          {feature.title}
                        </h3>
                        <p className="text-sm text-slate-500 leading-relaxed">{feature.description}</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            <div className="mt-10 flex flex-wrap gap-4">
              {["فنيين معتمدين", "ضمان على الخدمة", "أسعار شفافة"].map((badge, i) => (
                <div key={i} className="flex items-center gap-2 bg-slate-100 px-4 py-2 rounded-full">
                  <CheckCircle2 className="h-4 w-4 text-emerald-500" />
                  <span className="text-sm font-medium text-slate-700">{badge}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
