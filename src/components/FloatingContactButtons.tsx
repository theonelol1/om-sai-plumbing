import { MessageCircle, Phone } from 'lucide-react'
import { BUSINESS, getWhatsAppUrl } from '../data/businessData'

export default function FloatingContactButtons() {
  return (
    <>
      {/* Fixed Mobile Bottom Bar */}
      <div
        className="lg:hidden fixed bottom-0 left-0 right-0 z-50 bg-white border-t border-[#DCE6F1] shadow-[0_-4px_16px_rgba(6,43,85,0.1)]"
        role="region"
        aria-label="Quick contact actions"
      >
        <div className="grid grid-cols-2">
          <a
            href={BUSINESS.phoneHref}
            className="flex items-center justify-center gap-2 py-3.5 bg-[#FFC928] text-[#17212B] text-xs font-extrabold tracking-wide uppercase active:bg-[#F2B705]"
          >
            <Phone className="h-4 w-4 shrink-0" aria-hidden="true" />
            Call Now
          </a>
          <a
            href={getWhatsAppUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-2 py-3.5 bg-[#1E9E52] text-white text-xs font-extrabold tracking-wide uppercase active:bg-[#178243]"
          >
            <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
            WhatsApp
          </a>
        </div>
      </div>

      {/* Desktop Floating Green WhatsApp Button */}
      <a
        href={getWhatsAppUrl()}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp with Om Sai Plumbing"
        className="hidden lg:inline-flex fixed bottom-6 right-6 z-40 items-center gap-2 rounded-full bg-[#1E9E52] text-white px-5 py-3 text-sm font-bold shadow-lg hover:bg-[#178243] active:scale-[0.98] transition-all"
      >
        <MessageCircle className="h-4 w-4" aria-hidden="true" />
        WhatsApp
      </a>
    </>
  )
}
