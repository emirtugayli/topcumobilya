import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        // Siyah tonları
        ink: {
          DEFAULT: '#0d0d0d',
          900: '#0a0a0a',
          800: '#141414',
          700: '#1c1c1c',
          600: '#3a3a3a',
          500: '#5c5c5c',
          400: '#8a8a8a',
        },
        // Koyu ahşap tonları
        wood: {
          50: '#f7f3ee',
          100: '#ece2d4',
          200: '#d8c3a5',
          300: '#bfa074',
          400: '#9c7c4f',
          500: '#7a5d37',
          600: '#5c4326',
          700: '#43301b',
          800: '#2e2013',
          900: '#1c130b',
        },
        // Altın / pirinç vurgu (logo ile uyumlu)
        gold: {
          DEFAULT: '#c9a44c',
          light: '#e2c372',
          dark: '#a07f30',
        },
      },
      fontFamily: {
        sans: ['var(--font-inter)', 'system-ui', 'sans-serif'],
        display: ['var(--font-playfair)', 'Georgia', 'serif'],
      },
      maxWidth: {
        container: '1240px',
      },
      boxShadow: {
        card: '0 4px 24px -8px rgba(0,0,0,0.18)',
        'card-lg': '0 18px 48px -16px rgba(0,0,0,0.28)',
      },
      keyframes: {
        'fade-up': {
          '0%': { opacity: '0', transform: 'translateY(16px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
      },
      animation: {
        'fade-up': 'fade-up 0.6s ease-out both',
      },
    },
  },
  plugins: [],
};

export default config;
