import { ArrowRight, Phone } from 'lucide-react'
import { BUSINESS } from '../data/businessData'

export default function ContactSection() {
  return (
    <section
      id="contact"
      className="relative bg-[#0868D7] text-white overflow-hidden"
    >
      {/* Subtle decorative rings matching vibrant blue CTA banner */}
      <div
        className="pointer-events-none absolute -left-20 -bottom-24 h-64 w-64 rounded-full bg-white/10"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute right-10 -top-20 h-48 w-48 rounded-full bg-[#1685ED]/60"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8 py-12 sm:py-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* LEFT */}
          <div className="lg:col-span-5 text-center lg:text-left">
            <h2 className="font-[var(--font-heading)] text-[26px] sm:text-[32px] font-extrabold text-white leading-tight">
              Need a Plumber Now?
            </h2>
            <p className="mt-2 text-sm text-[#DCEBFF] leading-relaxed">
              Get in touch with Om Sai Plumbing for residential plumbing
              services in Pimple Gurav and nearby Pune areas.
            </p>
          </div>

          {/* CENTER: Yellow Button */}
          <div className="lg:col-span-4 flex justify-center">
            <a
              href={BUSINESS.phoneHref}
              className="inline-flex items-center gap-2 rounded-full bg-[#FFC928] px-7 py-3.5 text-[13px] font-bold text-[#17212B] hover:bg-[#F2B705] active:scale-[0.98] transition-all uppercase tracking-wide shadow-md whitespace-nowrap"
            >
              Book a Plumbing Enquiry
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>

          {/* RIGHT: Phone */}
          <div className="lg:col-span-3 flex justify-center lg:justify-end">
            <a
              href={BUSINESS.phoneHref}
              className="inline-flex items-center gap-3.5 group"
            >
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-white/40 bg-white/15 text-white transition-colors group-hover:bg-white group-hover:text-[#0868D7]">
                <Phone className="h-5 w-5" aria-hidden="true" />
              </span>
              <span className="leading-tight">
                <span className="block text-[11px] font-medium text-[#DCEBFF]">
                  Call Us:
                </span>
                <span className="block text-[17px] font-extrabold text-white tabular-nums">
                  {BUSINESS.phoneDisplay}
                </span>
              </span>
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
