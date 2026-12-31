import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        // Warm cream / ivory foundation — gallery-paper white
        ivory: {
          50: '#fdfcf8',
          100: '#faf7f1',
          200: '#f4efe5',
          300: '#ece4d5',
          400: '#e2d8c4',
        },
        // Champagne gold — used sparingly as the signature accent
        gold: {
          50: '#fbf6ea',
          100: '#f6ecd3',
          200: '#ecd9a8',
          300: '#e0c176',
          400: '#d8b677',
          500: '#c9a15e',
          600: '#a8843f',
          700: '#8a6b32',
          800: '#6b5226',
          900: '#4d3719',
        },
        // Warm charcoal — ink, never pure black
        charcoal: {
          50: '#f7f6f3',
          100: '#e9e7e2',
          200: '#d2cec6',
          300: '#a9a399',
          400: '#7f796d',
          500: '#595348',
          600: '#423e35',
          700: '#2e2b24',
          800: '#1d1a15',
          900: '#12100c',
        },
        // Warm sand neutrals
        sand: {
          100: '#f3ede2',
          200: '#e8dec9',
          300: '#d9c7a4',
          400: '#c2a97f',
        },
      },
      fontFamily: {
        serif: ['var(--font-serif)', 'Bodoni Moda', 'Georgia', 'serif'],
        sans: ['var(--font-sans)', 'Manrope', 'system-ui', 'sans-serif'],
      },
      letterSpacing: {
        ultra: '0.45em',
        wide2: '0.3em',
        wide3: '0.22em',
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
        soft: '0 10px 40px -12px rgba(77, 55, 25, 0.16)',
        'soft-lg': '0 24px 70px -20px rgba(77, 55, 25, 0.24)',
        gold: '0 8px 30px -8px rgba(201, 161, 94, 0.45)',
        card: '0 20px 60px -28px rgba(29, 26, 21, 0.32)',
      },
      backgroundImage: {
        'gold-gradient':
          'linear-gradient(110deg, #a8843f 0%, #d8b677 25%, #f6ecd3 50%, #d8b677 75%, #a8843f 100%)',
        'ivory-sheen':
          'linear-gradient(160deg, #fdfcf8 0%, #faf7f1 45%, #f4efe5 100%)',
        'gold-line':
          'linear-gradient(90deg, transparent, #c9a15e 50%, transparent)',
      },
    },
  },
  plugins: [],
};

export default config;
