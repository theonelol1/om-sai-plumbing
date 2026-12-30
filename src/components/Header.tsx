import { useEffect, useState } from 'react'
import { ArrowRight, Menu, Phone, X } from 'lucide-react'
import omSaiLogo from '../assets/om-sai-logo.png'
import { BUSINESS } from '../data/businessData'

const HEADER_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'About Us', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'How It Works', href: '#how-it-works' },
  { label: 'Why Choose Us', href: '#why-choose-us' },
  { label: 'FAQ', href: '#faq' },
  { label: 'Contact', href: '#contact' },
]

export function BrandLogo({ inverted = false }: { inverted?: boolean }) {
  return (
    <a
      href="#home"
      className="inline-flex items-center gap-2.5 shrink-0 focus:outline-none"
      aria-label="Om Sai Plumbing - Home"
    >
      <span
        className={`flex items-center justify-center shrink-0 ${
          inverted
            ? 'h-12 w-12 rounded-lg bg-white p-1 shadow-xs'
            : 'h-9 w-9 sm:h-11 sm:w-11'
        }`}
      >
        <img
          src={omSaiLogo}
          alt="Om Sai Plumbing logo"
          width={48}
          height={48}
          className="h-full w-full object-contain block"
        />
      </span>
      <span
        className={`font-[var(--font-heading)] text-[13px] sm:text-[16px] font-extrabold tracking-tight uppercase leading-none whitespace-nowrap ${
          inverted ? 'text-white' : 'text-[#062B55]'
        }`}
      >
        Om Sai{' '}
        <span className={inverted ? 'text-[#FFC928]' : 'text-[#0868D7]'}>
          Plumbing
        </span>
      </span>
    </a>
  )
}

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const sentinel = document.getElementById('header-sentinel')
    if (!sentinel) return
    const observer = new IntersectionObserver(
      ([entry]) => setScrolled(!entry.isIntersecting),
      { threshold: 0 }
    )
    observer.observe(sentinel)
    return () => observer.disconnect()
  }, [])

  return (
    <>
      <div
        id="header-sentinel"
        className="pointer-events-none absolute top-0 left-0 h-4 w-full"
        aria-hidden="true"
      />
      <header
        className={`sticky top-0 z-50 w-full bg-white border-b transition-shadow duration-300 ${
          scrolled ? 'border-[#D8E2EC] shadow-sm' : 'border-[#E6EEF6]'
        }`}
      >
        <div className="mx-auto max-w-[1240px] px-3 sm:px-6 lg:px-8">
          <div className="flex h-[68px] items-center justify-between gap-2 sm:gap-4">
            <BrandLogo />

            {/* Centered Navigation */}
            <nav
              aria-label="Main navigation"
              className="hidden xl:flex items-center gap-6"
            >
              {HEADER_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="text-[13px] font-semibold text-[#17212B] hover:text-[#0868D7] transition-colors whitespace-nowrap"
                >
                  {link.label}
                </a>
              ))}
            </nav>

            {/* Right: Phone + Yellow Pill CTA */}
            <div className="hidden lg:flex items-center gap-4 shrink-0">
              <a
                href={BUSINESS.phoneHref}
                className="text-[13px] font-bold text-[#062B55] hover:text-[#0868D7] transition-colors tabular-nums"
              >
                {BUSINESS.phoneShort}
              </a>
              <a
                href="#contact"
                className="inline-flex items-center gap-1.5 rounded-full bg-[#FFC928] px-5 py-2.5 text-[13px] font-bold text-[#17212B] hover:bg-[#F2B705] active:scale-[0.98] transition-all whitespace-nowrap"
              >
                Get a Quote
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>

            {/* Mobile Right */}
            <div className="flex lg:hidden items-center gap-1.5 shrink-0">
              <a
                href={BUSINESS.phoneHref}
                className="inline-flex items-center gap-1 rounded-full bg-[#FFC928] px-3 py-1.5 text-xs font-bold text-[#17212B] hover:bg-[#F2B705] transition-colors whitespace-nowrap"
                aria-label={`Call ${BUSINESS.phoneDisplay}`}
              >
                <Phone className="h-3.5 w-3.5" aria-hidden="true" />
                Call
              </a>
              <button
                type="button"
                onClick={() => setMenuOpen((prev) => !prev)}
                className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#D8E2EC] text-[#062B55] hover:bg-[#EEF7FF] transition-colors"
                aria-expanded={menuOpen}
                aria-controls="mobile-nav"
                aria-label={menuOpen ? 'Close menu' : 'Open menu'}
              >
                {menuOpen ? (
                  <X className="h-5 w-5" aria-hidden="true" />
                ) : (
                  <Menu className="h-5 w-5" aria-hidden="true" />
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Drawer */}
        {menuOpen && (
          <nav
            id="mobile-nav"
            aria-label="Mobile navigation"
            className="lg:hidden border-t border-[#E6EEF6] bg-white px-4 py-3 shadow-md"
          >
            <ul className="divide-y divide-[#EEF7FF]">
              {HEADER_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={() => setMenuOpen(false)}
                    className="block py-3 text-sm font-semibold text-[#17212B] hover:text-[#0868D7]"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
            <div className="mt-3 pt-3 border-t border-[#E6EEF6] flex items-center justify-between text-sm">
              <span className="text-[#657384]">Phone:</span>
              <a
                href={BUSINESS.phoneHref}
                className="font-bold text-[#0868D7] tabular-nums"
              >
                {BUSINESS.phoneDisplay}
              </a>
            </div>
          </nav>
        )}
      </header>
    </>
  )
}
