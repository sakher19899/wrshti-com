import { Phone, MessageCircle, Car, Sparkles, MapPin, Star, Clock, Shield, CheckCircle2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import Image from "next/image"

export function HeroSection() {
  return (
    <section id="hero" className="relative overflow-hidden bg-[#0a0d0c] min-h-screen flex items-center">
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,#18201c_0%,#0a0d0c_50%,#050706_100%)]" />
        {/* Reduced number of animated orbs */}
        <div className="absolute top-1/4 -left-20 w-96 h-96 bg-[#17a673]/20 rounded-full blur-[100px] animate-pulse-slow" />
        <div className="absolute bottom-1/4 -right-20 w-96 h-96 bg-[#0b6e4a]/25 rounded-full blur-[100px] animate-pulse-slow" />
        {/* Static grid pattern */}
        <div
          className="absolute inset-0 opacity-[0.02]"
          style={{
            backgroundImage: `linear-gradient(rgba(23, 166, 115,0.3) 1px, transparent 1px), linear-gradient(90deg, rgba(23, 166, 115,0.3) 1px, transparent 1px)`,
            backgroundSize: "60px 60px",
          }}
        />
      </div>

      <div className="container mx-auto px-4 py-20 md:py-28 lg:py-32 relative z-10">
        <div className="grid lg:grid-cols-2 gap-10 lg:gap-16 items-center">
          {/* Content */}
          <div className="text-center lg:text-right order-2 lg:order-1">
            <div className="inline-flex items-center gap-2 bg-gradient-to-l from-[#17a673]/20 to-[#0b6e4a]/20 border border-[#17a673]/40 text-[#17a673] px-6 py-3 rounded-full text-sm font-semibold mb-8 backdrop-blur-md shadow-lg shadow-[#17a673]/10">
              <Sparkles className="h-4 w-4" />
              <span>يومياً من 9 صباحاً حتى 9 مساءً</span>
              <span className="w-2 h-2 bg-[#17a673] rounded-full animate-pulse" />
            </div>

            <h1 className="text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-black leading-tight mb-8">
              <span className="text-white drop-shadow-2xl">مركز الهندسة الفاخرة لصيانة السيارات</span>
              <span className="block mt-4 text-2xl md:text-3xl lg:text-4xl xl:text-5xl text-transparent bg-clip-text bg-gradient-to-l from-[#17a673] via-[#4fd1a0] to-[#0b6e4a]">
                ورشة متنقلة في الرياض وصيانة عند باب البيت
              </span>
            </h1>

            <p className="text-lg md:text-xl text-slate-300/90 mb-10 leading-relaxed max-w-2xl mx-auto lg:mx-0 lg:mr-0">
              نقدم أفضل خدمة <strong className="text-[#4fd1a0] font-semibold">صيانة سيارات متنقلة</strong> في الرياض.
              فريقنا من الفنيين المحترفين يصل إليك أينما كنت لتقديم خدمات{" "}
              <strong className="text-[#4fd1a0] font-semibold">كهربائي سيارات متنقل</strong> وميكانيكي متنقل و
              <strong className="text-[#4fd1a0] font-semibold">فحص كمبيوتر السيارة</strong> بأحدث المعدات.
            </p>

            <div className="flex flex-wrap justify-center lg:justify-start gap-4 mb-10">
              <div className="flex items-center gap-2 text-slate-300 text-sm bg-white/5 px-4 py-2 rounded-full backdrop-blur-sm border border-white/10">
                <CheckCircle2 className="h-4 w-4 text-[#17a673]" />
                <span>فنيين معتمدين</span>
              </div>
              <div className="flex items-center gap-2 text-slate-300 text-sm bg-white/5 px-4 py-2 rounded-full backdrop-blur-sm border border-white/10">
                <Shield className="h-4 w-4 text-[#17a673]" />
                <span>ضمان على الخدمة</span>
              </div>
              <div className="flex items-center gap-2 text-slate-300 text-sm bg-white/5 px-4 py-2 rounded-full backdrop-blur-sm border border-white/10">
                <Sparkles className="h-4 w-4 text-[#e8b220]" />
                <span>فحص كمبيوتر · ميكانيكا · كهرباء</span>
              </div>
              <a
                href="https://maps.app.goo.gl/k3i1XvGZmLywMFH56"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-slate-300 text-sm bg-white/5 px-4 py-2 rounded-full backdrop-blur-sm border border-[#e8b220]/40 hover:border-[#e8b220] transition-colors"
              >
                <Star className="h-4 w-4 text-[#e8b220] fill-[#e8b220]" />
                <span>تقييم 5.0 على خرائط جوجل</span>
              </a>
            </div>

            <div className="relative group mb-10">
              <div className="absolute -inset-1 bg-gradient-to-l from-[#17a673] to-[#0b6e4a] rounded-2xl blur-lg opacity-30 group-hover:opacity-50 transition-opacity" />
              <div className="relative bg-[#111413]/80 backdrop-blur-xl border border-white/10 rounded-2xl p-6 inline-block">
                <p className="text-sm text-slate-400 mb-2 flex items-center justify-center lg:justify-start gap-2">
                  <Phone className="h-4 w-4" />
                  للحجز والاستفسار
                </p>
                <a
                  href="tel:0505557816"
                  className="text-4xl md:text-5xl font-black text-transparent bg-clip-text bg-gradient-to-l from-[#17a673] via-[#4fd1a0] to-[#0b6e4a] hover:opacity-80 transition-opacity tracking-wide"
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
                  className="w-full sm:w-auto relative overflow-hidden bg-gradient-to-l from-[#f0c040] via-[#e8b220] to-[#c98a00] hover:from-[#f5cd5a] hover:via-[#eebc35] hover:to-[#d6960a] text-[#111413] font-black text-xl px-12 py-8 rounded-2xl shadow-2xl shadow-amber-500/30 transition-all duration-300 hover:shadow-amber-500/50 hover:scale-105 animate-pulse-subtle border-2 border-amber-200/40"
                >
                  <Car className="h-6 w-6 ml-3 animate-bounce" />
                  <span>اطلب ورشة الآن</span>
                  <span className="absolute top-0 left-0 w-full h-full bg-gradient-to-l from-white/0 via-white/20 to-white/0 -skew-x-12 -translate-x-full group-hover:translate-x-full transition-transform duration-700" />
                </Button>
              </a>
              <a href="tel:0505557816" className="group">
                <Button
                  size="lg"
                  className="w-full sm:w-auto relative overflow-hidden bg-gradient-to-l from-[#17a673] to-[#0b6e4a] hover:from-[#4fd1a0] hover:to-[#17a673] text-white font-bold text-lg px-10 py-7 rounded-2xl shadow-2xl shadow-[#17a673]/30 transition-all duration-300 hover:shadow-[#17a673]/50 hover:scale-105"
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
              <div className="absolute -inset-4 bg-gradient-to-l from-[#17a673]/15 to-[#0b6e4a]/15 rounded-[2rem] blur-2xl" />

              {/* Main image container */}
              <div className="relative rounded-3xl overflow-hidden border-2 border-white/10 shadow-2xl shadow-black/50 group">
                <Image
                  src="/images/luxury-engineering-center-front-day.webp"
                  alt="واجهة مركز الهندسة الفاخرة لصيانة السيارات - المركز رقم 4 بصناعية المهيلب، أم الحمام الشرقي"
                  width={900}
                  height={750}
                  className="w-full h-auto object-cover transition-transform duration-500 group-hover:scale-105"
                  priority
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 650px"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0a0d0c]/70 via-transparent to-transparent" />
              </div>
            </div>

            <div className="absolute -bottom-6 -right-2 sm:-right-6 group">
              <div className="absolute -inset-2 bg-gradient-to-l from-[#17a673] to-[#0b6e4a] rounded-2xl blur-lg opacity-50" />
              <div className="relative bg-gradient-to-l from-[#17a673] to-[#0b6e4a] text-white p-6 rounded-2xl shadow-2xl animate-float-slow">
                <Clock className="h-5 w-5 mb-1 opacity-80" />
                <p className="text-xs font-medium opacity-90">وصول سريع</p>
                <p className="text-4xl font-black">30 دقيقة</p>
              </div>
            </div>

            <a
              href="https://maps.app.goo.gl/k3i1XvGZmLywMFH56"
              target="_blank"
              rel="noopener noreferrer"
              className="absolute -top-4 -left-4 group hidden md:block"
            >
              <div className="absolute -inset-2 bg-[#e8b220]/30 rounded-2xl blur-lg opacity-50" />
              <div className="relative bg-[#111413]/90 backdrop-blur-xl border border-white/20 text-white p-4 rounded-2xl shadow-2xl animate-float-slow">
                <div className="flex items-center gap-2 mb-1">
                  <MapPin className="h-4 w-4 text-[#e8b220]" />
                  <span className="text-sm font-bold">المركز رقم 4</span>
                </div>
                <p className="text-xs text-slate-400">صناعية المهيلب، أم الحمام الشرقي</p>
              </div>
            </a>
          </div>
        </div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-[#111413] to-transparent" />
    </section>
  )
}
