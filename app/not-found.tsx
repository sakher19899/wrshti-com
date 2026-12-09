import Link from "next/link"
import type { Metadata } from "next"
import { Phone, MessageCircle, Home, Wrench } from "lucide-react"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { WhatsAppButton } from "@/components/whatsapp-button"

export const metadata: Metadata = {
  title: "الصفحة غير موجودة | مركز الهندسة الفاخرة لصيانة السيارات",
  robots: { index: false, follow: true },
}

const quickLinks = [
  { href: "/#services", label: "خدماتنا" },
  { href: "/#areas", label: "مناطق الخدمة" },
  { href: "/#contact", label: "اطلب ورشة متنقلة" },
  { href: "/#location", label: "موقع المركز" },
]

export default function NotFound() {
  return (
    <div dir="rtl" className="min-h-screen bg-background text-foreground flex flex-col">
      <Header />
      <main className="flex-1 relative overflow-hidden bg-[#0a0d0c]">
        <div className="absolute inset-0">
          <div className="absolute top-1/4 -left-20 w-96 h-96 bg-[#17a673]/20 rounded-full blur-[100px]" />
          <div className="absolute bottom-0 -right-20 w-96 h-96 bg-[#e8b220]/10 rounded-full blur-[100px]" />
        </div>
        <div className="container mx-auto px-4 py-20 md:py-28 relative text-center">
          <div className="inline-flex items-center justify-center w-20 h-20 rounded-2xl bg-gradient-to-br from-[#17a673] to-[#0b6e4a] shadow-xl shadow-[#17a673]/30 mb-8">
            <Wrench className="h-10 w-10 text-white" />
          </div>
          <p className="text-7xl md:text-8xl font-black text-transparent bg-clip-text bg-gradient-to-l from-[#17a673] to-[#e8b220] mb-4">
            404
          </p>
          <h1 className="text-2xl md:text-4xl font-black text-white mb-4">عذراً، هذه الصفحة غير موجودة</h1>
          <p className="text-slate-400 text-base md:text-lg max-w-xl mx-auto mb-10">
            ربما تم نقل الصفحة أو أن الرابط غير صحيح. يمكنك العودة للرئيسية أو التواصل معنا مباشرة وسنساعدك فوراً.
          </p>

          <div className="flex flex-col sm:flex-row gap-3 justify-center mb-10">
            <Link
              href="/"
              className="inline-flex items-center justify-center gap-2 bg-gradient-to-l from-[#f0c040] via-[#e8b220] to-[#c98a00] text-[#111413] font-black px-8 py-4 rounded-2xl shadow-xl shadow-amber-500/20 hover:scale-105 transition-transform"
            >
              <Home className="h-5 w-5" />
              الصفحة الرئيسية
            </Link>
            <a
              href="tel:0505557816"
              className="inline-flex items-center justify-center gap-2 bg-gradient-to-l from-[#17a673] to-[#0b6e4a] text-white font-bold px-8 py-4 rounded-2xl hover:scale-105 transition-transform"
            >
              <Phone className="h-5 w-5" />
              اتصل: 0505557816
            </a>
            <a
              href="https://wa.me/966505557816"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 bg-[#25D366] text-white font-bold px-8 py-4 rounded-2xl hover:scale-105 transition-transform"
            >
              <MessageCircle className="h-5 w-5" />
              واتساب
            </a>
          </div>

          <div className="flex flex-wrap gap-2 justify-center">
            {quickLinks.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                className="text-sm text-slate-300 bg-white/5 border border-white/10 hover:border-[#17a673]/60 hover:text-white px-4 py-2 rounded-full transition-colors"
              >
                {l.label}
              </Link>
            ))}
          </div>
        </div>
      </main>
      <Footer />
      <WhatsAppButton />
    </div>
  )
}
