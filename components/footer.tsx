import { Phone, MessageCircle, MapPin, Wrench, Clock, ArrowUp, ArrowLeft } from "lucide-react"
import Link from "next/link"

const serviceLinks = [
  { slug: "كهربائي-سيارات-متنقل", title: "كهربائي سيارات متنقل" },
  { slug: "ميكانيكي-متنقل", title: "ميكانيكي سيارات متنقل" },
  { slug: "فحص-كمبيوتر-السيارة", title: "فحص كمبيوتر السيارة" },
  { slug: "تغيير-فحمات", title: "تغيير فحمات ومقصات" },
  { slug: "توضيب-قير", title: "توضيب قير ومكينة" },
  { slug: "سمكرة-ودهان", title: "سمكرة ودهان" },
  { slug: "صيانة-مرسيدس", title: "صيانة مرسيدس" },
  { slug: "صيانة-بي-ام-دبليو", title: "صيانة بي إم دبليو" },
  { slug: "فحص-السيارة-قبل-الشراء", title: "فحص السيارة قبل الشراء" },
]

const areaLinks = [
  { slug: "حي-الملقا", title: "حي الملقا" },
  { slug: "حي-الياسمين", title: "حي الياسمين" },
  { slug: "ام-الحمام-الشرقي", title: "أم الحمام الشرقي" },
  { slug: "حي-العارض", title: "حي العارض" },
]

