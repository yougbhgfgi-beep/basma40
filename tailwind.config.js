/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        ivory: '#FFF8F6',
        cream: '#FFFBF9',
        blush: '#FBE4EB',
        rose: '#DF97AD',
        roseDeep: '#C97A93',
        berry: '#A63E5D',
        gold: '#D8B076',
        goldSoft: '#F0D9B5',
        mauve: '#C3A0AE',
        ink: '#4A2436',
        muted: '#8A5C70',
        night: '#2C1624',
        plum: '#6B304A',
      },
      fontFamily: {
        display: ['"Tajawal"', 'sans-serif'],
        cute: ['"Amiri"', 'serif'],
        hand: ['"Aref Ruqaa"', 'serif'],
        body: ['"Tajawal"', 'sans-serif'],
      },
      boxShadow: {
        soft: '0 10px 30px rgba(66, 52, 68, 0.09)',
        card: '0 2px 6px rgba(66, 52, 68, 0.04), 0 18px 40px rgba(66, 52, 68, 0.08)',
        glow: '0 14px 36px rgba(181, 110, 126, 0.22)',
      },
      keyframes: {
        twinkle: {
          '0%,100%': { opacity: '0.3', transform: 'scale(0.85)' },
          '50%': { opacity: '1', transform: 'scale(1.15)' },
        },
        heartbeat: {
          '0%,100%': { transform: 'scale(1)' },
          '18%': { transform: 'scale(1.1)' },
          '32%': { transform: 'scale(1)' },
          '46%': { transform: 'scale(1.06)' },
        },
        drift: {
          '0%,100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-7px)' },
        },
      },
      animation: {
        twinkle: 'twinkle 3s ease-in-out infinite',
        heartbeat: 'heartbeat 2.8s ease-in-out infinite',
        drift: 'drift 5s ease-in-out infinite',
      },
    },
  },
  plugins: [],
}
