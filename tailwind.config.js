/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        burgundy: '#641D36',
        wine: '#8B2948',
        pinksoft: '#F4B6C2',
        rose: '#D98FA3',
        blush: '#FFF0F3',
        bg: 'rgb(var(--bg) / <alpha-value>)',
        surface: 'rgb(var(--surface) / <alpha-value>)',
        ink: 'rgb(var(--ink) / <alpha-value>)',
        mute: 'rgb(var(--mute) / <alpha-value>)',
        accent: 'rgb(var(--accent) / <alpha-value>)',
        accent2: 'rgb(var(--accent2) / <alpha-value>)',
        line: 'rgb(var(--line) / <alpha-value>)',
      },
      fontFamily: {
        display: ['var(--font-display)'],
        body: ['var(--font-body)'],
      },
      boxShadow: {
        glass: '0 24px 60px -24px rgb(var(--shadow) / 0.55), inset 0 1px 0 rgb(255 255 255 / 0.08)',
        glow: '0 0 34px rgb(var(--accent) / 0.38)',
      },
      keyframes: {
        blob: {
          '0%,100%': { transform: 'translate3d(0,0,0) scale(1)' },
          '50%': { transform: 'translate3d(40px,-30px,0) scale(1.15)' },
        },
        floaty: {
          '0%,100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        spinSlow: { to: { transform: 'rotate(360deg)' } },
        bounceY: {
          '0%,100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(8px)' },
        },
      },
      animation: {
        blob: 'blob 18s ease-in-out infinite',
        floaty: 'floaty 6s ease-in-out infinite',
        'spin-slow': 'spinSlow 28s linear infinite',
        'bounce-y': 'bounceY 2s ease-in-out infinite',
      },
    },
  },
  plugins: [],
};
