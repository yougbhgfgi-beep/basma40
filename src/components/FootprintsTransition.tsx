import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { Gift } from 'lucide-react'
import { BokehGlow } from './RomanticDecor'
import { PineSprig } from './FestiveDecor'

type Props = { reduced: boolean }

export default function FootprintsTransition({ reduced }: Props) {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, amount: 0.35 })

  // RTL: trail goes from right toward the gift on the left
  const steps = Array.from({ length: 11 }).map((_, i) => ({
    x: 950 - i * 75,
    y: 185 - i * 7 + (i % 2 === 0 ? -8 : 8),
    rot: i % 2 === 0 ? 10 : -10,
  }))

  return (
    <div ref={ref} className="relative z-10 h-[240px] sm:h-[280px] overflow-hidden" aria-label="مشينا سوا في الثلج">
      <div className="absolute inset-0" style={{ background: 'linear-gradient(180deg, #FFF8F6, #F8E3EA 45%, #FFFBF9)' }} />
      <BokehGlow count={5} />
      <PineSprig className="absolute top-2 end-[3%] w-24 opacity-50 pointer-events-none" />
      <svg viewBox="0 0 1000 300" className="absolute inset-0 w-full h-full" preserveAspectRatio="none" aria-hidden="true">
        <path d="M0,90 C180,50 360,120 560,80 C760,40 880,110 1000,70 L1000,300 L0,300 Z" fill="#ECC5D0" opacity="0.3" />
        <path d="M0,150 C200,115 400,170 620,135 C820,105 920,155 1000,130 L1000,300 L0,300 Z" fill="#FFFBF9" opacity="0.9" />
      </svg>

      <motion.p initial={{ opacity: 0, y: reduced ? 0 : 8 }} animate={{ opacity: inView ? 1 : 0, y: 0 }}
        transition={{ duration: reduced ? 0.1 : 0.7 }}
        className="absolute top-8 inset-x-0 text-center font-cute text-xl sm:text-2xl text-[#A63E5D]">
        مشينا سوا في الثلج… ولسه الطريق فيه مفاجآت
      </motion.p>

      <svg viewBox="0 0 1000 300" className="absolute inset-0 w-full h-full pointer-events-none" aria-hidden="true">
        {steps.map((s, i) => (
          <motion.g key={i} initial={{ opacity: 0, scale: 0.7 }}
            animate={inView ? { opacity: 0.45, scale: 1 } : { opacity: 0, scale: 0.7 }}
            transition={{ delay: reduced ? 0 : 0.1 + i * 0.1, duration: reduced ? 0.1 : 0.4 }}
            transform={`translate(${s.x}, ${s.y}) rotate(${s.rot})`}>
            <ellipse cx="0" cy="0" rx="8" ry="13" fill="#C79CAC" />
            <ellipse cx="0" cy="15" rx="6.5" ry="6.5" fill="#C79CAC" />
          </motion.g>
        ))}
      </svg>

      <motion.div initial={{ opacity: 0, scale: 0.85 }} animate={inView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.85 }}
        transition={{ delay: reduced ? 0 : 1.3, duration: reduced ? 0.1 : 0.6 }}
        className="absolute start-[8%] sm:start-[13%] bottom-[16%] flex flex-col items-center">
        <div className="relative w-12 h-12 rounded-xl bg-[#C97A93] border border-[#FFFBF9] shadow-soft flex items-center justify-center text-[#FFFBF9]">
          <Gift className="w-5 h-5" strokeWidth={1.5} />
        </div>
        <span className="mt-2 font-display text-[11px] text-[#8A5C70]">هدية تنتظرك</span>
      </motion.div>
    </div>
  )
}
