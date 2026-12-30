import { useEffect, useRef, useState } from 'react'

const TAGLINE =
  'Practical plumbing work for homes in Pimple Gurav and nearby Pune areas. One direct contact for leakages, fittings, and repairs.'

const WORDS = TAGLINE.split(' ')

export default function TaglineReveal() {
  const sectionRef = useRef<HTMLElement>(null)
  const [activeCount, setActiveCount] = useState(0)

  useEffect(() => {
    const prefersReduced =
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches

    if (prefersReduced) {
      setActiveCount(WORDS.length)
      return
    }

    let rafId = 0

    const update = () => {
      rafId = 0
      const el = sectionRef.current
      if (!el) return
      const rect = el.getBoundingClientRect()
      const vh = window.innerHeight
      // Progress from 0 when section enters lower 82% to 1 when top hits 22%
      const start = vh * 0.85
      const end = vh * 0.25
      const progress = Math.min(1, Math.max(0, (start - rect.top) / (start - end)))
      setActiveCount(Math.round(progress * WORDS.length))
    }

    const onScroll = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(update)
      }
    }

    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll, { passive: true })

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [])

  return (
    <section
      ref={sectionRef}
      aria-label="Service philosophy"
      className="bg-[#0D2740] py-20 sm:py-24 lg:py-24 border-b border-white/10"
    >
      <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-12">
        <p className="caption-3 uppercase tracking-widest text-[#FF8733] mb-6">
          Direct Local Service
        </p>
        <p className="heading-3 max-w-[680px] text-white leading-tight">
          {WORDS.map((word, idx) => {
            const isActive = idx < activeCount
            return (
              <span
                key={`${word}-${idx}`}
                className="inline-block mr-[0.28em] transition-opacity duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]"
                style={{ opacity: isActive ? 1 : 0.28 }}
              >
                {word}
              </span>
            )
          })}
        </p>
      </div>
    </section>
  )
}
