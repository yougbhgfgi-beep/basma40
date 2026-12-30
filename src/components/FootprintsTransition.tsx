import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { Gift } from 'lucide-react'
import { BokehGlow } from './RomanticDecor'
import { PineSprig } from './FestiveDecor'

type Props = { reduced: boolean }

export default function FootprintsTransition({ reduced }: Props) {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, amount: 0.25 })

  const steps = Array.from({ length: 11 }).map((_, i) => ({
    x: 950 - i * 75,
    y: 185 - i * 7 + (i % 2 === 0 ? -8 : 8),
    rot: i % 2 === 0 ? 10 : -10,
  }))

  return (
    <div ref={ref} className="relative z-10 h-[250px] sm:h-[290px] overflow-hidden" aria-label="مشينا سوا في الثلج">
      <div className="absolute inset-0" style={{ background: 'linear-gradient(180deg, #FFFDF8 0%, #EBF5FC 48%, #FFFDF8 100%)' }} />
      <BokehGlow count={6} />
      <PineSprig className="absolute top-3 end-[3%] w-28 opacity-70 pointer-events-none" />
      <svg viewBox="0 0 1000 300" className="absolute inset-0 w-full h-full" preserveAspectRatio="none" aria-hidden="true">
        <path d="M0,90 C180,50 360,120 560,80 C760,40 880,110 1000,70 L1000,300 L0,300 Z" fill="#BCE0F7" opacity="0.35" />
        <path d="M0,150 C200,115 400,170 620,135 C820,105 920,155 1000,130 L1000,300 L0,300 Z" fill="#FFFFFF" opacity="0.95" />
      </svg>

      <motion.p
        initial={{ opacity: 0, y: reduced ? 0 : 8 }}
        animate={{ opacity: inView ? 1 : 0, y: 0 }}
        transition={{ duration: reduced ? 0.1 : 0.6 }}
        className="absolute top-8 inset-x-0 text-center font-cute text-2xl sm:text-3xl text-[#8B1228] px-4"
      >
        مشينا سوا في الثلج… ولسه الطريق فيه مفاجآت
      </motion.p>

      <svg viewBox="0 0 1000 300" className="absolute inset-0 w-full h-full pointer-events-none" aria-hidden="true">
        {steps.map((s, i) => (
          <motion.g
            key={i}
            initial={{ opacity: 0, scale: 0.7 }}
            animate={inView ? { opacity: 0.6, scale: 1 } : { opacity: 0, scale: 0.7 }}
            transition={{ delay: reduced ? 0 : 0.1 + i * 0.09, duration: reduced ? 0.1 : 0.35 }}
            transform={`translate(${s.x}, ${s.y}) rotate(${s.rot})`}
          >
            <ellipse cx="0" cy="0" rx="8" ry="13" fill="#D4A853" />
            <ellipse cx="0" cy="15" rx="6.5" ry="6.5" fill="#D4A853" />
          </motion.g>
        ))}
        {/* Heart drawn in the snow along the trail */}
        <motion.path
          d="M255,212 C250,204 238,206 241,216 C243,222 251,226 255,232 C259,226 267,222 269,216 C272,206 260,204 255,212 Z"
          fill="none"
          stroke="#B81D38"
          strokeWidth="2.4"
          strokeLinecap="round"
          strokeLinejoin="round"
          initial={{ opacity: 0, scale: 0.7 }}
          animate={inView ? { opacity: 0.75, scale: 1 } : { opacity: 0, scale: 0.7 }}
          transition={{ delay: reduced ? 0 : 1.0, duration: reduced ? 0.1 : 0.5 }}
        />
      </svg>

      <motion.div
        initial={{ opacity: 0, scale: 0.85 }}
        animate={inView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.85 }}
        transition={{ delay: reduced ? 0 : 1.1, duration: reduced ? 0.1 : 0.5 }}
        className="absolute start-[8%] sm:start-[13%] bottom-[16%] flex flex-col items-center"
      >
        <div className="relative w-13 h-13 p-3 rounded-2xl bg-[#8B1228] border-2 border-[#F7E3AF] shadow-crimsonGlow flex items-center justify-center text-[#FFFDF8]">
          <Gift className="w-6 h-6" strokeWidth={1.6} />
        </div>
        <span className="mt-2 font-display text-xs font-bold text-[#144437]">هدية تنتظرك</span>
      </motion.div>
    </div>
  )
}
