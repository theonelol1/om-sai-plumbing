import { Check, MessageCircle } from 'lucide-react'
import problemsRepair from '../assets/problems-repair.jpg'
import { PLUMBING_PROBLEMS, getWhatsAppUrl } from '../data/businessData'

export default function PlumbingProblems() {
  return (
    <section className="py-16 sm:py-20 bg-[#EDF3F8] border-b border-[#D5E0EA]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <div className="lg:col-span-5">
            <figure className="overflow-hidden rounded-sm border border-[#D5E0EA] bg-white">
              <img
                src={problemsRepair}
                alt="Close-up of a plumber tightening a chrome angle valve and braided water hose under a residential wash basin"
                width={1000}
                height={750}
                loading="lazy"
                decoding="async"
                className="w-full h-auto aspect-[4/3] object-cover block"
              />
              <figcaption className="px-4 py-2.5 text-xs text-[#506070] border-t border-[#D5E0EA] bg-white">
                Representative image of residential valve and leakage repair work
              </figcaption>
            </figure>
          </div>

          <div className="lg:col-span-7">
            <p className="text-xs font-bold uppercase tracking-wider text-[#1677C8]">
              Common Household Issues
            </p>
            <h2 className="mt-2 text-2xl sm:text-3xl font-bold text-[#102B46] leading-tight">
              Facing a Plumbing Problem? We Can Help.
            </h2>

            <ul className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-3">
              {PLUMBING_PROBLEMS.map((problem) => (
                <li
                  key={problem}
                  className="flex items-start gap-2.5 rounded-sm bg-white border border-[#D5E0EA] px-4 py-3 text-sm font-medium text-[#202A35]"
                >
                  <span
                    className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-sm bg-[#F28C28]/15 text-[#D97716]"
                    aria-hidden="true"
                  >
                    <Check className="h-3.5 w-3.5 stroke-[2.5]" />
                  </span>
                  <span>{problem}</span>
                </li>
              ))}
            </ul>

            <div className="mt-7">
              <a
                href={getWhatsAppUrl(
                  'Hello Om Sai Plumbing, I am facing a plumbing problem and would like to discuss it with you.'
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-sm bg-[#1E9E52] px-6 py-3.5 text-sm font-bold text-white hover:bg-[#178243] active:scale-[0.98] transition-all"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                Discuss Your Plumbing Problem on WhatsApp
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
