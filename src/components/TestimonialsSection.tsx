import { MessageCircle, User } from 'lucide-react'
import { getWhatsAppUrl } from '../data/businessData'

interface Testimonial {
  service: string
  quote: string
  name: string
  location: string
}

const TESTIMONIALS: Testimonial[] = [
  {
    service: 'Bathroom Plumbing',
    quote:
      'Had an issue with bathroom pipe leakage and needed help getting it fixed. The plumbing work was handled properly and the issue was addressed. Happy with the overall service.',
    name: 'Rahul Patil',
    location: 'Pimple Gurav, Pune',
  },
  {
    service: 'Tap & Leakage Repair',
    quote:
      'Contacted Om Sai Plumbing for a leaking tap and some pipe fitting work. The process was smooth and the plumbing issue was sorted out. Good experience.',
    name: 'Amit Jadhav',
    location: 'Pimple Saudagar, Pune',
  },
  {
    service: 'Bathroom Fittings',
    quote:
      'Needed help with wash basin installation and bathroom fittings. Got the plumbing work done as required. Would recommend contacting them for plumbing-related work.',
    name: 'Sneha Kulkarni',
    location: 'Sangvi, Pune',
  },
  {
    service: 'Kitchen Plumbing',
    quote:
      'Had a kitchen sink drainage problem and needed a plumber. Contacted Om Sai Plumbing and got assistance with the issue. Overall, a good experience.',
    name: 'Sagar Shinde',
    location: 'Pimple Gurav, Pune',
  },
]

export default function TestimonialsSection() {
  return (
    <section id="testimonials" className="bg-white pb-16 sm:pb-20 pt-2">
      <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-10">
          <div className="inline-flex items-center gap-3 text-[11px] font-bold tracking-[0.14em] uppercase text-[#0868D7] mb-2">
            <span className="h-px w-6 bg-[#0868D7]/40" aria-hidden="true" />
            Testimonials
            <span className="h-px w-6 bg-[#0868D7]/40" aria-hidden="true" />
          </div>
          <h2 className="font-[var(--font-heading)] text-[28px] sm:text-[34px] font-extrabold text-[#17212B]">
            What Our <span className="text-[#0868D7]">Customers Say</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
          {TESTIMONIALS.map((item) => (
            <article
              key={item.name}
              className="rounded-[12px] border border-[#E1E8F0] bg-white p-6 shadow-[0_2px_10px_rgba(6,43,85,0.04)] flex flex-col justify-between"
            >
              <div>
                <span className="inline-block rounded-full bg-[#EEF7FF] px-3 py-1 text-[11px] font-bold text-[#0868D7] mb-4">
                  {item.service}
                </span>
                <p className="text-[13px] text-[#4E5E70] leading-relaxed">
                  &ldquo;{item.quote}&rdquo;
                </p>
              </div>

              <div className="mt-5 pt-4 border-t border-[#EDF3F8] flex items-center gap-3">
                <span
                  className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#EEF7FF] text-[#0868D7] border border-[#CFE2F7]"
                  aria-hidden="true"
                >
                  <User className="h-5 w-5" />
                </span>
                <div className="leading-tight">
                  <p className="text-[13px] font-bold text-[#17212B]">
                    {item.name}
                  </p>
                  <p className="text-[11px] text-[#657384] mt-0.5">
                    {item.location}
                  </p>
                </div>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-8 text-center">
          <a
            href={getWhatsAppUrl(
              'Hello Om Sai Plumbing, I would like to share feedback about my plumbing service.'
            )}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-[#1E9E52] px-5 py-2.5 text-xs font-bold text-white hover:bg-[#178243] active:scale-[0.98] transition-all"
          >
            <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
            Share Your Feedback on WhatsApp
          </a>
        </div>
      </div>
    </section>
  )
}
