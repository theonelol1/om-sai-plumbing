import {
  ArrowRight,
  Bath,
  Droplets,
  Home,
  MessageCircle,
  Phone,
  Wrench,
} from 'lucide-react'
import heroPlumber from '../assets/hero-plumber.jpg'
import { BUSINESS, getWhatsAppUrl } from '../data/businessData'

const HERO_HIGHLIGHTS = [
  { icon: Home, label: 'Residential\nPlumbing' },
  { icon: Droplets, label: 'Leakage\nRepair' },
  { icon: Bath, label: 'Bathroom\nFittings' },
  { icon: Wrench, label: 'Pipeline\nInstallation' },
]

export default function HeroSection() {
  return (
    <section
      id="home"
      className="relative bg-[#062B55] lg:bg-[#EEF7FF] overflow-hidden border-b border-[#DCEBFA]"
    >
      {/* Mobile-only full-bleed background photo with rich dark navy scrim */}
      <div className="lg:hidden absolute inset-0 z-0" aria-hidden="true">
        <img
          src={heroPlumber}
          alt=""
          className="h-full w-full object-cover object-top"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#062B55]/88 via-[#062B55]/80 to-[#062B55]/92" />
      </div>

      <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 min-h-[540px] lg:min-h-[600px]">
        {/* LEFT SIDE (~48%) */}
        <div className="lg:col-span-6 flex items-center">
          <div className="w-full max-w-[620px] lg:ml-auto px-5 sm:px-8 lg:pl-8 lg:pr-12 py-12 sm:py-14 lg:py-16">
            {/* Small Pill Label */}
            <div className="inline-flex items-center rounded-full bg-white/15 border border-white/25 lg:bg-white lg:border-[#CFE2F7] px-4 py-1.5 backdrop-blur-xs lg:shadow-2xs mb-5">
              <span className="text-[11px] font-bold tracking-wider uppercase text-white lg:text-[#062B55]">
                Fast &bull; Reliable &bull; Professional
              </span>
            </div>

            <h1 className="font-[var(--font-heading)] text-[36px] sm:text-[46px] lg:text-[52px] font-extrabold text-white lg:text-[#17212B] leading-[1.08] tracking-tight">
              Expert Plumbing
              <span className="block">Solutions for a</span>
              <span className="block text-[#FFC928] lg:text-[#1685ED]">
                Better Home
              </span>
            </h1>

            <p className="mt-5 text-[15px] sm:text-[16px] text-[#E1EEF9] lg:text-[#4E5E70] leading-relaxed max-w-[480px]">
              From concealed pipe leakage repairs to complete bathroom and
              kitchen installations,{' '}
              <strong className="font-bold text-white lg:text-[#062B55]">
                Om Sai Plumbing
              </strong>{' '}
              provides residential plumbing solutions in Pimple Gurav and nearby
              Pune areas.
            </p>

            {/* Primary Yellow + Secondary Green WhatsApp CTAs */}
            <div className="mt-7 flex flex-wrap items-center gap-3.5">
              <a
                href={BUSINESS.phoneHref}
                className="inline-flex items-center gap-2 rounded-full bg-[#FFC928] px-6 py-3.5 text-[13px] font-bold text-[#17212B] hover:bg-[#F2B705] active:scale-[0.98] transition-all shadow-xs"
              >
                Book a Plumbing Enquiry
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>

              <a
                href={getWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-[#1E9E52] px-5 py-3.5 text-[13px] font-bold text-white hover:bg-[#178243] active:scale-[0.98] transition-all shadow-xs"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                WhatsApp Us
              </a>
            </div>

            {/* 4 Compact Service Highlights */}
            <ul className="mt-9 pt-6 border-t border-white/20 lg:border-[#CFE2F7] grid grid-cols-2 sm:grid-cols-4 gap-4">
              {HERO_HIGHLIGHTS.map(({ icon: Icon, label }) => (
                <li key={label} className="flex items-center gap-2.5">
                  <span
                    className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-white/30 bg-white/15 text-[#FFC928] lg:border-[#0868D7]/30 lg:bg-white lg:text-[#0868D7]"
                    aria-hidden="true"
                  >
                    <Icon className="h-4 w-4" />
                  </span>
                  <span className="text-[11px] font-bold text-white lg:text-[#17212B] leading-tight whitespace-pre-line">
                    {label}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* RIGHT SIDE (Desktop full-bleed photo + floating contact card) */}
        <div className="hidden lg:block lg:col-span-6 relative min-h-full bg-[#062B55]">
          <img
            src={heroPlumber}
            alt="Om Sai Plumbing technician working on residential plumbing pipe fittings"
            width={1200}
            height={900}
            fetchPriority="high"
            className="absolute inset-0 h-full w-full object-cover object-top"
          />

          <div
            className="pointer-events-none absolute inset-y-0 left-0 w-16 bg-gradient-to-r from-[#EEF7FF] to-transparent"
            aria-hidden="true"
          />

          {/* Floating Contact Card over bottom-right */}
          <div className="absolute bottom-8 right-8 z-10 rounded-[14px] bg-[#0868D7] text-white px-5 py-4 shadow-xl border border-white/20 max-w-[260px]">
            <p className="text-xs font-semibold text-[#D6E9FF] mb-2">
              Need Plumbing Help?
            </p>
            <a
              href={BUSINESS.phoneHref}
              className="flex items-center gap-3 group"
            >
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#FFC928] text-[#17212B] transition-transform group-hover:scale-105">
                <Phone className="h-5 w-5" aria-hidden="true" />
              </span>
              <span className="leading-tight">
                <span className="block text-[15px] font-extrabold tracking-tight tabular-nums">
                  {BUSINESS.phoneDisplay}
                </span>
                <span className="block text-[11px] text-[#DCEBFF] font-medium mt-0.5">
                  Call Om Sai Plumbing
                </span>
              </span>
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
