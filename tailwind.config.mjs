/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{astro,html,js,jsx,ts,tsx,md,mdx}'],
  theme: {
    extend: {
      colors: {
        // Warm, editorial light palette — charcoal ink + warm white + a single ochre accent
        paper: '#ffffff',
        sand: '#f6f3ec', // warm off-white section background
        cream: '#faf8f3',
        ink: {
          DEFAULT: '#1a1712',
          900: '#1a1712',
          800: '#2c2820',
          700: '#423c31',
        },
        muted: '#766c5c', // warm gray body text
        line: '#e7e1d5', // hairline borders
        accent: {
          DEFAULT: '#b07a1d', // muted ochre / gold
          dark: '#8f6217',
          soft: '#f3ead8', // tint background
        },
      },
      fontFamily: {
        display: ['Fraunces', 'Georgia', 'serif'],
        body: ['Inter', 'system-ui', 'sans-serif'],
      },
      letterSpacing: {
        tightest: '-0.04em',
      },
      keyframes: {
        'fade-up': {
          '0%': { opacity: '0', transform: 'translateY(24px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        'marquee': {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' },
        },
        'ken-burns': {
          '0%': { transform: 'scale(1)' },
          '100%': { transform: 'scale(1.08)' },
        },
      },
      animation: {
        'fade-up': 'fade-up 0.7s cubic-bezier(0.16, 1, 0.3, 1) forwards',
        'marquee': 'marquee 38s linear infinite',
        'ken-burns': 'ken-burns 14s ease-out forwards',
      },
      boxShadow: {
        soft: '0 1px 3px rgba(26,23,18,0.04), 0 12px 32px -12px rgba(26,23,18,0.12)',
        lift: '0 24px 60px -20px rgba(26,23,18,0.28)',
      },
    },
  },
  plugins: [],
};
