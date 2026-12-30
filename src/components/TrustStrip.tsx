import { Bath, Droplets, Home, MapPin } from 'lucide-react'

const HIGHLIGHTS = [
  { icon: Home, label: 'Residential Plumbing Solutions' },
  { icon: Bath, label: 'Bathroom & Kitchen Fittings' },
  { icon: Droplets, label: 'Pipe Leakage Repairs' },
  { icon: MapPin, label: 'Local Pune Service' },
]

export default function TrustStrip() {
  return (
    <section
      aria-label="Service highlights"
      className="bg-[#102B46] text-white border-b border-[#0A1E32]"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 lg:divide-x divide-white/15">
          {HIGHLIGHTS.map(({ icon: Icon, label }) => (
            <li
              key={label}
              className="flex items-center gap-3.5 py-5 lg:px-6 first:lg:pl-0 last:lg:pr-0"
            >
              <span
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-sm bg-white/10 text-[#F28C28]"
                aria-hidden="true"
              >
                <Icon className="h-5 w-5" />
              </span>
              <span className="text-sm font-semibold text-white leading-snug">
                {label}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
