import {
  ArrowRight,
  CheckCircle2,
  ClipboardList,
  MessageSquare,
  PhoneCall,
} from 'lucide-react'

const STEPS = [
  {
    num: '01',
    icon: PhoneCall,
    title: 'Contact Us',
    desc: 'Call or WhatsApp us and explain your plumbing issue.',
  },
  {
    num: '02',
    icon: MessageSquare,
    title: 'Discuss the Problem',
    desc: 'Share your plumbing requirements and relevant details.',
  },
  {
    num: '03',
    icon: ClipboardList,
    title: 'Plumbing Solution',
    desc: 'Discuss the appropriate plumbing work and next steps.',
  },
  {
    num: '04',
    icon: CheckCircle2,
    title: 'Get Started',
    desc: 'Confirm the service details and proceed.',
  },
]

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="bg-white py-16 sm:py-20">
      <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-xl mx-auto mb-12">
          <div className="inline-flex items-center gap-3 text-[11px] font-bold tracking-[0.14em] uppercase text-[#0868D7] mb-2">
            <span className="h-px w-6 bg-[#0868D7]/40" aria-hidden="true" />
            How It Works
            <span className="h-px w-6 bg-[#0868D7]/40" aria-hidden="true" />
          </div>
          <h2 className="font-[var(--font-heading)] text-[28px] sm:text-[36px] font-extrabold text-[#17212B]">
            Our Simple <span className="text-[#0868D7]">4 Step Process</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 relative">
          {STEPS.map((step, idx) => {
            const Icon = step.icon
            return (
              <div
                key={step.num}
                className="relative flex flex-col items-center text-center lg:flex-row lg:items-start lg:text-left gap-3 lg:gap-4"
              >
                <span
                  className="flex h-12 w-12 shrink-0 items-center justify-center rounded-[12px] bg-[#0868D7] text-white shadow-sm"
                  aria-hidden="true"
                >
                  <Icon className="h-5 w-5" />
                </span>
                <div className="lg:pr-2 max-w-[220px] lg:max-w-none">
                  <span className="block text-[11px] font-bold text-[#0868D7] tabular-nums">
                    {step.num}
                  </span>
                  <h3 className="text-[15px] font-extrabold text-[#17212B] mt-0.5">
                    {step.title}
                  </h3>
                  <p className="mt-1.5 text-[12px] text-[#657384] leading-relaxed">
                    {step.desc}
                  </p>
                </div>

                {/* Connecting arrow on desktop */}
                {idx < STEPS.length - 1 && (
                  <ArrowRight
                    className="hidden lg:block absolute -right-5 top-4 h-4 w-4 text-[#B7C7D8]"
                    aria-hidden="true"
                  />
                )}
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
