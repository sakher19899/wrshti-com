"use client"

import { useState } from "react"
import { ChevronDown, HelpCircle, MessageCircle, Search } from "lucide-react"
import { cn } from "@/lib/utils"

const faqs = [
  {
    question: "كم سعر الورشة المتنقلة في الرياض؟",
    answer:
      "تختلف أسعار خدمات الورشة المتنقلة حسب نوع الخدمة المطلوبة. تبدأ رسوم الكشف من 100 ريال، وتشمل تشخيص العطل. للحصول على تسعيرة دقيقة لحالتك، يرجى الاتصال بنا على 0505557816 وسنقدم لك عرض سعر مجاني.",
    category: "الأسعار",
  },
  {
    question: "هل يوجد كهربائي سيارات متنقل؟",
    answer:
      "نعم، لدينا كهربائي سيارات متنقل بالرياض محترف ومتخصص في جميع أعمال كهرباء السيارات. يصل إليك الفني أينما كنت مجهزاً بجميع الأدوات والمعدات اللازمة لإصلاح أعطال كهرباء السيارات فوراً.",
    category: "الخدمات",
  },
  {
    question: "هل تقدمون فحص كمبيوتر متنقل؟",
    answer:
      "نعم، نوفر خدمة فحص السيارة بالكمبيوتر في موقعك بأحدث أجهزة الفحص المتطورة. نقوم بتشخيص جميع الأعطال الإلكترونية والميكانيكية بدقة عالية ونقدم تقريراً مفصلاً عن حالة السيارة.",
    category: "الخدمات",
  },
  {
    question: "هل يوجد توضيب قير ومكينة متنقل؟",
    answer:
      "نوفر خدمات توضيب قير وتوضيب مكينة احترافية. بعض الأعمال البسيطة تتم في الموقع مباشرة، أما الأعمال الكبيرة التي تتطلب معدات خاصة فنوفر خدمة سحب السيارة للورشة مع ضمان على العمل.",
    category: "الخدمات",
  },
  {
    question: "ما هي مناطق خدمتكم في الرياض؟",
    answer:
      "نغطي جميع أحياء الرياض وخاصة شمال وغرب الرياض بما في ذلك: حي العارض، حي الياسمين، حي النرجس، حي القيروان، حي الندى، حي الملقا، حي حطين، حي الغدير، حي الصحافة، وأحياء غرب الرياض مثل أم الحمام والسويدي. نصل إليك أينما كنت.",
    category: "المناطق",
  },
  {
    question: "هل تقدمون صيانة دورية للسيارات؟",
    answer:
      "نعم، نقدم خدمة الصيانة الدورية الشاملة تشمل: تغيير الزيت والفلاتر، فحص الفرامل، فحص نظام التعليق، فحص البطارية، وفحص جميع السوائل. كل ذلك في موقعك دون الحاجة للذهاب للورشة.",
    category: "الخدمات",
  },
]

