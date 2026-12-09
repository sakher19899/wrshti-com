"use client"

import { useState } from "react"
import {
  Phone,
  MessageCircle,
  MapPin,
  Clock,
  Sparkles,
  CheckCircle,
  Car,
  Wrench,
  Navigation,
  ChevronLeft,
  ChevronRight,
  RotateCcw,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import Image from "next/image"
import { trackContact } from "@/components/contact-tracking"

const carBrands = [
  "تويوتا",
  "لكزس",
  "مرسيدس",
  "بي إم دبليو",
  "جي إم سي",
  "هيونداي",
  "نيسان",
  "أخرى",
  // shown after "ماركات أكثر"
  "بورش",
  "أودي",
  "هوندا",
  "كيا",
  "شيفروليه",
  "فورد",
  "دودج",
  "جيب",
  "مازدا",
  "ميتسوبيشي",
  "ام جي",
  "شانجان",
  "جيلي",
  "هافال",
]
const TOP_BRANDS = 8

const services = [
  "تغيير زيت",
  "فحص كمبيوتر",
  "كهربائي سيارات",
  "تبديل بطارية",
  "تنظيف ثروتل",
  "برمجة سيارات",
  "تبديل بواجي",
  "فحص شامل",
  "صيانة فرامل",
  "تعبئة فريون",
  "تغيير فلاتر",
  "إصلاح عطل",
]

const areas = [
  "حي الملقا",
  "حي الياسمين",
  "حي النرجس",
  "حي العارض",
  "حي القيروان",
  "حي الصحافة",
  "حي النخيل",
  "حي الوادي",
  "أم الحمام الشرقي",
  "أم الحمام الغربي",
  "صناعية أم الحمام",
  "حي الدرعية",
  "حي السويدي",
  "حي ظهرة لبن",
  "حي العريجاء",
  "أخرى",
]

export function ContactSection() {
  const [step, setStep] = useState(1)
  const [showAllBrands, setShowAllBrands] = useState(false)
  const [formData, setFormData] = useState({
    carBrand: "",
    service: "",
    area: "",
    urgency: "",
  })
  const [isSubmitting, setIsSubmitting] = useState(false)

  const handleSelection = (field: keyof typeof formData, value: string) => {
    setFormData({ ...formData, [field]: value })
    if (step < 4) {
      setTimeout(() => setStep(step + 1), 300)
    }
  }

  const resetForm = () => {
    setFormData({ carBrand: "", service: "", area: "", urgency: "" })
    setStep(1)
  }

  const handleSubmit = () => {
    setIsSubmitting(true)
    const message = `طلب خدمة - مركز الهندسة الفاخرة لصيانة السيارات:
━━━━━━━━━━━━━━━
🚗 السيارة: ${formData.carBrand}
🔧 الخدمة: ${formData.service}
📍 الحي: ${formData.area}
⏰ الاستعجال: ${formData.urgency}
━━━━━━━━━━━━━━━`

    trackContact("whatsapp", "order-form")
    setTimeout(() => {
      window.open(`https://wa.me/966505557816?text=${encodeURIComponent(message)}`, "_blank")
      setIsSubmitting(false)
    }, 500)
  }

  const nextStep = () => setStep((prev) => Math.min(prev + 1, 4))
  const prevStep = () => setStep((prev) => Math.max(prev - 1, 1))

  const isStepComplete = (stepNum: number) => {
    switch (stepNum) {
      case 1:
        return formData.carBrand !== ""
      case 2:
        return formData.service !== ""
      case 3:
        return formData.area !== ""
      case 4:
        return formData.urgency !== ""
      default:
        return false
    }
  }

  const isFormValid = formData.carBrand && formData.service && formData.area && formData.urgency

  const progressPercentage =
    [formData.carBrand, formData.service, formData.area, formData.urgency].filter(Boolean).length * 25

  const contactInfo = [
    { icon: Phone, title: "اتصل بنا", value: "0505557816", href: "tel:0505557816", color: "from-[#17a673] to-[#0b6e4a]" },
    {
      icon: MessageCircle,
      title: "واتساب",
      value: "راسلنا الآن",
      href: "https://wa.me/966505557816",
      color: "from-green-500 to-emerald-500",
    },
    {
      icon: MapPin,
      title: "موقعنا",
      value: "المركز 4 - صناعية المهيلب، أم الحمام الشرقي",
      href: "https://maps.app.goo.gl/k3i1XvGZmLywMFH56",
      color: "from-[#e8b220] to-[#c98a00]",
    },
    { icon: Clock, title: "ساعات العمل", value: "9 صباحاً - 9 مساءً", href: "#contact", color: "from-[#1d2421] to-[#3a4540]" },
  ]

  const steps = [
    { num: 1, title: "السيارة", icon: Car },
    { num: 2, title: "الخدمة", icon: Wrench },
    { num: 3, title: "الموقع", icon: Navigation },
    { num: 4, title: "الوقت", icon: Clock },
  ]

  return (
    <section id="contact" className="py-24 md:py-32 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-slate-50 via-emerald-50/30 to-slate-50">
        <div className="absolute top-0 right-1/4 w-[500px] h-[500px] bg-[#17a673]/10 rounded-full blur-[120px] animate-glow-pulse" />
        <div className="absolute bottom-0 left-1/4 w-[400px] h-[400px] bg-[#0b6e4a]/10 rounded-full blur-[100px] animate-glow-pulse delay-500" />
      </div>

      <div className="container mx-auto px-4 relative">
        <div className="text-center mb-16">
          <span className="inline-flex items-center gap-2 bg-gradient-to-l from-[#17a673] to-[#0b6e4a] text-white px-6 py-3 rounded-full text-sm font-bold mb-8 shadow-xl shadow-[#17a673]/30">
            <Sparkles className="h-4 w-4" />
            تواصل معنا
          </span>
          <h2 className="text-4xl md:text-5xl font-black text-[#111413] mb-6">
            اطلب <span className="text-gradient-animated">ورشة متنقلة</span> الآن
          </h2>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">4 خطوات سهلة فقط - اختر ولا تكتب شيء</p>
        </div>

        <div className="grid lg:grid-cols-2 gap-10 [&>*]:min-w-0">
          <Card className="border-0 shadow-2xl bg-white rounded-[2rem] overflow-hidden">
            <div className="h-2 bg-slate-100 relative overflow-hidden">
              <div
                className="absolute inset-y-0 right-0 bg-gradient-to-l from-[#17a673] to-[#0b6e4a] transition-all duration-500 ease-out"
                style={{ width: `${progressPercentage}%` }}
              />
            </div>
            <CardContent className="p-4 sm:p-6 md:p-8">
              {/* Progress Steps */}
              <div className="flex items-center justify-between mb-8 sm:px-2">
                {steps.map((s, index) => (
                  <div key={s.num} className="flex items-center">
                    <button
                      onClick={() => setStep(s.num)}
                      className={`flex flex-col items-center gap-2 transition-all duration-300 ${
                        step === s.num ? "scale-110" : ""
                      }`}
                      disabled={!isStepComplete(s.num - 1) && s.num > 1 && !isStepComplete(s.num)}
                    >
                      <div
                        className={`w-11 h-11 sm:w-12 sm:h-12 md:w-14 md:h-14 rounded-2xl flex items-center justify-center transition-all duration-300 ${
                          isStepComplete(s.num)
                            ? "bg-gradient-to-l from-emerald-500 to-green-500 text-white shadow-lg shadow-emerald-500/30"
                            : step === s.num
                              ? "bg-gradient-to-l from-[#17a673] to-[#0b6e4a] text-white shadow-lg shadow-[#17a673]/30"
                              : "bg-slate-100 text-slate-400"
                        }`}
                      >
                        {isStepComplete(s.num) ? <CheckCircle className="h-6 w-6" /> : <s.icon className="h-6 w-6" />}
                      </div>
                      <span className={`text-xs font-bold ${step === s.num ? "text-[#0b6e4a]" : "text-slate-400"}`}>
                        {s.title}
                      </span>
                    </button>
                    {index < steps.length - 1 && (
                      <div
                        className={`w-3 sm:w-8 md:w-12 h-1 mx-0.5 sm:mx-1 rounded-full transition-all duration-300 ${
                          isStepComplete(s.num) ? "bg-emerald-500" : "bg-slate-200"
                        }`}
                      />
                    )}
                  </div>
                ))}
              </div>

              {/* Step Content */}
              <div className="min-h-[320px]">
                {/* Step 1: Car Brand */}
                {step === 1 && (
                  <div className="animate-in fade-in slide-in-from-left-4 duration-300">
                    <h3 className="text-xl font-bold text-[#111413] mb-6 flex items-center gap-3">
                      <Car className="h-6 w-6 text-[#17a673]" />
                      اختر نوع سيارتك
                    </h3>
                    <div className="grid grid-cols-3 sm:grid-cols-4 gap-2">
                      {(showAllBrands ? carBrands : carBrands.slice(0, TOP_BRANDS)).map((brand) => (
                        <button
                          key={brand}
                          type="button"
                          onClick={() => handleSelection("carBrand", brand)}
                          className={`p-3 rounded-xl text-sm font-medium transition-all duration-300 border-2 ${
                            formData.carBrand === brand
                              ? "bg-gradient-to-l from-[#17a673] to-[#0b6e4a] text-white border-transparent shadow-lg shadow-[#17a673]/30 scale-105"
                              : "bg-slate-50 text-slate-700 border-slate-200 hover:border-[#17a673] hover:bg-emerald-50 hover:scale-105 active:scale-95"
                          }`}
                        >
                          {brand}
                        </button>
                      ))}
                    </div>
                    {!showAllBrands && (
                      <button
                        type="button"
                        onClick={() => setShowAllBrands(true)}
                        className="mt-3 w-full p-3 rounded-xl text-sm font-bold text-[#0b6e4a] border-2 border-dashed border-[#17a673]/40 hover:bg-[#17a673]/5 transition-colors"
                      >
                        ماركات أكثر +
                      </button>
                    )}
                  </div>
                )}

                {/* Step 2: Service */}
                {step === 2 && (
                  <div className="animate-in fade-in slide-in-from-left-4 duration-300">
                    <h3 className="text-xl font-bold text-[#111413] mb-6 flex items-center gap-3">
                      <Wrench className="h-6 w-6 text-[#17a673]" />
                      اختر الخدمة المطلوبة
                    </h3>
                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                      {services.map((service) => (
                        <button
                          key={service}
                          type="button"
                          onClick={() => handleSelection("service", service)}
                          className={`p-4 rounded-xl text-sm font-bold transition-all duration-300 border-2 ${
                            formData.service === service
                              ? "bg-gradient-to-l from-[#17a673] to-[#0b6e4a] text-white border-transparent shadow-lg shadow-[#17a673]/30 scale-105"
                              : "bg-slate-50 text-slate-700 border-slate-200 hover:border-[#17a673] hover:bg-emerald-50 hover:scale-105 active:scale-95"
                          }`}
                        >
                          {service}
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {/* Step 3: Area */}
                {step === 3 && (
                  <div className="animate-in fade-in slide-in-from-left-4 duration-300">
                    <h3 className="text-xl font-bold text-[#111413] mb-6 flex items-center gap-3">
                      <Navigation className="h-6 w-6 text-[#17a673]" />
                      اختر حيك أو منطقتك
                    </h3>
                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                      {areas.map((area) => (
                        <button
                          key={area}
                          type="button"
                          onClick={() => handleSelection("area", area)}
                          className={`p-4 rounded-xl text-sm font-bold transition-all duration-300 border-2 ${
                            formData.area === area
                              ? "bg-gradient-to-l from-[#17a673] to-[#0b6e4a] text-white border-transparent shadow-lg shadow-[#17a673]/30 scale-105"
                              : "bg-slate-50 text-slate-700 border-slate-200 hover:border-[#17a673] hover:bg-emerald-50 hover:scale-105 active:scale-95"
                          }`}
                        >
                          {area}
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {/* Step 4: Urgency */}
                {step === 4 && (
                  <div className="animate-in fade-in slide-in-from-left-4 duration-300">
                    <h3 className="text-xl font-bold text-[#111413] mb-6 flex items-center gap-3">
                      <Clock className="h-6 w-6 text-[#17a673]" />
                      متى تحتاج الخدمة؟
                    </h3>
                    <div className="grid grid-cols-1 gap-4">
                      <button
                        type="button"
                        onClick={() => setFormData({ ...formData, urgency: "عاجل الآن" })}
                        className={`p-6 rounded-2xl text-lg font-bold transition-all duration-300 border-2 flex items-center justify-center gap-3 ${
                          formData.urgency === "عاجل الآن"
                            ? "bg-gradient-to-l from-red-500 to-rose-500 text-white border-transparent shadow-xl shadow-red-500/30 scale-[1.02]"
                            : "bg-red-50 text-red-600 border-red-200 hover:border-red-400 hover:bg-red-100 hover:scale-[1.02] active:scale-100"
                        }`}
                      >
                        <span className="text-2xl">🚨</span>
                        عاجل - أحتاجكم الآن
                      </button>
                      <button
                        type="button"
                        onClick={() => setFormData({ ...formData, urgency: "خلال اليوم" })}
                        className={`p-6 rounded-2xl text-lg font-bold transition-all duration-300 border-2 flex items-center justify-center gap-3 ${
                          formData.urgency === "خلال اليوم"
                            ? "bg-gradient-to-l from-amber-500 to-orange-500 text-white border-transparent shadow-xl shadow-amber-500/30 scale-[1.02]"
                            : "bg-amber-50 text-amber-600 border-amber-200 hover:border-amber-400 hover:bg-amber-100 hover:scale-[1.02] active:scale-100"
                        }`}
                      >
                        <span className="text-2xl">📅</span>
                        خلال اليوم
                      </button>
                      <button
                        type="button"
                        onClick={() => setFormData({ ...formData, urgency: "حجز موعد" })}
                        className={`p-6 rounded-2xl text-lg font-bold transition-all duration-300 border-2 flex items-center justify-center gap-3 ${
                          formData.urgency === "حجز موعد"
                            ? "bg-gradient-to-l from-[#17a673] to-[#0b6e4a] text-white border-transparent shadow-xl shadow-[#17a673]/30 scale-[1.02]"
                            : "bg-emerald-50 text-emerald-700 border-emerald-200 hover:border-emerald-400 hover:bg-emerald-100 hover:scale-[1.02] active:scale-100"
                        }`}
                      >
                        <span className="text-2xl">🗓️</span>
                        أريد حجز موعد لاحقاً
                      </button>
                    </div>
                  </div>
                )}
              </div>

              {/* Navigation & Summary */}
              <div className="mt-6 space-y-4">
                {/* Summary */}
                {(formData.carBrand || formData.service || formData.area || formData.urgency) && (
                  <div className="bg-gradient-to-l from-slate-50 to-slate-100 p-4 rounded-2xl border border-slate-200">
                    <div className="flex items-center justify-between mb-2">
                      <p className="text-xs font-bold text-slate-500">اختياراتك:</p>
                      <button
                        onClick={resetForm}
                        className="text-xs text-slate-400 hover:text-red-500 transition-colors flex items-center gap-1"
                      >
                        <RotateCcw className="h-3 w-3" />
                        إعادة
                      </button>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {formData.carBrand && (
                        <span className="bg-white px-3 py-1.5 rounded-lg text-sm font-medium text-slate-700 shadow-sm">
                          {formData.carBrand}
                        </span>
                      )}
                      {formData.service && (
                        <span className="bg-white px-3 py-1.5 rounded-lg text-sm font-medium text-slate-700 shadow-sm">
                          {formData.service}
                        </span>
                      )}
                      {formData.area && (
                        <span className="bg-white px-3 py-1.5 rounded-lg text-sm font-medium text-slate-700 shadow-sm">
                          {formData.area}
                        </span>
                      )}
                      {formData.urgency && (
                        <span
                          className={`px-3 py-1.5 rounded-lg text-sm font-bold shadow-sm ${
                            formData.urgency === "عاجل الآن"
                              ? "bg-red-100 text-red-600"
                              : formData.urgency === "خلال اليوم"
                                ? "bg-amber-100 text-amber-600"
                                : "bg-emerald-100 text-emerald-700"
                          }`}
                        >
                          {formData.urgency}
                        </span>
                      )}
                    </div>
                  </div>
                )}

                {/* Navigation Buttons */}
                <div className="flex gap-3">
                  {step > 1 && (
                    <Button
                      type="button"
                      variant="outline"
                      onClick={prevStep}
                      className="flex-1 h-14 rounded-xl text-base font-bold border-2 border-slate-200 hover:border-[#17a673] hover:bg-emerald-50 bg-transparent"
                    >
                      <ChevronRight className="h-5 w-5 ml-2" />
                      السابق
                    </Button>
                  )}

                  {step < 4 && isStepComplete(step) && (
                    <Button
                      type="button"
                      onClick={nextStep}
                      className="flex-1 h-14 rounded-xl text-base font-bold bg-gradient-to-l from-[#17a673] to-[#0b6e4a] hover:opacity-90 text-white shadow-lg shadow-[#17a673]/30"
                    >
                      التالي
                      <ChevronLeft className="h-5 w-5 mr-2" />
                    </Button>
                  )}

                  {isFormValid && (
                    <Button
                      type="button"
                      onClick={handleSubmit}
                      disabled={isSubmitting}
                      className="flex-1 h-14 rounded-xl text-base font-bold bg-gradient-to-l from-emerald-500 to-green-500 hover:opacity-90 text-white shadow-xl shadow-emerald-500/30 disabled:opacity-70"
                    >
                      {isSubmitting ? (
                        <span className="flex items-center gap-2">
                          <span className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                          جاري الإرسال...
                        </span>
                      ) : (
                        <>
                          <MessageCircle className="h-5 w-5 ml-2" />
                          إرسال عبر واتساب
                        </>
                      )}
                    </Button>
                  )}
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Contact Info Cards */}
          <div className="space-y-6">
            <div className="relative rounded-[2rem] overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-br from-[#111413] to-[#1d2421]">
                <div className="absolute inset-0 opacity-30 animate-glow-pulse">
                  <div className="absolute top-0 right-0 w-full h-full bg-[#17a673] rounded-full blur-[100px]" />
                </div>
                <div
                  className="absolute inset-0 opacity-10"
                  style={{
                    backgroundImage: `radial-gradient(circle, #17a673 1px, transparent 1px)`,
                    backgroundSize: "30px 30px",
                  }}
                />
              </div>
              <div className="relative p-6 sm:p-10 md:p-12 text-center">
                <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-l from-[#17a673] to-[#0b6e4a] rounded-2xl mb-6 shadow-xl shadow-[#17a673]/40 animate-bounce-soft">
                  <Phone className="h-10 w-10 text-white" />
                </div>
                <p className="text-lg text-slate-400 mb-4">للتواصل المباشر</p>
                <a
                  href="tel:0505557816"
                  className="text-4xl sm:text-5xl md:text-6xl font-black text-gradient hover:opacity-80 transition-opacity block"
                  dir="ltr"
                >
                  0505557816
                </a>
                <p className="mt-6 text-slate-400 flex items-center justify-center gap-2">
                  <CheckCircle className="h-5 w-5 text-emerald-400" />
                  نسعد بخدمتكم يومياً من 9 صباحاً حتى 9 مساءً
                </p>
              </div>
            </div>

            <div className="grid sm:grid-cols-2 gap-4">
              {contactInfo.map((info, index) => (
                <a key={index} href={info.href} target={info.href.startsWith("http") ? "_blank" : undefined}>
                  <Card className="group hover:shadow-xl transition-all duration-300 border-2 border-slate-100 hover:border-[#17a673]/30 h-full rounded-2xl bg-white overflow-hidden card-hover">
                    <CardContent className="p-5 flex items-center gap-4">
                      <div
                        className={`bg-gradient-to-l ${info.color} p-4 rounded-xl shadow-lg group-hover:scale-110 transition-transform duration-300`}
                      >
                        <info.icon className="h-6 w-6 text-white" />
                      </div>
                      <div>
                        <p className="text-sm text-slate-500">{info.title}</p>
                        <p className="font-bold text-[#111413]">{info.value}</p>
                      </div>
                    </CardContent>
                  </Card>
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Visit us: real photo + map */}
        <div id="location" className="mt-16 md:mt-20">
          <div className="text-center mb-8 md:mb-10">
            <h3 className="text-2xl sm:text-3xl md:text-4xl font-black text-[#111413] mb-3">
              زورونا في <span className="text-gradient-animated">مركز الهندسة الفاخرة</span>
            </h3>
            <p className="text-slate-600 text-sm sm:text-base md:text-lg">
              المركز رقم 4 - صناعية المهيلب، حي أم الحمام الشرقي - الرياض · يومياً من 9 صباحاً حتى 9 مساءً
            </p>
          </div>
          <div className="grid lg:grid-cols-2 gap-6 [&>*]:min-w-0">
            <div className="relative rounded-[2rem] overflow-hidden shadow-2xl border-4 border-white">
              <Image
                src="/images/luxury-engineering-center-service-bays.webp"
                alt="رافعات وصالة صيانة مركز الهندسة الفاخرة لصيانة السيارات في صناعية المهيلب"
                width={900}
                height={675}
                className="w-full h-full object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
            </div>
            <div className="flex flex-col rounded-[2rem] overflow-hidden shadow-2xl border-4 border-white bg-white">
              <iframe
                title="موقع مركز الهندسة الفاخرة لصيانة السيارات على الخريطة"
                src="https://maps.google.com/maps?q=%D9%85%D8%B1%D9%83%D8%B2%20%D8%A7%D9%84%D9%87%D9%86%D8%AF%D8%B3%D9%87%20%D8%A7%D9%84%D9%81%D8%A7%D8%AE%D8%B1%D8%A9%20%D9%84%D8%B5%D9%8A%D8%A7%D9%86%D8%A9%20%D8%A7%D9%84%D8%B3%D9%8A%D8%A7%D8%B1%D8%A7%D8%AA&ll=24.6995167,46.6548495&z=16&hl=ar&output=embed"
                className="w-full flex-1 min-h-[280px] sm:min-h-[340px] border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
              />
              <div className="p-4 sm:p-5 flex flex-col sm:flex-row gap-3">
                <a
                  href="https://maps.app.goo.gl/k3i1XvGZmLywMFH56"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1"
                >
                  <Button className="w-full bg-gradient-to-l from-[#17a673] to-[#0b6e4a] text-white font-bold rounded-xl py-6 text-base hover:opacity-90">
                    <Navigation className="h-5 w-5 ml-2" />
                    الاتجاهات في خرائط جوجل
                  </Button>
                </a>
                <a href="tel:0505557816" className="flex-1">
                  <Button
                    variant="outline"
                    className="w-full border-2 border-[#0b6e4a] text-[#0b6e4a] font-bold rounded-xl py-6 text-base hover:bg-[#0b6e4a]/5"
                  >
                    <Phone className="h-5 w-5 ml-2" />
                    اتصل قبل الحضور
                  </Button>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
