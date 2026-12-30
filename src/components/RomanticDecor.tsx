import { Heart } from 'lucide-react'

/** توهّج أضواء الكريسماس الدافئة (بوكيه ذهبي وياقوتي) */
export function BokehGlow({ count = 10, className = '' }: { count?: number; className?: string }) {
  return (
    <div className={`absolute inset-0 overflow-hidden pointer-events-none ${className}`} aria-hidden="true">
      {Array.from({ length: count }).map((_, i) => (
        <span
          key={i}
          className="absolute rounded-full blur-2xl"
          style={{
            width: 70 + (i % 4) * 38,
            height: 70 + (i % 4) * 38,
            right: `${(i * 29 + 6) % 92}%`,
            top: `${(i * 37 + 8) % 88}%`,
            background:
              i % 3 === 0
                ? 'radial-gradient(circle, rgba(247,227,175,0.28), transparent 70%)'
                : i % 3 === 1
                  ? 'radial-gradient(circle, rgba(184,29,56,0.22), transparent 70%)'
                  : 'radial-gradient(circle, rgba(188,224,247,0.2), transparent 70%)',
          }}
        />
      ))}
    </div>
  )
}

/** زخرفة ورد الشتاء والخط الذهبي */
export function RoseFlourish({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 220 220" className={className} fill="none" aria-hidden="true">
      <g stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M26,200 C78,164 120,112 186,40" />
        <path d="M78,162 Q56,140 44,152 Q56,174 78,162 Z" />
        <path d="M116,122 Q142,104 154,118 Q136,138 116,122 Z" />
        <path d="M146,90 Q124,66 112,80 Q126,100 146,90 Z" />
        <path d="M96,146 Q118,164 132,154 Q116,134 96,146 Z" />
        <circle cx="186" cy="40" r="26" />
        <path d="M186,24 C176,24 170,34 176,42 C180,48 190,48 194,42 C198,35 192,28 184,30 C178,32 178,40 184,42" />
        <path d="M168,48 C174,60 196,62 204,48" />
        <path d="M172,22 C178,12 196,12 202,24" />
        <path d="M186,14 C192,4 206,8 208,20" />
      </g>
    </svg>
  )
}

/** فاصل ذهبي رفيع في منتصفه قلب */
export function HeartDivider({ className = '' }: { className?: string }) {
  return (
    <div className={`flex items-center justify-center gap-3 ${className}`} aria-hidden="true">
      <span className="h-[1.5px] w-16 sm:w-24 bg-gradient-to-l from-[#D4A853] to-transparent" />
      <Heart className="w-3.5 h-3.5 fill-[#8B1228] text-[#D4A853]" strokeWidth={1.2} />
      <span className="h-[1.5px] w-16 sm:w-24 bg-gradient-to-r from-[#D4A853] to-transparent" />
    </div>
  )
}

/** ومضات ذهبية وثلوج وقلوب متناثرة */
export function LoveSparkles({ count = 16, reduced = false }: { count?: number; reduced?: boolean }) {
  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden" aria-hidden="true">
      {Array.from({ length: count }).map((_, i) => (
        <span
          key={i}
          className="absolute"
          style={{
            right: `${(i * 31 + 7) % 94}%`,
            top: `${(i * 23 + 5) % 90}%`,
            color: i % 3 === 0 ? '#F7E3AF' : i % 3 === 1 ? '#FFFFFF' : '#FF8FA3',
            fontSize: i % 4 === 0 ? 15 : 10,
            opacity: 0.78,
            animation: reduced ? 'none' : `twinkle ${2.6 + (i % 4) * 0.5}s ease-in-out ${i * 0.15}s infinite`,
          }}
        >
          {i % 3 === 0 ? '✦' : i % 3 === 1 ? '❄' : '♥'}
        </span>
      ))}
    </div>
  )
}
