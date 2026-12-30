import { useState } from 'react'
import { ArrowRight, Minus, Plus } from 'lucide-react'
import problemsRepair from '../assets/problems-repair.jpg'
import { FAQ_ITEMS } from '../data/businessData'

export default function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0)
  const [showAllFaqs, setShowAllFaqs] = useState(false)

  const visibleFaqs = showAllFaqs ? FAQ_ITEMS : FAQ_ITEMS.slice(0, 4)

  const toggle = (index: number) => {
    setOpenIndex((prev) => (prev === index ? null : index))
  }

  return (
    <section id="faq" className="bg-white py-16 sm:py-20">
      <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">
        <div className="rounded-[16px] bg-[#EEF7FF] border border-[#DCEBFA] p-6 sm:p-8 lg:p-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* LEFT: Plumbing Photo */}
            <div className="lg:col-span-3">
              <figure className="overflow-hidden rounded-[12px] border border-white shadow-sm bg-white">
                <img
                  src={problemsRepair}
                  alt="Plumbing wrench and valve tools used for residential repairs"
                  width={600}
                  height={480}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-auto aspect-[4/3] lg:aspect-[5/6] object-cover block"
                />
              </figure>
            </div>

            {/* CENTER: Heading + Button */}
            <div className="lg:col-span-3 lg:pt-2">
              <p className="text-[11px] font-bold tracking-[0.14em] uppercase text-[#0868D7] mb-2">
                FAQ
              </p>
              <h2 className="font-[var(--font-heading)] text-[24px] sm:text-[28px] font-extrabold text-[#17212B] leading-tight">
                Got Questions?
                <span className="block">We&apos;ve Got Answers!</span>
              </h2>
              <p className="mt-3 text-[13px] text-[#657384] leading-relaxed">
                Find answers to common questions about our plumbing services in
                Pimple Gurav, Pune.
              </p>
              <button
                type="button"
                onClick={() => setShowAllFaqs((prev) => !prev)}
                className="mt-5 inline-flex items-center gap-2 rounded-full bg-[#0868D7] px-5 py-2.5 text-xs font-bold text-white hover:bg-[#062B55] active:scale-[0.98] transition-all uppercase tracking-wide"
              >
                {showAllFaqs ? 'Show Fewer FAQs' : 'View All FAQs'}
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </div>

            {/* RIGHT: White Accordion Panel */}
            <div className="lg:col-span-6">
              <div className="rounded-[12px] bg-white border border-[#DCE6F1] divide-y divide-[#E6EEF6] overflow-hidden shadow-2xs">
                {visibleFaqs.map((item, idx) => {
                  const isOpen = openIndex === idx
                  const panelId = `faq-panel-${idx}`
                  const buttonId = `faq-button-${idx}`
                  return (
                    <div key={item.question}>
                      <h3>
                        <button
                          id={buttonId}
                          type="button"
                          aria-expanded={isOpen}
                          aria-controls={panelId}
                          onClick={() => toggle(idx)}
                          className="w-full px-5 py-4 flex items-center justify-between gap-4 text-left hover:bg-[#F8FBFF] transition-colors"
                        >
                          <span className="text-[13px] sm:text-[14px] font-bold text-[#17212B] leading-snug">
                            {item.question}
                          </span>
                          <span
                            className="flex h-6 w-6 shrink-0 items-center justify-center text-[#0868D7]"
                            aria-hidden="true"
                          >
                            {isOpen ? (
                              <Minus className="h-4 w-4" />
                            ) : (
                              <Plus className="h-4 w-4" />
                            )}
                          </span>
                        </button>
                      </h3>
                      <div
                        id={panelId}
                        role="region"
                        aria-labelledby={buttonId}
                        data-open={isOpen}
                        className="accordion-content"
                      >
                        <div className="accordion-inner">
                          <p className="px-5 pb-4 text-[13px] text-[#657384] leading-relaxed">
                            {item.answer}
                          </p>
                        </div>
                      </div>
                    </div>
                  )
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
