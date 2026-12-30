import {
  ArrowRight,
  Bath,
  CheckCircle2,
  MapPin,
  Pipette,
  Wrench,
} from 'lucide-react'
import aboutOmSaiPlumber from '../assets/about-om-sai-plumber.jpg'

const ABOUT_POINTS = [
  'Residential Plumbing Solutions',
  'Bathroom & Kitchen Fittings',
  'Pipe Leakage Repairs',
  'Local Plumbing Services',
]

const CAPABILITY_HIGHLIGHTS = [
  {
    icon: Wrench,
    title: '17 Plumbing Services',
    subtitle: 'Comprehensive Plumbing Solutions',
  },
  {
    icon: Pipette,
    title: 'Multiple Pipe Types',
    subtitle: 'CPVC, UPVC, PVC & GI',
  },
  {
    icon: Bath,
    title: 'Bathroom Expertise',
    subtitle: 'Sanitaryware & Fittings',
  },
  {
    icon: MapPin,
    title: 'Local Service',
    subtitle: 'Pimple Gurav, Pune',
  },
]

export default function AboutSection() {
  return (
    <section
      id="about"
      className="bg-[#EEF7FF] py-16 sm:py-20 overflow-hidden border-y border-[#DCEBFA]"
    >
      <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
          {/* LEFT: Photo with blue circular decorative backdrop */}
          <div className="lg:col-span-4 relative flex justify-center">
            <div
              className="hidden sm:block absolute -top-5 left-2 lg:-left-2 h-[220px] w-[220px] rounded-full bg-[#0868D7]"
              aria-hidden="true"
            />
            <div
              className="hidden sm:block absolute -bottom-4 right-4 lg:right-0 h-20 w-20 rounded-full bg-[#1685ED]/25"
              aria-hidden="true"
            />
            <figure className="relative z-10 w-full max-w-[320px] overflow-hidden rounded-[14px] border-4 border-white shadow-lg bg-[#062B55]">
              <img
                src={aboutOmSaiPlumber}
                alt="Om Sai Plumbing technician in navy blue uniform holding a pipe wrench"
                width={640}
                height={760}
                loading="lazy"
                decoding="async"
                className="w-full h-auto aspect-[4/5] object-cover object-top block"
              />
            </figure>
          </div>

          {/* CENTER: Copy + 4 Checks + Yellow Button */}
          <div className="lg:col-span-5">
            <p className="text-[11px] font-bold tracking-[0.14em] uppercase text-[#0868D7] mb-2">
              About Us
            </p>
            <h2 className="font-[var(--font-heading)] text-[28px] sm:text-[34px] font-extrabold text-[#17212B] leading-tight">
              Your Local Plumbing Experts{' '}
              <span className="text-[#0868D7]">You Can Trust</span>
            </h2>
            <p className="mt-4 text-sm sm:text-[15px] text-[#4E5E70] leading-relaxed">
              Om Sai Plumbing provides residential plumbing services in Pimple
              Gurav, Pune. From pipeline repairs and concealed leakage detection
              to bathroom fittings and complete kitchen plumbing, we help
              customers address a wide range of plumbing requirements.
            </p>

            <ul className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-3">
              {ABOUT_POINTS.map((point) => (
                <li
                  key={point}
                  className="flex items-center gap-2 text-[13px] font-semibold text-[#17212B]"
                >
                  <CheckCircle2
                    className="h-4 w-4 text-[#0868D7] shrink-0"
                    aria-hidden="true"
                  />
                  <span>{point}</span>
                </li>
              ))}
            </ul>

            <div className="mt-7">
              <a
                href="#why-choose-us"
                className="inline-flex items-center gap-2 rounded-full bg-[#FFC928] px-6 py-3 text-[13px] font-bold text-[#17212B] hover:bg-[#F2B705] active:scale-[0.98] transition-all"
              >
                More About Us
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* RIGHT: Clean White Capability Panel (zero fake stats) */}
          <div className="lg:col-span-3">
            <div className="rounded-[14px] bg-white border border-[#DCE6F1] p-6 shadow-xs space-y-5">
              {CAPABILITY_HIGHLIGHTS.map(({ icon: Icon, title, subtitle }) => (
                <div key={title} className="flex items-center gap-3.5">
                  <span
                    className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#EEF7FF] text-[#0868D7]"
                    aria-hidden="true"
                  >
                    <Icon className="h-5 w-5" />
                  </span>
                  <div className="leading-tight">
                    <p className="text-[14px] font-extrabold text-[#062B55]">
                      {title}
                    </p>
                    <p className="text-[11px] text-[#657384] mt-0.5">
                      {subtitle}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
