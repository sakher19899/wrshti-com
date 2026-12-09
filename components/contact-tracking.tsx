"use client"

import { useEffect } from "react"

// Google Ads account already loaded in app/layout.tsx
const ADS_ID = "AW-17797800521"

// Conversion labels from Google Ads (Goals → Conversions → the action → "Tag setup").
// Set them in Vercel → Settings → Environment Variables, then redeploy.
const CALL_LABEL = process.env.NEXT_PUBLIC_ADS_CALL_LABEL || ""
const WHATSAPP_LABEL = process.env.NEXT_PUBLIC_ADS_WHATSAPP_LABEL || ""

type Gtag = (...args: unknown[]) => void

export function trackContact(kind: "call" | "whatsapp", source: string) {
  const gtag = (window as unknown as { gtag?: Gtag }).gtag
  if (typeof gtag !== "function") return
  // Named event (visible in Google Ads/GA as a custom event)
  gtag("event", kind === "call" ? "click_call" : "click_whatsapp", {
    event_category: "contact",
    event_label: source,
  })
  // Real Google Ads conversion, once a label is configured
  const label = kind === "call" ? CALL_LABEL : WHATSAPP_LABEL
  if (label) gtag("event", "conversion", { send_to: `${ADS_ID}/${label}` })
}

// Tracks every phone / WhatsApp link on every page without touching each button.
export function ContactTracking() {
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const a = (e.target as HTMLElement | null)?.closest?.("a[href]") as HTMLAnchorElement | null
      if (!a) return
      const href = a.getAttribute("href") || ""
      const source = window.location.pathname
      if (href.startsWith("tel:")) trackContact("call", source)
      else if (href.includes("wa.me/")) trackContact("whatsapp", source)
    }
    document.addEventListener("click", onClick, { capture: true })
    return () => document.removeEventListener("click", onClick, { capture: true })
  }, [])
  return null
}
