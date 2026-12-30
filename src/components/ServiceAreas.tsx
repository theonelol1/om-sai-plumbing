import { MapPin, MessageCircle, Phone } from 'lucide-react'
import { BUSINESS, SERVICE_AREAS, getWhatsAppUrl } from '../data/businessData'

export default function ServiceAreas() {
  return (
    <section
      id="service-areas"
      className="py-16 sm:py-20 bg-[#EDF3F8] border-b border-[#D5E0EA]"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-5">
            <p className="text-xs font-bold uppercase tracking-wider text-[#1677C8]">
              Local Coverage
            </p>
            <h2 className="mt-2 text-2xl sm:text-3xl font-bold text-[#102B46] leading-tight">
              Plumbing Services in Pimple Gurav &amp; Nearby Pune Areas
            </h2>
            <p className="mt-4 text-base text-[#506070] leading-relaxed">
              Looking for a plumber in Pimple Gurav or nearby areas of Pune?
              Contact <strong className="text-[#102B46]">Om Sai Plumbing</strong>{' '}
              to discuss your plumbing requirements and check service
              availability in your location.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <a
                href={BUSINESS.phoneHref}
                className="inline-flex items-center gap-2 rounded-sm bg-[#F28C28] px-5 py-3 text-sm font-bold text-[#102B46] hover:bg-[#D97716] hover:text-white active:scale-[0.98] transition-all"
              >
                <Phone className="h-4 w-4" aria-hidden="true" />
                Check Availability
              </a>
              <a
                href={getWhatsAppUrl(
                  'Hello Om Sai Plumbing, I would like to check plumbing service availability in my area.'
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-sm bg-[#1E9E52] px-5 py-3 text-sm font-bold text-white hover:bg-[#178243] active:scale-[0.98] transition-all"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                WhatsApp Us
              </a>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
              {SERVICE_AREAS.map((area) => (
                <div
                  key={area.name}
                  className={`flex items-center gap-2.5 rounded-sm border px-4 py-3.5 text-sm font-semibold ${
                    area.isPrimary
                      ? 'bg-[#102B46] border-[#102B46] text-white'
                      : 'bg-white border-[#D5E0EA] text-[#102B46]'
                  }`}
                >
                  <MapPin
                    className={`h-4 w-4 shrink-0 ${
                      area.isPrimary ? 'text-[#F28C28]' : 'text-[#1677C8]'
                    }`}
                    aria-hidden="true"
                  />
                  <span>{area.name}</span>
                </div>
              ))}
            </div>

            <div className="mt-5 rounded-sm border border-[#D5E0EA] bg-white px-4 py-3.5 text-sm text-[#506070]">
              <strong className="text-[#102B46] font-semibold">
                Base Location:
              </strong>{' '}
              {BUSINESS.address}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