export function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-[#0a0d0c] to-[#111413]">
        <div className="absolute bottom-0 right-0 w-[300px] sm:w-[400px] md:w-[600px] h-[200px] sm:h-[300px] md:h-[400px] bg-[#17a673] rounded-full blur-[150px] sm:blur-[200px] opacity-10" />
        <div className="absolute top-0 left-0 w-[200px] sm:w-[300px] md:w-[400px] h-[150px] sm:h-[200px] md:h-[300px] bg-[#0b6e4a] rounded-full blur-[100px] sm:blur-[150px] opacity-10" />
        <div
          className="absolute inset-0 opacity-[0.02]"
          style={{
            backgroundImage: `linear-gradient(#17a673 1px, transparent 1px), linear-gradient(90deg, #17a673 1px, transparent 1px)`,
            backgroundSize: "60px 60px",
          }}
        />
      </div>

      <a
        href="#"
        className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 w-10 h-10 sm:w-12 sm:h-12 md:w-14 md:h-14 bg-gradient-to-l from-[#17a673] to-[#0b6e4a] rounded-xl sm:rounded-2xl flex items-center justify-center shadow-xl shadow-[#17a673]/30 hover:scale-110 transition-transform z-10"
      >
        <ArrowUp className="h-4 w-4 sm:h-5 sm:w-5 md:h-6 md:w-6 text-white" />
      </a>

      <div className="container mx-auto px-4 sm:px-6 py-12 sm:py-16 md:py-20 relative">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 sm:gap-10 md:gap-12">
          {/* Logo & About */}
          <div className="sm:col-span-2 lg:col-span-1">
            <div className="flex items-center gap-3 mb-4 sm:mb-6">
              <img
                src="/logo.svg"
                alt="شعار مركز الهندسة الفاخرة"
                width={52}
                height={52}
                className="h-11 w-11 sm:h-13 sm:w-13 rounded-xl shadow-lg shadow-[#17a673]/20"
              />
              <div>
                <span className="font-black text-lg sm:text-xl text-white block">مركز الهندسة الفاخرة</span>
                <span className="text-[10px] sm:text-xs text-[#e8b220]">لصيانة السيارات · Luxury Engineering</span>
              </div>
            </div>
            <p className="text-slate-400 leading-relaxed mb-4 sm:mb-6 text-sm sm:text-base">
              مركز الهندسة الفاخرة لصيانة السيارات - فحص كمبيوتر، ميكانيكا وكهرباء السيارات في المركز رقم 4 بصناعية
              المهيلب، مع خدمة ورشة متنقلة تصل إليك أينما كنت في الرياض.
            </p>
            <div className="flex gap-3">
              <a
                href="tel:0505557816"
                className="w-9 h-9 sm:w-10 sm:h-10 bg-white/5 hover:bg-[#17a673]/20 rounded-lg sm:rounded-xl flex items-center justify-center transition-colors border border-white/10"
              >
                <Phone className="h-4 w-4 sm:h-5 sm:w-5 text-[#17a673]" />
              </a>
              <a
                href="https://wa.me/966505557816"
                className="w-9 h-9 sm:w-10 sm:h-10 bg-white/5 hover:bg-emerald-500/20 rounded-lg sm:rounded-xl flex items-center justify-center transition-colors border border-white/10"
              >
                <MessageCircle className="h-4 w-4 sm:h-5 sm:w-5 text-emerald-400" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-bold text-base sm:text-lg mb-4 sm:mb-6 text-white flex items-center gap-2">
              <span className="w-6 sm:w-8 h-1 bg-gradient-to-l from-[#17a673] to-[#0b6e4a] rounded-full" />
              روابط سريعة
            </h3>
            <ul className="space-y-3 sm:space-y-4">
              {[
                { href: "/#services", label: "خدماتنا" },
                { href: "/#areas", label: "مناطق الخدمة" },
                { href: "/#why-us", label: "لماذا نحن" },
                { href: "/#faq", label: "الأسئلة الشائعة" },
                { href: "/#contact", label: "تواصل معنا" },
              ].map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-slate-400 hover:text-[#17a673] transition-colors flex items-center gap-2 sm:gap-3 group text-sm sm:text-base"
                  >
                    <span className="w-1.5 h-1.5 sm:w-2 sm:h-2 bg-slate-600 rounded-full group-hover:bg-[#17a673] transition-colors" />
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services - روابط داخلية للخدمات */}
          <div>
            <h3 className="font-bold text-base sm:text-lg mb-4 sm:mb-6 text-white flex items-center gap-2">
              <span className="w-6 sm:w-8 h-1 bg-gradient-to-l from-[#17a673] to-[#0b6e4a] rounded-full" />
              خدماتنا
            </h3>
            <ul className="space-y-3 sm:space-y-4 text-slate-400">
              {serviceLinks.map((service, i) => (
                <li key={i}>
                  <Link
                    href={`/خدمات/${service.slug}`}
                    className="flex items-center gap-2 sm:gap-3 hover:text-[#17a673] transition-colors group text-sm sm:text-base"
                  >
                    <span className="w-1.5 h-1.5 sm:w-2 sm:h-2 bg-slate-600 rounded-full group-hover:bg-[#17a673] transition-colors" />
                    {service.title}
                    <ArrowLeft className="h-3 w-3 opacity-0 group-hover:opacity-100 transition-opacity" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-bold text-base sm:text-lg mb-4 sm:mb-6 text-white flex items-center gap-2">
              <span className="w-6 sm:w-8 h-1 bg-gradient-to-l from-[#17a673] to-[#0b6e4a] rounded-full" />
              تواصل معنا
            </h3>
            <ul className="space-y-4 sm:space-y-5">
              <li>
                <a
                  href="tel:0505557816"
                  className="flex items-center gap-3 sm:gap-4 text-slate-400 hover:text-[#17a673] transition-colors group"
                >
                  <div className="bg-white/5 p-2.5 sm:p-3 rounded-lg sm:rounded-xl group-hover:bg-[#17a673]/20 transition-colors border border-white/10">
                    <Phone className="h-4 w-4 sm:h-5 sm:w-5" />
                  </div>
                  <span dir="ltr" className="font-bold text-sm sm:text-base">
                    0505557816
                  </span>
                </a>
              </li>
              <li>
                <a
                  href="https://wa.me/966505557816"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 sm:gap-4 text-slate-400 hover:text-emerald-400 transition-colors group"
                >
                  <div className="bg-white/5 p-2.5 sm:p-3 rounded-lg sm:rounded-xl group-hover:bg-emerald-500/20 transition-colors border border-white/10">
                    <MessageCircle className="h-4 w-4 sm:h-5 sm:w-5" />
                  </div>
                  <span className="text-sm sm:text-base">واتساب</span>
                </a>
              </li>
              <li>
                <a
                  href="https://maps.app.goo.gl/k3i1XvGZmLywMFH56"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 sm:gap-4 text-slate-400 hover:text-[#17a673] transition-colors group"
                >
                  <div className="bg-white/5 p-2.5 sm:p-3 rounded-lg sm:rounded-xl group-hover:bg-[#17a673]/20 transition-colors border border-white/10">
                    <MapPin className="h-4 w-4 sm:h-5 sm:w-5" />
                  </div>
                  <span className="text-sm sm:text-base">المركز رقم 4 - صناعية المهيلب، حي أم الحمام الشرقي - الرياض</span>
                </a>
              </li>
              <li>
                <div className="flex items-center gap-3 sm:gap-4 text-slate-400">
                  <div className="bg-white/5 p-2.5 sm:p-3 rounded-lg sm:rounded-xl border border-white/10">
                    <Clock className="h-4 w-4 sm:h-5 sm:w-5" />
                  </div>
                  <span className="text-sm sm:text-base">يومياً من 9 صباحاً حتى 9 مساءً</span>
                </div>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/10 mt-10 sm:mt-12 md:mt-16 pt-6 sm:pt-8">
          <div className="mb-6">
            <h4 className="text-white font-bold text-sm sm:text-base mb-3 sm:mb-4">مناطق الخدمة:</h4>
            <div className="flex flex-wrap gap-2 sm:gap-3">
              {areaLinks.map((area, i) => (
                <Link
                  key={i}
                  href={`/مناطق/${area.slug}`}
                  className="text-xs sm:text-sm text-slate-400 hover:text-[#17a673] transition-colors bg-white/5 px-3 py-1.5 rounded-full border border-white/10 hover:border-[#17a673]/50"
                >
                  {area.title}
                </Link>
              ))}
            </div>
          </div>

          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-slate-500 text-xs sm:text-sm flex flex-wrap items-center justify-center md:justify-start gap-1 sm:gap-2">
              تصميم وتطوير{" "}
              <a
                href="https://www.sakhrs.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#17a673] hover:text-[#0b6e4a] transition-colors font-bold"
              >
                sakhr
              </a>
              <span className="mx-1 sm:mx-2">|</span>© {currentYear} مركز الهندسة الفاخرة لصيانة السيارات
            </p>
            <p className="text-[10px] sm:text-xs text-slate-600 text-center md:text-right">
              مركز الهندسة الفاخرة | فحص كمبيوتر | ميكانيكا وكهرباء السيارات | ورشة متنقلة في الرياض
            </p>
          </div>
        </div>
      </div>
    </footer>
  )
}
