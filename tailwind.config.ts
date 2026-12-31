import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        ivory: {
          50: '#fdfcf9',
          100: '#faf6ef',
          200: '#f4ede1',
          300: '#ece1cf',
          400: '#e2d3bd',
        },
        gold: {
          50: '#fdf8ec',
          100: '#faedd1',
          200: '#f4dba6',
          300: '#edc67a',
          400: '#e3b357',
          500: '#cda043',
          600: '#b3873a',
          700: '#8f6a2c',
          800: '#6b4f20',
          900: '#4a3517',
        },
        charcoal: {
          50: '#f6f6f5',
          100: '#e7e6e4',
          200: '#cfced9',
          300: '#a7a59d',
          400: '#7c7a70',
          500: '#56544c',
          600: '#3f3e38',
          700: '#2c2b26',
          800: '#1c1b17',
          900: '#100f0c',
        },
        sand: {
          100: '#f5efe5',
          200: '#ece2d2',
          300: '#ddccb2',
          400: '#c9b294',
        },
      },
      fontFamily: {
        serif: ['var(--font-serif)', 'Cormorant Garamond', 'Georgia', 'serif'],
        sans: ['var(--font-sans)', 'Jost', 'system-ui', 'sans-serif'],
      },
      letterSpacing: {
        ultra: '0.45em',
        wide2: '0.3em',
      },
      animation: {
        'fade-in': 'fadeIn 1s ease forwards',
        'fade-up': 'fadeUp 1s ease forwards',
        'gold-shimmer': 'goldShimmer 4s ease-in-out infinite',
        'float-slow': 'floatSlow 6s ease-in-out infinite',
        'spin-slow': 'spin 24s linear infinite',
        'marquee': 'marquee 38s linear infinite',
        'glow': 'glow 3s ease-in-out infinite',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        fadeUp: {
          '0%': { opacity: '0', transform: 'translateY(34px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        goldShimmer: {
          '0%, 100%': { backgroundPosition: '0% 50%' },
          '50%': { backgroundPosition: '100% 50%' },
        },
        floatSlow: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-14px)' },
        },
        marquee: {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' },
        },
        glow: {
          '0%, 100%': { opacity: '0.35' },
          '50%': { opacity: '0.9' },
        },
      },
      boxShadow: {
        soft: '0 10px 40px -12px rgba(74, 53, 23, 0.18)',
        'soft-lg': '0 24px 70px -20px rgba(74, 53, 23, 0.28)',
        gold: '0 8px 30px -8px rgba(205, 160, 67, 0.45)',
        card: '0 20px 60px -28px rgba(28, 27, 23, 0.35)',
      },
      backgroundImage: {
        'gold-gradient':
          'linear-gradient(110deg, #b3873a 0%, #e3b357 25%, #faedd1 50%, #e3b357 75%, #b3873a 100%)',
        'ivory-sheen':
          'linear-gradient(160deg, #fdfcf9 0%, #faf6ef 45%, #f4ede1 100%)',
        'gold-line':
          'linear-gradient(90deg, transparent, #cda043 50%, transparent)',
      },
    },
  },
  plugins: [],
};

export default config;
