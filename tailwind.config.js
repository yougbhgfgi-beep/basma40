/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        emeraldDeep: '#071B16',
        emeraldNight: '#0C2B23',
        pine: '#144437',
        pineLight: '#1E5E4C',
        crimson: '#8B1228',
        crimsonBright: '#B81D38',
        velvet: '#5C0B1B',
        gold: '#D4A853',
        goldLight: '#F7E3AF',
        goldDeep: '#A67A2E',
        snow: '#FFFFFF',
        ivory: '#FFFDF8',
        frost: '#EBF5FC',
        ice: '#BCE0F7',
        ink: '#221418',
        muted: '#6C4A52',
      },
      fontFamily: {
        display: ['"Tajawal"', 'sans-serif'],
        cute: ['"Amiri"', 'serif'],
        hand: ['"Aref Ruqaa"', 'serif'],
        body: ['"Tajawal"', 'sans-serif'],
      },
      boxShadow: {
        soft: '0 10px 32px rgba(7, 27, 22, 0.14)',
        card: '0 4px 12px rgba(7, 27, 22, 0.08), 0 24px 54px rgba(7, 27, 22, 0.18)',
        goldGlow: '0 12px 36px rgba(212, 168, 83, 0.35)',
        crimsonGlow: '0 12px 34px rgba(139, 18, 40, 0.38)',
      },
      keyframes: {
        twinkle: {
          '0%,100%': { opacity: '0.35', transform: 'scale(0.85)' },
          '50%': { opacity: '1', transform: 'scale(1.2)' },
        },
        heartbeat: {
          '0%,100%': { transform: 'scale(1)' },
          '18%': { transform: 'scale(1.12)' },
          '32%': { transform: 'scale(1)' },
          '46%': { transform: 'scale(1.07)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '200% 0' },
          '100%': { backgroundPosition: '-200% 0' },
        },
        floatSlow: {
          '0%,100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-8px)' },
        },
      },
      animation: {
        twinkle: 'twinkle 3s ease-in-out infinite',
        heartbeat: 'heartbeat 2.6s ease-in-out infinite',
        shimmer: 'shimmer 6s linear infinite',
        floatSlow: 'floatSlow 5s ease-in-out infinite',
      },
    },
  },
  plugins: [],
}
