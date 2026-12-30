import { useState } from 'react'
import {
  ArrowRight,
  Bath,
  ChevronDown,
  ChevronUp,
  Container,
  Droplets,
  MessageCircle,
  Phone,
  Pipette,
  Waves,
  Wrench,
} from 'lucide-react'
import beforeLeakage from '../assets/before-leakage.jpg'
import afterLeakage from '../assets/after-leakage.jpg'
import beforeKitchenSink from '../assets/before-kitchen-sink.jpg'
import galleryKitchenSink from '../assets/gallery-kitchen-sink.jpg'
import beforeWaterTank from '../assets/before-water-tank.jpg'
import galleryWaterTank from '../assets/gallery-water-tank.jpg'
import galleryPipeline from '../assets/gallery-pipeline.jpg'
import gallerySanitaryware from '../assets/gallery-sanitaryware.jpg'
import galleryBathroom from '../assets/gallery-bathroom.jpg'
import { BUSINESS, SERVICE_CATEGORIES, getWhatsAppUrl } from '../data/businessData'
import BeforeAfterSlider from './BeforeAfterSlider'

const FEATURED_SERVICES = [
  {
    title: 'Concealed Pipe Leakage Repair',
    description:
      'Find and repair concealed pipe leaks, bathroom floor leakage and dampness-related plumbing issues.',
    icon: Droplets,
    img: beforeLeakage,
    alt: 'Concealed pipe leakage inspection on bathroom wall',
    msg: 'Hello Om Sai Plumbing, I need concealed pipe leakage detection and repair. Please contact me.',
  },
  {
    title: 'Drainage & Blockage Removal',
    description:
      'Solutions for clogged drains, choked chambers and mainline blockage.',
    icon: Waves,
    img: galleryKitchenSink,
    alt: 'Clean kitchen sink drainage fitting',
    msg: 'Hello Om Sai Plumbing, I need drainage and blockage removal. Please contact me.',
  },
  {
    title: 'Pipe Installation & Repair',
    description:
      'CPVC, UPVC, PVC and GI pipeline installation and replacement.',
    icon: Pipette,
    img: galleryPipeline,
    alt: 'Concealed CPVC water pipe installation',
    msg: 'Hello Om Sai Plumbing, I need CPVC, UPVC, PVC or GI pipeline work. Please contact me.',
  },
  {
    title: 'Water Tank & Pump Fitting',
    description:
      'Water tank connections, float valves and pressure pump installation.',
    icon: Container,
    img: galleryWaterTank,
    alt: 'Overhead residential water tank pipeline fitting',
    msg: 'Hello Om Sai Plumbing, I need water tank and pump fitting. Please contact me.',
  },
  {
    title: 'Toilet & Flush Tank Repair',
    description:
      'Western and Indian toilet installation, concealed cistern and flush repairs.',
    icon: Wrench,
    img: gallerySanitaryware,
    alt: 'Modern Western toilet and concealed flush plate installation',
    msg: 'Hello Om Sai Plumbing, I need toilet or flush tank repair. Please contact me.',
  },
  {
    title: 'Bathroom Fittings',
    description:
      'Shower, diverter, wall mixer, wash basin and sanitaryware installation.',
    icon: Bath,
    img: galleryBathroom,
    alt: 'Bathroom concealed diverter and overhead shower fitting',
    msg: 'Hello Om Sai Plumbing, I need bathroom fitting and sanitaryware installation. Please contact me.',
  },
]

const BEFORE_AFTER_PAIRS = [
  {
    title: 'Concealed Pipe Leakage Repair',
    beforeSrc: beforeLeakage,
    afterSrc: afterLeakage,
    beforeAlt: 'Before: damp bathroom wall with rusted leaking pipe',
    afterAlt: 'After: dry tiled bathroom wall with new chrome valve',
    msg: 'Hello Om Sai Plumbing, I need concealed pipe leakage repair. Please contact me.',
  },
  {
    title: 'Kitchen Sink & Faucet Fitting',
    beforeSrc: beforeKitchenSink,
    afterSrc: galleryKitchenSink,
    beforeAlt: 'Before: stained sink with leaking corroded faucet',
    afterAlt: 'After: clean stainless steel sink with chrome faucet',
    msg: 'Hello Om Sai Plumbing, I need kitchen sink installation or repair. Please contact me.',
  },
  {
    title: 'Water Tank Pipeline Fitting',
    beforeSrc: beforeWaterTank,
    afterSrc: galleryWaterTank,
    beforeAlt: 'Before: messy leaking rooftop water tank pipes',
    afterAlt: 'After: neat UPVC/CPVC water tank piping with brass valves',
    msg: 'Hello Om Sai Plumbing, I need water tank pipeline fitting. Please contact me.',
  },
]