export function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0)
  const [searchQuery, setSearchQuery] = useState("")

  const filteredFaqs = faqs.filter(
    (faq) =>
      faq.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
      faq.answer.toLowerCase().includes(searchQuery.toLowerCase()),
  )

  return (
    <section id="faq" className="py-24 md:py-32 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-white via-slate-50/50 to-white">
        <div className="absolute top-1/3 left-1/4 w-[400px] h-[400px] bg-[#17a673]/8 rounded-full blur-[100px] animate-glow-pulse" />
        <div className="absolute bottom-1/3 right-1/4 w-[300px] h-[300px] bg-[#0b6e4a]/8 rounded-full blur-[80px] animate-glow-pulse delay-700" />
      </div>

      <div className="container mx-auto px-4 relative">
        <div className="text-center mb-16">
          <span className="inline-flex items-center gap-2 bg-gradient-to-l from-[#111413] to-[#1d2421] text-[#17a673] px-6 py-3 rounded-full text-sm font-bold mb-8 shadow-lg border border-slate-700/50">
            <HelpCircle className="h-4 w-4" />
            الأسئلة الشائعة
          </span>
          <h2 className="text-4xl md:text-5xl font-black text-[#111413] mb-6">
            أسئلة متكررة عن <span className="text-gradient-animated">الورشة المتنقلة</span>
          </h2>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">
            إجابات على أهم الأسئلة حول خدمات ورشة متنقلة في الرياض
          </p>
        </div>

        <div className="max-w-2xl mx-auto mb-10">
          <div className="relative">
            <Search className="absolute right-4 top-1/2 -translate-y-1/2 h-5 w-5 text-slate-400" />
            <input
              type="text"
              placeholder="ابحث عن سؤالك..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pr-12 pl-4 py-4 rounded-2xl border-2 border-slate-200 focus:border-[#17a673] focus:outline-none transition-all duration-300 text-right bg-white shadow-sm"
            />
          </div>
        </div>

        <div className="max-w-4xl mx-auto space-y-4">
          {filteredFaqs.length === 0 ? (
            <div className="text-center py-10">
              <p className="text-slate-500 text-lg">لم نجد نتائج لبحثك</p>
              <button onClick={() => setSearchQuery("")} className="mt-4 text-[#17a673] font-bold hover:underline">
                عرض جميع الأسئلة
              </button>
            </div>
          ) : (
            filteredFaqs.map((faq, index) => (
              <div
                key={index}
                className={cn(
                  "rounded-2xl overflow-hidden transition-all duration-500 border-2",
                  openIndex === index
                    ? "border-[#17a673] bg-gradient-to-l from-[#17a673]/5 to-[#0b6e4a]/5 shadow-xl shadow-[#17a673]/10"
                    : "border-slate-200 bg-white hover:border-slate-300 hover:shadow-lg",
                )}
              >
                <button
                  onClick={() => setOpenIndex(openIndex === index ? null : index)}
                  className="w-full p-6 md:p-7 flex items-center justify-between text-right group"
                >
                  <div className="flex items-center gap-4">
                    <span
                      className={cn(
                        "w-10 h-10 rounded-xl flex items-center justify-center font-bold text-sm transition-all duration-300",
                        openIndex === index
                          ? "bg-gradient-to-l from-[#17a673] to-[#0b6e4a] text-white"
                          : "bg-slate-100 text-slate-500 group-hover:bg-slate-200",
                      )}
                    >
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <div className="text-right">
                      <span className="font-bold text-lg text-[#111413] block">{faq.question}</span>
                      <span className="text-xs text-[#17a673] font-medium">{faq.category}</span>
                    </div>
                  </div>
                  <div
                    className={cn(
                      "p-3 rounded-xl transition-all duration-300 mr-4 flex-shrink-0",
                      openIndex === index
                        ? "bg-gradient-to-l from-[#17a673] to-[#0b6e4a] rotate-180"
                        : "bg-slate-100 group-hover:bg-slate-200",
                    )}
                  >
                    <ChevronDown
                      className={cn("h-5 w-5 transition-colors", openIndex === index ? "text-white" : "text-[#0b6e4a]")}
                    />
                  </div>
                </button>
                <div
                  className={cn(
                    "overflow-hidden transition-all duration-500",
                    openIndex === index ? "max-h-96 opacity-100" : "max-h-0 opacity-0",
                  )}
                >
                  <p className="px-6 md:px-7 pb-7 pr-20 text-slate-600 leading-relaxed text-lg">{faq.answer}</p>
                </div>
              </div>
            ))
          )}
        </div>

        <div className="text-center mt-16">
          <div className="inline-flex flex-col sm:flex-row items-center gap-4 bg-white/80 backdrop-blur-sm border border-slate-200 rounded-2xl p-6 shadow-lg">
            <MessageCircle className="h-10 w-10 text-[#0b6e4a]" />
            <div className="text-center sm:text-right">
              <p className="text-slate-600 mb-1">لديك سؤال آخر؟</p>
              <p className="font-bold text-[#111413]">تواصل معنا مباشرة</p>
            </div>
            <a href="tel:0505557816">
              <button className="btn-shine bg-gradient-to-l from-[#17a673] to-[#0b6e4a] text-white px-8 py-4 rounded-xl font-bold shadow-lg shadow-[#17a673]/25 hover:shadow-xl hover:scale-105 transition-all duration-300">
                اتصل بنا: 0505557816
              </button>
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
