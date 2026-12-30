import { Bath, Droplets, Layers, Phone, Pipette } from 'lucide-react'
import whyOmSaiPlumber from '../assets/why-om-sai-plumber.jpg'

const FEATURES = [
  { icon: Layers, num: '01', label: 'Comprehensive Services' },
  { icon: Bath, num: '02', label: 'Bathroom & Kitchen Expertise' },
  { icon: Pipette, num: '03', label: 'Pipeline Solutions' },
  { icon: Droplets, num: '04', label: 'Practical Repairs' },
  { icon: Phone, num: '05', label: 'Convenient Local Contact' },
]

export default function WhyChooseUs() {
  return (
    <section
      id="why-choose-us"
      className="relative bg-[#062B55] text-white overflow-hidden"
    >
      {/* Subtle diagonal bright-blue decorative band on right */}
      <div
        className="hidden lg:block pointer-events-none absolute top-0 bottom-0 right-0 w-[34%] bg-[#0868D7]"
        style={{ clipPath: 'polygon(18% 0%, 100% 0%, 100% 100%, 0% 100%)' }}
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          {/* LEFT */}
          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-3 text-[11px] font-bold tracking-[0.14em] uppercase text-[#BBD3EC] mb-2">
              Why Choose Us
              <span className="h-px w-8 bg-white/30" aria-hidden="true" />
            </div>

            <h2 className="font-[var(--font-heading)] text-[28px] sm:text-[36px] font-extrabold text-white leading-tight">
              The Om Sai{' '}
              <span className="text-[#1685ED]">Plumbing Difference</span>
            </h2>

            <p className="mt-4 text-sm sm:text-[15px] text-[#C8DAEC] leading-relaxed max-w-xl">
              We focus on practical plumbing solutions for residential
              properties, covering everything from small repairs to complete
              bathroom and kitchen installations.
            </p>

            {/* 5 Icon-Based Features */}
            <ul className="mt-9 grid grid-cols-2 sm:grid-cols-5 gap-x-4 gap-y-6 sm:gap-5">
              {FEATURES.map(({ icon: Icon, num, label }, idx) => (
                <li
                  key={num}
                  className={`flex flex-col items-center text-center sm:items-start sm:text-left gap-2 ${
                    idx === FEATURES.length - 1 ? 'col-span-2 sm:col-span-1' : ''
                  }`}
                >
                  <span
                    className="flex h-10 w-10 items-center justify-center rounded-full border border-white/25 bg-white/10 text-white"
                    aria-hidden="true"
                  >
                    <Icon className="h-4 w-4" />
                  </span>
                  <span className="text-[11px] font-bold text-[#FFC928] tabular-nums">
                    {num}
                  </span>
                  <span className="text-[12px] font-semibold text-white leading-snug max-w-[160px] sm:max-w-none">
                    {label}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          {/* RIGHT */}
          <div className="lg:col-span-5 flex justify-center lg:justify-end">
            <figure className="relative w-full max-w-[420px] overflow-hidden rounded-[14px] border-2 border-white/20 shadow-2xl bg-[#0868D7]">
              <img
                src={whyOmSaiPlumber}
                alt="Om Sai Plumbing technician installing a chrome shower mixer valve with a wrench"
                width={840}
                height={630}
                loading="lazy"
                decoding="async"
                className="w-full h-auto aspect-[4/3] object-cover object-top block"
              />
            </figure>
          </div>
        </div>
      </div>
    </section>
  )
}
