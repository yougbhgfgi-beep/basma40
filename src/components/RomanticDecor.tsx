import { Heart } from 'lucide-react'

/** توهّج شموع ناعم (بوكيه) للخلفيات المسائية الرومانسية */
export function BokehGlow({ count = 8, className = '' }: { count?: number; className?: string }) {
  return (
    <div className={`absolute inset-0 overflow-hidden pointer-events-none ${className}`} aria-hidden="true">
      {Array.from({ length: count }).map((_, i) => (
        <span key={i} className="absolute rounded-full blur-2xl"
          style={{
            width: 60 + (i % 4) * 35,
            height: 60 + (i % 4) * 35,
            right: `${(i * 29 + 6) % 92}%`,
            top: `${(i * 37 + 8) % 88}%`,
            background: i % 2 === 0
              ? 'radial-gradient(circle, rgba(255,215,230,0.30), transparent 70%)'
              : 'radial-gradient(circle, rgba(246,227,194,0.26), transparent 70%)',
          }} />
      ))}
    </div>
  )
}

/** وردة مرسومة بخط رفيع + أوراق، زخرفة رومانسية هادئة */
export function RoseFlourish({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 220 220" className={className} fill="none" aria-hidden="true">
      <g stroke="currentColor" strokeWidth="1.1" strokeLinecap="round" strokeLinejoin="round">
        <path d="M26,200 C78,164 120,112 186,40" />
        <path d="M78,162 Q56,140 44,152 Q56,174 78,162 Z" />
        <path d="M116,122 Q142,104 154,118 Q136,138 116,122 Z" />
        <path d="M146,90 Q124,66 112,80 Q126,100 146,90 Z" />
        <path d="M96,146 Q118,164 132,154 Q116,134 96,146 Z" />
        {/* Rose bloom */}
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
      <span className="h-px w-16 sm:w-24 bg-gradient-to-l from-transparent to-[#D8B076]" />
      <Heart className="w-3.5 h-3.5 fill-[#C97A93] text-[#C97A93]" strokeWidth={1} />
      <span className="h-px w-16 sm:w-24 bg-gradient-to-r from-transparent to-[#D8B076]" />
    </div>
  )
}

/** ومضات ذهبية وقلوب صغيرة متناثرة */
export function LoveSparkles({ count = 12, reduced = false }: { count?: number; reduced?: boolean }) {
  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden" aria-hidden="true">
      {Array.from({ length: count }).map((_, i) => (
        <span key={i} className="absolute"
          style={{
            right: `${(i * 31 + 7) % 94}%`,
            top: `${(i * 23 + 5) % 90}%`,
            color: i % 3 === 0 ? '#F6E3C2' : '#DF97AD',
            fontSize: i % 4 === 0 ? 15 : 9,
            opacity: 0.65,
            animation: reduced ? 'none' : `twinkle ${2.8 + (i % 4) * 0.5}s ease-in-out ${i * 0.15}s infinite`,
          }}>
          {i % 3 === 0 ? '♥' : '✦'}
        </span>
      ))}
    </div>
  )
}