export default function ServicesSection() {
  const [showAll, setShowAll] = useState(false)

  return (
    <section id="services" className="bg-white py-16 sm:py-20">
      <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">
        {/* Centered Header matching Reference */}
        <div className="text-center max-w-2xl mx-auto mb-12">
          <div className="inline-flex items-center gap-3 text-[11px] font-bold tracking-[0.14em] uppercase text-[#0868D7] mb-2">
            <span className="h-px w-6 bg-[#0868D7]/40" aria-hidden="true" />
            Our Services
            <span className="h-px w-6 bg-[#0868D7]/40" aria-hidden="true" />
          </div>
          <h2 className="font-[var(--font-heading)] text-[28px] sm:text-[36px] font-extrabold text-[#17212B] leading-tight">
            We Provide Complete{' '}
            <span className="text-[#0868D7]">Plumbing Services</span>
          </h2>
          <p className="mt-3 text-sm sm:text-[15px] text-[#657384]">
            From small plumbing repairs to complete residential installations,
            we handle your requirements with practical solutions.
          </p>
        </div>

        {/* 3x2 Horizontal Split Service Cards matching Reference Screenshot */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {FEATURED_SERVICES.map((service) => {
            const Icon = service.icon
            return (
              <article
                key={service.title}
                className="group relative overflow-hidden rounded-[12px] border border-[#E1E8F0] bg-white shadow-[0_2px_10px_rgba(6,43,85,0.04)] hover:shadow-[0_10px_24px_rgba(8,104,215,0.12)] hover:border-[#B9D6F6] transition-all flex flex-col sm:flex-row min-h-[188px]"
              >
                {/* Left Content */}
                <div className="p-5 flex-1 flex flex-col justify-between relative z-10 sm:w-[58%]">
                  <div>
                    <div className="flex items-center gap-2.5">
                      <span
                        className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#0868D7] text-white"
                        aria-hidden="true"
                      >
                        <Icon className="h-4 w-4" />
                      </span>
                      <h3 className="text-[14px] font-bold text-[#17212B] leading-snug">
                        {service.title}
                      </h3>
                    </div>
                    <p className="mt-3 text-[12px] text-[#657384] leading-relaxed">
                      {service.description}
                    </p>
                  </div>

                  <div className="mt-4 flex flex-wrap items-center gap-2">
                    <a
                      href={BUSINESS.phoneHref}
                      className="inline-flex items-center gap-1 rounded-full border border-[#0868D7]/25 bg-[#EEF7FF] px-3 py-1.5 text-[11px] font-bold text-[#0868D7] hover:bg-[#0868D7] hover:text-white transition-colors"
                    >
                      <Phone className="h-3 w-3" aria-hidden="true" />
                      Contact
                    </a>
                    <a
                      href={getWhatsAppUrl(service.msg)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 rounded-full bg-[#1E9E52] px-3 py-1.5 text-[11px] font-bold text-white hover:bg-[#178243] transition-colors"
                    >
                      <MessageCircle className="h-3 w-3" aria-hidden="true" />
                      WhatsApp
                    </a>
                  </div>
                </div>

                {/* Right Slanted Photograph */}
                <div className="relative h-40 sm:h-auto sm:w-[44%] shrink-0 overflow-hidden bg-[#EEF7FF] service-photo-slant">
                  <img
                    src={service.img}
                    alt={service.alt}
                    width={400}
                    height={320}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
              </article>
            )
          })}
        </div>

        {/* Toggle Complete 17-Service Listing */}
        <div className="mt-10 text-center">
          <button
            type="button"
            onClick={() => setShowAll((prev) => !prev)}
            aria-expanded={showAll}
            aria-controls="all-services-list"
            className="inline-flex items-center gap-2 rounded-full bg-[#0868D7] px-7 py-3.5 text-[13px] font-bold text-white hover:bg-[#062B55] active:scale-[0.98] transition-all uppercase tracking-wide shadow-xs"
          >
            {showAll ? 'Hide Full Service List' : 'Explore All Plumbing Services'}
            {showAll ? (
              <ChevronUp className="h-4 w-4" aria-hidden="true" />
            ) : (
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            )}
          </button>
        </div>

        {/* Complete 17 Actual Plumbing Services Listing */}
        {showAll && (
          <div
            id="all-services-list"
            className="mt-12 rounded-[14px] border border-[#DCE6F1] bg-[#F8FBFF] p-6 sm:p-8"
          >
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-5 mb-6 border-b border-[#DCE6F1]">
              <div>
                <h3 className="text-xl font-extrabold text-[#062B55]">
                  Complete List — All 17 Plumbing Services
                </h3>
                <p className="text-xs text-[#657384] mt-1">
                  Tap WhatsApp next to any service for a direct enquiry with Om
                  Sai Plumbing.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setShowAll(false)}
                className="inline-flex items-center gap-1 text-xs font-bold text-[#0868D7] hover:underline self-start sm:self-auto"
              >
                Collapse
                <ChevronDown className="h-3.5 w-3.5 rotate-180" aria-hidden="true" />
              </button>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {SERVICE_CATEGORIES.map((category) => (
                <div key={category.id}>
                  <p className="text-[11px] font-bold uppercase tracking-wider text-[#0868D7]">
                    {category.label}
                  </p>
                  <h4 className="text-base font-extrabold text-[#062B55] mt-0.5 mb-3">
                    {category.title}
                  </h4>
                  <ul className="space-y-2.5">
                    {category.services.map((service) => (
                      <li
                        key={service.id}
                        className="rounded-[10px] border border-[#E1E8F0] bg-white p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                      >
                        <div>
                          <p className="text-[13px] font-bold text-[#17212B]">
                            {String(service.id).padStart(2, '0')}. {service.title}
                          </p>
                          <p className="text-[12px] text-[#657384] mt-0.5 leading-relaxed">
                            {service.description}
                          </p>
                        </div>
                        <a
                          href={getWhatsAppUrl(service.whatsappMessage)}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="shrink-0 inline-flex items-center gap-1.5 rounded-full bg-[#1E9E52] px-3.5 py-1.5 text-[11px] font-bold text-white hover:bg-[#178243] transition-colors self-start sm:self-center"
                        >
                          <MessageCircle className="h-3 w-3" aria-hidden="true" />
                          WhatsApp
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Compact Before & After Comparison Strip */}
        <div id="before-after" className="mt-14 pt-12 border-t border-[#E6EEF6]">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 mb-6">
            <h3 className="text-lg sm:text-xl font-extrabold text-[#062B55]">
              Before &amp; After <span className="text-[#0868D7]">Repair Examples</span>
            </h3>
            <p className="text-xs text-[#657384]">
              Drag any slider to compare. Representative illustrations.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {BEFORE_AFTER_PAIRS.map((item) => (
              <div
                key={item.title}
                className="overflow-hidden rounded-[12px] border border-[#E1E8F0] bg-white"
              >
                <BeforeAfterSlider
                  beforeSrc={item.beforeSrc}
                  afterSrc={item.afterSrc}
                  beforeAlt={item.beforeAlt}
                  afterAlt={item.afterAlt}
                  label={`Compare before and after for ${item.title}`}
                />
                <div className="px-4 py-3 flex items-center justify-between gap-3 border-t border-[#E1E8F0]">
                  <span className="text-xs font-bold text-[#17212B]">
                    {item.title}
                  </span>
                  <a
                    href={getWhatsAppUrl(item.msg)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 rounded-full bg-[#1E9E52] px-3 py-1 text-[11px] font-bold text-white hover:bg-[#178243] transition-colors shrink-0"
                  >
                    <MessageCircle className="h-3 w-3" aria-hidden="true" />
                    Enquire
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
