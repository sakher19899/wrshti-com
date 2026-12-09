"use client"

import { useState, useEffect } from "react"
import { MessageCircle, X } from "lucide-react"

export function WhatsAppButton() {
  const [showTooltip, setShowTooltip] = useState(false)
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const showTimer = setTimeout(() => setIsVisible(true), 2000)
    const tooltipTimer = setTimeout(() => setShowTooltip(true), 5000)
    const hideTooltipTimer = setTimeout(() => setShowTooltip(false), 12000)

    return () => {
      clearTimeout(showTimer)
      clearTimeout(tooltipTimer)
      clearTimeout(hideTooltipTimer)
    }
  }, [])

  return (
    <div
      className={`fixed bottom-6 left-6 z-50 transition-all duration-500 ${
        isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
      }`}
    >
      <div
        className={`absolute bottom-full left-0 mb-3 transition-all duration-300 ${
          showTooltip ? "opacity-100 translate-y-0" : "opacity-0 translate-y-2 pointer-events-none"
        }`}
      >
        <div className="bg-white rounded-2xl shadow-2xl p-4 min-w-[220px] border border-slate-100 relative">
          <button
            onClick={() => setShowTooltip(false)}
            className="absolute top-2 left-2 p-1 rounded-full hover:bg-slate-100 transition-colors"
            aria-label="إغلاق"
          >
            <X className="h-3 w-3 text-slate-400" />
          </button>
          <p className="text-sm font-bold text-slate-800 mb-1">هل تحتاج مساعدة؟</p>
          <p className="text-xs text-slate-500">تواصل معنا الآن عبر واتساب</p>
          <div className="absolute bottom-0 left-6 transform translate-y-1/2 rotate-45 w-3 h-3 bg-white border-r border-b border-slate-100" />
        </div>
      </div>

      <a
        href="https://wa.me/966562209221"
        target="_blank"
        rel="noopener noreferrer"
        className="group block"
        aria-label="تواصل عبر واتساب"
        onClick={() => setShowTooltip(false)}
      >
        <div className="relative">
          {/* Glow effect */}
          <div className="absolute inset-0 bg-[#25D366] rounded-full blur-lg opacity-50 group-hover:opacity-75 transition-opacity" />
          {/* Button */}
          <div className="relative bg-[#25D366] text-white p-4 rounded-full shadow-2xl hover:scale-110 transition-all duration-300 animate-pulse-glow">
            <MessageCircle className="h-7 w-7" />
          </div>
          {/* Ping effect */}
          <span className="absolute top-0 right-0 flex h-3 w-3">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-white opacity-75"></span>
            <span className="relative inline-flex rounded-full h-3 w-3 bg-white"></span>
          </span>
        </div>
      </a>
    </div>
  )
}
