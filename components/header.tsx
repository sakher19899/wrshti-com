"use client"

import type React from "react"

import { useState, useEffect, useCallback } from "react"
import { Phone, Menu, X, Wrench, MessageCircle, Clock, MapPin, ChevronUp } from "lucide-react"
import { Button } from "@/components/ui/button"

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)
  const [activeSection, setActiveSection] = useState("hero")
  const [showScrollTop, setShowScrollTop] = useState(false)

  const handleScroll = useCallback(() => {
    setIsScrolled(window.scrollY > 20)
    setShowScrollTop(window.scrollY > 500)

    const sections = ["hero", "services", "areas", "why-us", "faq", "contact"]
    for (const section of sections) {
      const element = document.getElementById(section)
      if (element) {
        const rect = element.getBoundingClientRect()
        if (rect.top <= 150 && rect.bottom >= 150) {
          setActiveSection(section)
          break
        }
      }
    }
  }, [])

  // Arriving from another page via /#section: re-align once the page has
  // settled, since images loading after the initial jump shift the layout.
  useEffect(() => {
    const id = window.location.hash.slice(1)
    if (!id) return
    const align = () => {
      const el = document.getElementById(id)
      if (el) window.scrollTo({ top: el.getBoundingClientRect().top + window.pageYOffset - 80, behavior: "instant" })
    }
    align()
    // Re-align whenever the page grows/shrinks while it is still loading.
    const ro = new ResizeObserver(align)
    ro.observe(document.body)
    const stop = setTimeout(() => ro.disconnect(), 2500)
    const cancel = () => ro.disconnect()
    window.addEventListener("wheel", cancel, { once: true, passive: true })
    window.addEventListener("touchstart", cancel, { once: true, passive: true })
    return () => {
      clearTimeout(stop)
      ro.disconnect()
      window.removeEventListener("wheel", cancel)
      window.removeEventListener("touchstart", cancel)
    }
  }, [])

  useEffect(() => {
    window.addEventListener("scroll", handleScroll, { passive: true })
    return () => window.removeEventListener("scroll", handleScroll)
  }, [handleScroll])

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" })
  }

  const scrollToSection = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    const targetId = href.split("#")[1] || "hero"
    const element = document.getElementById(targetId)
    const menuWasOpen = isMenuOpen
    setIsMenuOpen(false)
    // On other pages (service/area pages) the section doesn't exist:
    // let the link navigate to the homepage section.
    if (!element) return
    e.preventDefault()
    // The header is sticky, so an open mobile menu pushes the page down.
    // Measure after the menu has collapsed (300ms transition) to avoid overshooting.
    const go = () => {
      const offset = 80
      const offsetPosition = element.getBoundingClientRect().top + window.pageYOffset - offset
      window.scrollTo({ top: offsetPosition, behavior: "smooth" })
    }
    if (menuWasOpen) setTimeout(go, 320)
    else go()
  }

  const navLinks = [
    { href: "/#hero", label: "الرئيسية" },
    { href: "/#services", label: "خدماتنا" },
    { href: "/#areas", label: "مناطق الخدمة" },
    { href: "/#why-us", label: "لماذا نحن" },
    { href: "/#faq", label: "الأسئلة الشائعة" },
    { href: "/#contact", label: "تواصل معنا" },
  ]

  return (
    <>
      {/* Top bar */}
      <div className="hidden md:block relative bg-[#0a0d0c] border-b border-white/10">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between h-10 text-xs">
            <div className="flex items-center gap-6">
              <div className="flex items-center gap-2 text-slate-300">
                <Clock className="h-3.5 w-3.5 text-[#17a673]" />
                <span>يومياً من 9 صباحاً حتى 9 مساءً</span>
              </div>
              <div className="flex items-center gap-2 text-slate-300">
                <MapPin className="h-3.5 w-3.5 text-[#e8b220]" />
                <a href="https://maps.app.goo.gl/k3i1XvGZmLywMFH56" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">
                  المركز رقم 4 - صناعية المهيلب، أم الحمام الشرقي
                </a>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <a
                href="https://wa.me/966505557816"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-slate-300 hover:text-green-400 transition-colors"
              >
                <MessageCircle className="h-3.5 w-3.5" />
                <span>واتساب</span>
              </a>
              <div className="w-px h-4 bg-white/20" />
              <a
                href="tel:0505557816"
                className="flex items-center gap-2 text-slate-300 hover:text-[#17a673] transition-colors"
              >
                <Phone className="h-3.5 w-3.5" />
                <span>0505557816</span>
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Main header */}
      <header
        className={`sticky top-0 z-50 transition-all duration-300 ${
          isScrolled
            ? "bg-[#111413]/95 backdrop-blur-xl border-b border-white/10 shadow-xl"
            : "bg-[#111413]/80 backdrop-blur-md"
        }`}
      >
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between h-16 md:h-18">
            <a href="/" onClick={(e) => scrollToSection(e, "/#hero")} className="flex items-center gap-3 group">
              <img
                src="/logo.svg"
                alt="شعار مركز الهندسة الفاخرة"
                width={44}
                height={44}
                className="h-10 w-10 md:h-11 md:w-11 rounded-xl shadow-lg transform group-hover:scale-105 transition-transform duration-300"
              />
              <div className="flex flex-col">
                <span className="font-extrabold text-base sm:text-lg md:text-xl leading-tight text-white group-hover:text-[#17a673] transition-colors">
                  الهندسة الفاخرة
                </span>
                <span className="text-[10px] sm:text-[11px] text-[#e8b220] font-semibold leading-tight">مركز صيانة السيارات</span>
              </div>
            </a>

            <nav className="hidden lg:flex items-center gap-1">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={(e) => scrollToSection(e, link.href)}
                  className={`relative px-4 py-2 text-sm font-medium transition-all duration-200 rounded-lg ${
                    activeSection === link.href.replace("/#", "")
                      ? "text-white bg-white/10"
                      : "text-slate-300 hover:text-white hover:bg-white/5"
                  }`}
                >
                  {link.label}
                  {activeSection === link.href.replace("/#", "") && (
                    <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-1 h-1 bg-[#17a673] rounded-full" />
                  )}
                </a>
              ))}
            </nav>

            <div className="hidden md:flex items-center gap-3">
              <a href="https://wa.me/966505557816" target="_blank" rel="noopener noreferrer">
                <Button
                  variant="outline"
                  className="border-green-500/30 bg-green-500/10 text-green-400 hover:bg-green-500/20 hover:text-green-300 hover:border-green-500/50 rounded-xl transition-colors duration-200"
                >
                  <MessageCircle className="h-4 w-4 ml-2" />
                  واتساب
                </Button>
              </a>
              <a href="tel:0505557816">
                <Button className="bg-gradient-to-l from-[#17a673] to-[#0b6e4a] hover:from-[#22c08a] hover:to-[#0e7d55] text-white font-bold rounded-xl shadow-lg transition-all duration-200 hover:scale-105">
                  <Phone className="h-4 w-4 ml-2" />
                  0505557816
                </Button>
              </a>
            </div>

            <button
              className="lg:hidden p-2.5 text-white hover:text-[#17a673] transition-colors rounded-xl hover:bg-white/5"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              aria-label="القائمة"
            >
              {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>

          {/* Mobile menu with animation */}
          <nav
            className={`lg:hidden overflow-hidden transition-all duration-300 ease-in-out ${
              isMenuOpen ? "max-h-[500px] opacity-100 py-4 border-t border-white/10" : "max-h-0 opacity-0"
            }`}
          >
            <div className="flex flex-col gap-1">
              {navLinks.map((link, index) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={(e) => scrollToSection(e, link.href)}
                  className={`py-3 px-4 rounded-xl transition-all duration-200 flex items-center gap-3 ${
                    activeSection === link.href.replace("/#", "")
                      ? "text-white bg-white/10"
                      : "text-slate-300 hover:text-white hover:bg-white/5"
                  }`}
                  style={{ transitionDelay: `${index * 50}ms` }}
                >
                  <span
                    className={`w-1.5 h-1.5 rounded-full ${
                      activeSection === link.href.replace("/#", "") ? "bg-[#17a673]" : "bg-slate-500"
                    }`}
                  />
                  {link.label}
                </a>
              ))}
              <div className="flex gap-2 mt-4 pt-4 border-t border-white/10">
                <a href="https://wa.me/966505557816" target="_blank" rel="noopener noreferrer" className="flex-1">
                  <Button
                    variant="outline"
                    className="w-full border-green-500/30 bg-green-500/10 text-green-400 rounded-xl"
                  >
                    <MessageCircle className="h-4 w-4 ml-2" />
                    واتساب
                  </Button>
                </a>
                <a href="tel:0505557816" className="flex-1">
                  <Button className="w-full bg-gradient-to-l from-[#17a673] to-[#0b6e4a] text-white font-bold rounded-xl">
                    <Phone className="h-4 w-4 ml-2" />
                    اتصل الآن
                  </Button>
                </a>
              </div>
            </div>
          </nav>
        </div>
      </header>

      <button
        onClick={scrollToTop}
        className={`fixed bottom-24 left-6 z-40 p-3 rounded-full bg-gradient-to-l from-[#17a673] to-[#0b6e4a] text-white shadow-lg shadow-[#17a673]/30 transition-all duration-300 hover:scale-110 ${
          showScrollTop ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10 pointer-events-none"
        }`}
        aria-label="العودة للأعلى"
      >
        <ChevronUp className="h-5 w-5" />
      </button>
    </>
  )
}
