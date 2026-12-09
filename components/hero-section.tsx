import { Phone, MessageCircle, Car, Sparkles, Star, Clock, Shield, CheckCircle2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import Image from "next/image"

export function HeroSection() {
  return (
    <section id="hero" className="relative overflow-hidden bg-[#0a0f1c] min-h-screen flex items-center">
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,#1a1f35_0%,#0a0f1c_50%,#050810_100%)]" />
        {/* Reduced number of animated orbs */}
        <div className="absolute top-1/4 -left-20 w-96 h-96 bg-[#00b4d8]/20 rounded-full blur-[100px] animate-pulse-slow" />
        <div className="absolute bottom-1/4 -right-20 w-96 h-96 bg-[#0077b6]/25 rounded-full blur-[100px] animate-pulse-slow" />
        {/* Static grid pattern */}
        <div
          className="absolute inset-0 opacity-[0.02]"
          style={{
            backgroundImage: `linear-gradient(rgba(0,180,216,0.3) 1px, transparent 1px), linear-gradient(90deg, rgba(0,180,216,0.3) 1px, transparent 1px)`,
            backgroundSize: "60px 60px",
          }}
        />
      </div>

      <div className="container mx-auto px-4 py-20 md:py-28 lg:py-32 relative z-10">
        <div className="grid lg:grid-cols-2 gap-10 lg:gap-16 items-center">
          {/* Content */}
          <div className="text-center lg:text-right order-2 lg:order-1">
            <div className="inline-flex items-center gap-2 bg-gradient-to-l from-[#00b4d8]/20 to-[#0077b6]/20 border border-[#00b4d8]/40 text-[#00b4d8] px-6 py-3 rounded-full text-sm font-semibold mb-8 backdrop-blur-md shadow-lg shadow-[#00b4d8]/10">
              <Sparkles className="h-4 w-4" />
              <span>الهندسة الفاخرة · يومياً من 9 صباحاً حتى 9 مساءً</span>
              <span className="w-2 h-2 bg-[#00b4d8] rounded-full animate-pulse" />
            </div>

            <h1 className="text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-black leading-tight mb-8">
              <span className="text-white drop-shadow-2xl">ورشة متنقلة في الرياض</span>
              <span className="block mt-4 text-transparent bg-clip-text bg-gradient-to-l from-[#00b4d8] via-[#48cae4] to-[#0077b6]">
                خدمة صيانة سيارات عند باب البيت
              </span>
            </h1>

            <p className="text-lg md:text-xl text-slate-300/90 mb-10 leading-relaxed max-w-2xl mx-auto lg:mx-0 lg:mr-0">
              نقدم أفضل خدمة <strong className="text-[#48cae4] font-semibold">صيانة سيارات متنقلة</strong> في الرياض.
              فريقنا من الفنيين المحترفين يصل إليك أينما كنت لتقديم خدمات{" "}
              <strong className="text-[#48cae4] font-semibold">كهربائي سيارات متنقل</strong> وميكانيكي متنقل و
              <strong className="text-[#48cae4] font-semibold">فحص كمبيوتر السيارة</strong> بأحدث المعدات.
            </p>

            <div className="flex flex-wrap justify-center lg:justify-start gap-4 mb-10">
              <div className="flex items-center gap-2 text-slate-300 text-sm bg-white/5 px-4 py-2 rounded-full backdrop-blur-sm border border-white/10">
                <CheckCircle2 className="h-4 w-4 text-[#00b4d8]" />
                <span>فنيين معتمدين</span>
              </div>
              <div className="flex items-center gap-2 text-slate-300 text-sm bg-white/5 px-4 py-2 rounded-full backdrop-blur-sm border border-white/10">
                <Shield className="h-4 w-4 text-[#00b4d8]" />
                <span>ضمان على الخدمة</span>
              </div>
              <div className="flex items-center gap-2 text-slate-300 text-sm bg-white/5 px-4 py-2 rounded-full backdrop-blur-sm border border-white/10">
                <Star className="h-4 w-4 text-yellow-400 fill-yellow-400" />
                <span>تقييم 4.9/5</span>
              </div>
            </div>

            <div className="relative group mb-10">
              <div className="absolute -inset-1 bg-gradient-to-l from-[#00b4d8] to-[#0077b6] rounded-2xl blur-lg opacity-30 group-hover:opacity-50 transition-opacity" />
              <div className="relative bg-[#0f172a]/80 backdrop-blur-xl border border-white/10 rounded-2xl p-6 inline-block">
                <p className="text-sm text-slate-400 mb-2 flex items-center justify-center lg:justify-start gap-2">
                  <Phone className="h-4 w-4" />
                  للحجز والاستفسار
                </p>
                <a
                  href="tel:0505557816"
                  className="text-4xl md:text-5xl font-black text-transparent bg-clip-text bg-gradient-to-l from-[#00b4d8] via-[#48cae4] to-[#0077b6] hover:opacity-80 transition-opacity tracking-wide"
                  dir="ltr"
                >
                  0505557816
                </a>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <a href="#contact" className="group">
                <Button
                  size="lg"
                  className="w-full sm:w-auto relative overflow-hidden bg-gradient-to-l from-[#f59e0b] via-[#f97316] to-[#ef4444] hover:from-[#fbbf24] hover:via-[#fb923c] hover:to-[#f87171] text-white font-black text-xl px-12 py-8 rounded-2xl shadow-2xl shadow-orange-500/40 transition-all duration-300 hover:shadow-orange-500/60 hover:scale-105 animate-pulse-subtle border-2 border-orange-300/30"
                >
                  <Car className="h-6 w-6 ml-3 animate-bounce" />
                  <span>اطلب ورشة الآن</span>
                  <span className="absolute top-0 left-0 w-full h-full bg-gradient-to-l from-white/0 via-white/20 to-white/0 -skew-x-12 -translate-x-full group-hover:translate-x-full transition-transform duration-700" />
                </Button>
              </a>
              <a href="tel:0505557816" className="group">
                <Button
                  size="lg"
                  className="w-full sm:w-auto relative overflow-hidden bg-gradient-to-l from-[#00b4d8] to-[#0077b6] hover:from-[#48cae4] hover:to-[#00b4d8] text-white font-bold text-lg px-10 py-7 rounded-2xl shadow-2xl shadow-[#00b4d8]/30 transition-all duration-300 hover:shadow-[#00b4d8]/50 hover:scale-105"
                >
                  <Phone className="h-5 w-5 ml-2" />
                  <span>اتصل الآن</span>
                </Button>
              </a>
              <a href="https://wa.me/966505557816" target="_blank" rel="noopener noreferrer" className="group">
                <Button
                  size="lg"
                  className="w-full sm:w-auto relative overflow-hidden bg-[#25D366] hover:bg-[#20c05c] text-white font-bold text-lg px-10 py-7 rounded-2xl shadow-2xl shadow-[#25D366]/30 transition-all duration-300 hover:scale-105"
                >
                  <MessageCircle className="h-5 w-5 ml-2" />
                  <span>واتساب</span>
                </Button>
              </a>
            </div>
          </div>

          <div className="order-1 lg:order-2 relative">
            <div className="relative">
              {/* Simplified glow */}
              <div className="absolute -inset-4 bg-gradient-to-l from-[#00b4d8]/15 to-[#0077b6]/15 rounded-[2rem] blur-2xl" />

              {/* Main image container */}
              <div className="relative rounded-3xl overflow-hidden border-2 border-white/10 shadow-2xl shadow-black/50 group">
                <Image
                  src="/images/d8-b5-d9-8a-d8-a7-d9-86-d8-a9-20-d8-b3-d9-8a-d8-a7-d8-b1-d8-a7-d8-aa-20-281-29.jpg"
                  alt="ورشة متنقلة في الرياض - فني صيانة سيارات محترف"
                  width={650}
                  height={450}
                  className="w-full h-auto object-cover transition-transform duration-500 group-hover:scale-105"
                  priority
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 650px"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0a0f1c] via-[#0a0f1c]/20 to-transparent" />
              </div>
            </div>

            <div className="absolute -bottom-6 -right-2 sm:-right-6 group">
              <div className="absolute -inset-2 bg-gradient-to-l from-[#00b4d8] to-[#0077b6] rounded-2xl blur-lg opacity-50" />
              <div className="relative bg-gradient-to-l from-[#00b4d8] to-[#0077b6] text-white p-6 rounded-2xl shadow-2xl animate-float-slow">
                <Clock className="h-5 w-5 mb-1 opacity-80" />
                <p className="text-xs font-medium opacity-90">وصول سريع</p>
                <p className="text-4xl font-black">30 دقيقة</p>
              </div>
            </div>

            <div className="absolute -top-4 -left-4 group hidden md:block">
              <div className="absolute -inset-2 bg-yellow-400/30 rounded-2xl blur-lg opacity-50" />
              <div className="relative bg-[#0f172a]/90 backdrop-blur-xl border border-white/20 text-white p-4 rounded-2xl shadow-2xl animate-float-slow">
                <div className="flex items-center gap-1 mb-1">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="h-4 w-4 text-yellow-400 fill-yellow-400" />
                  ))}
                </div>
                <p className="text-xs text-slate-400">+500 عميل راضي</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-[#0f172a] to-transparent" />
    </section>
  )
}
