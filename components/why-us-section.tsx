import { Clock, Wrench, Users, BadgeDollarSign, Search, Settings, Star, CheckCircle2, Sparkles } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import Image from "next/image"

const features = [
  {
    icon: Clock,
    title: "سرعة الوصول",
    description: "نصل إليك خلال 30 دقيقة في جميع أحياء الرياض بفضل فريقنا المنتشر في كل المناطق",
    color: "from-cyan-500 to-blue-500",
  },
  {
    icon: Wrench,
    title: "صيانة متنقلة لمختلف الأعطال",
    description: "نقدم خدمات صيانة سيارات متنقلة شاملة تغطي جميع أنواع الأعطال الميكانيكية والكهربائية",
    color: "from-blue-500 to-indigo-500",
  },
  {
    icon: Users,
    title: "كهربائي وميكانيكي متنقل محترف",
    description: "فريق من الفنيين المدربين والمعتمدين بخبرة تتجاوز 10 سنوات في صيانة السيارات",
    color: "from-indigo-500 to-purple-500",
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
    color: "from-amber-500 to-orange-500",
  },
  {
    icon: Settings,
    title: "معدات فحص حديثة",
    description: "نستخدم أحدث أجهزة فحص كمبيوتر السيارة لتشخيص دقيق لجميع الأعطال",
    color: "from-rose-500 to-pink-500",
  },
]

const stats = [
  { value: "+5000", label: "عميل راضٍ" },
  { value: "10+", label: "سنوات خبرة" },
  { value: "24/7", label: "خدمة متاحة" },
  { value: "30", label: "دقيقة للوصول" },
]

export function WhyUsSection() {
  return (
    <section id="why-us" className="py-24 md:py-32 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-slate-50 via-white to-blue-50/30">
        <div className="absolute top-1/4 left-0 w-[500px] h-[500px] bg-[#00b4d8]/10 rounded-full blur-[100px] animate-glow-pulse" />
        <div className="absolute bottom-1/4 right-0 w-[400px] h-[400px] bg-[#0077b6]/10 rounded-full blur-[80px] animate-glow-pulse delay-500" />
      </div>

      <div className="container mx-auto px-4 relative">
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-20 items-center">
          <div className="relative">
            {/* Decorative elements */}
            <div className="absolute -inset-4 bg-gradient-to-l from-[#00b4d8]/20 to-[#0077b6]/20 rounded-[2rem] blur-2xl animate-glow-pulse" />
            <div className="absolute -top-8 -right-8 w-24 h-24 bg-gradient-to-l from-[#00b4d8] to-[#0077b6] rounded-2xl rotate-12 opacity-20" />
            <div className="absolute -bottom-8 -left-8 w-32 h-32 bg-gradient-to-l from-[#0077b6] to-[#023e8a] rounded-full opacity-20" />

            <div className="relative rounded-[2rem] overflow-hidden shadow-2xl border-4 border-white">
              <Image
                src="/images/d8-b5-d9-8a-d8-a7-d9-86-d8-a9-20-d8-b3-d9-8a-d8-a7-d8-b1-d8-a7-d8-aa-20-284-29.jpg"
                alt="فني ورشة متنقلة محترف يعمل على صيانة سيارة"
                width={600}
                height={500}
                className="w-full h-auto object-cover"
              />
              {/* Overlay gradient */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#0f172a]/60 via-transparent to-transparent" />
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

            <div className="absolute -top-4 -right-4 lg:-right-8 bg-gradient-to-l from-[#00b4d8] to-[#0077b6] p-4 rounded-2xl shadow-xl shadow-[#00b4d8]/30 animate-bounce-soft">
              <div className="flex items-center gap-2 text-white">
                <Star className="h-6 w-6 fill-yellow-400 text-yellow-400" />
                <span className="font-bold text-xl">4.9</span>
              </div>
              <p className="text-white/80 text-xs mt-1">تقييم العملاء</p>
            </div>
          </div>

          <div>
            <span className="inline-flex items-center gap-2 bg-gradient-to-l from-[#0f172a] to-[#1e293b] text-[#00b4d8] px-6 py-3 rounded-full text-sm font-bold mb-8 shadow-lg border border-slate-700/50">
              <Sparkles className="h-4 w-4" />
              لماذا تختارنا؟
            </span>
            <h2 className="text-4xl md:text-5xl font-black text-[#0f172a] mb-6 leading-tight">
              <span className="text-gradient-animated">أفضل ورشة</span>
              <br />
              متنقلة في الرياض
            </h2>
            <p className="text-lg text-slate-600 mb-12 leading-relaxed">
              نحن <strong className="text-[#0077b6]">محل صيانة السيارات</strong> المتنقل الأول في الرياض. نقدم{" "}
              <strong className="text-[#0077b6]">خدمة اصلاح السيارات</strong> المتنقلة بأعلى معايير الجودة والاحترافية.
            </p>

            <div className="grid sm:grid-cols-2 gap-5">
              {features.map((feature, index) => (
                <Card
                  key={index}
                  className="group border-2 border-slate-100 hover:border-[#00b4d8]/30 shadow-sm hover:shadow-xl transition-all duration-500 rounded-2xl bg-white overflow-hidden card-hover"
                >
                  <CardContent className="p-5">
                    <div className="flex gap-4">
                      <div
                        className={`bg-gradient-to-l ${feature.color} p-3 rounded-xl h-fit shadow-lg group-hover:scale-110 transition-transform duration-300`}
                      >
                        <feature.icon className="h-5 w-5 text-white" />
                      </div>
                      <div>
                        <h3 className="font-bold text-[#0f172a] mb-2 group-hover:text-[#0077b6] transition-colors">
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
