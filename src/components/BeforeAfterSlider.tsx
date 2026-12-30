import { useId, useState } from 'react'
import { MoveHorizontal } from 'lucide-react'

interface BeforeAfterSliderProps {
  beforeSrc: string
  afterSrc: string
  beforeAlt: string
  afterAlt: string
  label?: string
  initialPosition?: number
}

export default function BeforeAfterSlider({
  beforeSrc,
  afterSrc,
  beforeAlt,
  afterAlt,
  label = 'Compare before and after',
  initialPosition = 50,
}: BeforeAfterSliderProps) {
  const [position, setPosition] = useState(initialPosition)
  const id = useId()

  return (
    <div className="relative select-none overflow-hidden bg-[#102B46] group">
      <div className="relative aspect-[4/3] w-full overflow-hidden">
        <img
          src={afterSrc}
          alt={afterAlt}
          loading="lazy"
          decoding="async"
          draggable={false}
          className="absolute inset-0 h-full w-full object-cover object-center pointer-events-none"
        />

        <div
          className="absolute inset-0 overflow-hidden pointer-events-none"
          style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}
        >
          <img
            src={beforeSrc}
            alt={beforeAlt}
            loading="lazy"
            decoding="async"
            draggable={false}
            className="absolute inset-0 h-full w-full object-cover object-center"
          />
        </div>

        <div
          className="pointer-events-none absolute inset-y-0 z-10 w-0.5 bg-white shadow-md"
          style={{ left: `${position}%`, transform: 'translateX(-50%)' }}
          aria-hidden="true"
        >
          <span className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 flex h-9 w-9 items-center justify-center rounded-sm bg-[#1677C8] text-white border-2 border-white shadow-md transition-transform duration-200 group-hover:scale-105">
            <MoveHorizontal className="h-4 w-4" />
          </span>
        </div>

        <span
          className="pointer-events-none absolute top-3 left-3 z-10 rounded-sm bg-[#102B46]/90 text-white text-xs font-semibold tracking-wider uppercase px-2 py-1"
          aria-hidden="true"
        >
          Before
        </span>
        <span
          className="pointer-events-none absolute top-3 right-3 z-10 rounded-sm bg-[#1E9E52]/95 text-white text-xs font-semibold tracking-wider uppercase px-2 py-1"
          aria-hidden="true"
        >
          After
        </span>

        <label htmlFor={id} className="sr-only">
          {label}
        </label>
        <input
          id={id}
          type="range"
          min={0}
          max={100}
          value={position}
          onChange={(e) => setPosition(Number(e.target.value))}
          aria-label={label}
          className="absolute inset-0 z-20 h-full w-full cursor-ew-resize opacity-0 m-0"
        />
      </div>
    </div>
  )
}
