import { useState } from 'react'
import { MapPin, Phone, X } from 'lucide-react'
import { BUSINESS } from '../data/businessData'
import { BrandLogo } from './Header'

const QUICK_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'About Us', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Why Choose Us', href: '#why-choose-us' },
  { label: 'Contact', href: '#contact' },
]

const FOOTER_SERVICES = [
  { label: 'Leakage Detection', href: '#services' },
  { label: 'Drainage Cleaning', href: '#services' },
  { label: 'Pipe Installation', href: '#services' },
  { label: 'Bathroom Fittings', href: '#services' },
  { label: 'Toilet Repair', href: '#services' },
  { label: 'Water Tank Fitting', href: '#services' },
]

export default function Footer() {
  const [legalDoc, setLegalDoc] = useState<'privacy' | 'terms' | null>(null)

  return (
    <>
      <footer className="bg-[#062B55] text-[#C2D6EA] pt-14 pb-24 lg:pb-24">
        <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 pb-10 border-b border-white/15">
            {/* Column 1: Business */}
            <div>
              <BrandLogo inverted />
              <p className="mt-4 text-[13px] text-[#BBD3EC] leading-relaxed">
                Professional residential plumbing services in Pimple Gurav,
                Pune.
              </p>
            </div>

            {/* Column 2: Quick Links */}
            <div>
              <h3 className="text-[13px] font-bold text-white mb-4">
                Quick Links
              </h3>
              <ul className="space-y-2.5 text-[13px]">
                {QUICK_LINKS.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      className="text-[#BBD3EC] hover:text-white transition-colors"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Column 3: Our Services */}
            <div>
              <h3 className="text-[13px] font-bold text-white mb-4">
                Our Services
              </h3>
              <ul className="space-y-2.5 text-[13px]">
                {FOOTER_SERVICES.map((service) => (
                  <li key={service.label}>
                    <a
                      href={service.href}
                      className="text-[#BBD3EC] hover:text-white transition-colors"
                    >
                      {service.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Column 4: Contact Us (no email invented) */}
            <div>
              <h3 className="text-[13px] font-bold text-white mb-4">
                Contact Us
              </h3>
              <ul className="space-y-3 text-[13px]">
                <li className="flex items-center gap-2.5">
                  <Phone
                    className="h-4 w-4 text-[#FFC928] shrink-0"
                    aria-hidden="true"
                  />
                  <a
                    href={BUSINESS.phoneHref}
                    className="font-bold text-white hover:text-[#FFC928] transition-colors tabular-nums"
                  >
                    {BUSINESS.phoneDisplay}
                  </a>
                </li>
                <li className="flex items-start gap-2.5">
                  <MapPin
                    className="h-4 w-4 text-[#FFC928] shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <span className="text-[#BBD3EC] leading-relaxed">
                    {BUSINESS.address}
                  </span>
                </li>
              </ul>
            </div>
          </div>

          <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[#9BB6D3]">
            <p>&copy; 2026 Om Sai Plumbing. All Rights Reserved.</p>
            <div className="flex items-center gap-5">
              <button
                type="button"
                onClick={() => setLegalDoc('privacy')}
                className="hover:text-white transition-colors"
              >
                Privacy Policy
              </button>
              <button
                type="button"
                onClick={() => setLegalDoc('terms')}
                className="hover:text-white transition-colors"
              >
                Terms of Use
              </button>
            </div>
          </div>
        </div>
      </footer>

      {legalDoc && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="legal-dialog-title"
          className="fixed inset-0 z-[70] flex items-center justify-center bg-[#062B55]/80 backdrop-blur-xs p-4"
          onClick={() => setLegalDoc(null)}
        >
          <div
            className="w-full max-w-lg rounded-[12px] bg-white p-6 sm:p-8 text-[#17212B] shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-4 pb-4 border-b border-[#E6EEF6]">
              <h3 id="legal-dialog-title" className="text-lg font-extrabold text-[#062B55]">
                {legalDoc === 'privacy' ? 'Privacy Policy' : 'Terms of Use'}
              </h3>
              <button
                type="button"
                onClick={() => setLegalDoc(null)}
                aria-label="Close dialog"
                className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[#DCE6F1] text-[#062B55] hover:bg-[#EEF7FF]"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
            {legalDoc === 'privacy' ? (
              <div className="mt-4 space-y-3 text-sm text-[#4E5E70]">
                <p>
                  This website does not collect personal data through on-site
                  forms, accounts, or advertising cookies.
                </p>
                <p>
                  When you call or message Om Sai Plumbing on{' '}
                  {BUSINESS.phoneDisplay}, your details are used only to respond
                  to your plumbing enquiry.
                </p>
              </div>
            ) : (
              <div className="mt-4 space-y-3 text-sm text-[#4E5E70]">
                <p>
                  Service descriptions represent residential plumbing solutions
                  offered by Om Sai Plumbing in Pimple Gurav and nearby areas of
                  Pune.
                </p>
                <p>
                  Availability and scheduling are confirmed directly when you
                  contact {BUSINESS.phoneDisplay}.
                </p>
              </div>
            )}
          </div>
        </div>
      )}
    </>
  )
}
