import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./index.html', './src/**/*.{ts,tsx}', './shared/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        white: '#FFFFFF',
        paper: '#F5F8FA',
        'ink-navy': '#0B1620',
        'ink-navy-2': '#12263A',
        teal: {
          DEFAULT: '#00A8B5',
          deep: '#007C87',
          glow: '#35D6E0',
        },
        'red-soft': {
          DEFAULT: '#C8423F',
          dark: '#A8322F',
          glow: '#F48480',
        },
        'blue-subtle': '#2F5D8A',
        'blue-mist': '#E8EFF6',
        charcoal: '#4A4A4A',
        ink: '#111111',
      },
      fontFamily: {
        serif: ['"Libre Baskerville"', 'Georgia', 'serif'],
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
      },
      borderRadius: {
        card: '18px',
        panel: '20px',
      },
      boxShadow: {
        soft: '0 10px 30px -10px rgba(11, 22, 32, 0.10), 0 4px 12px -4px rgba(11, 22, 32, 0.06)',
        elevated: '0 22px 50px -15px rgba(11, 22, 32, 0.18), 0 8px 20px -6px rgba(11, 22, 32, 0.08)',
        'teal-glow': '0 0 32px -4px rgba(0, 168, 181, 0.35)',
        'red-glow': '0 10px 28px -6px rgba(200, 66, 63, 0.45)',
      },
      keyframes: {
        'spin-slow': {
          from: { transform: 'rotate(0deg)' },
          to: { transform: 'rotate(360deg)' },
        },
        'spin-slow-reverse': {
          from: { transform: 'rotate(360deg)' },
          to: { transform: 'rotate(0deg)' },
        },
        'pulse-ring': {
          '0%': { transform: 'scale(0.95)', opacity: '0.75' },
          '70%': { transform: 'scale(1.35)', opacity: '0' },
          '100%': { transform: 'scale(1.35)', opacity: '0' },
        },
        marquee: {
          '0%': { transform: 'translateX(0%)' },
          '100%': { transform: 'translateX(-50%)' },
        },
        shimmer: {
          '0%': { transform: 'translateX(-120%)' },
          '100%': { transform: 'translateX(220%)' },
        },
      },
      animation: {
        'spin-slow': 'spin-slow 48s linear infinite',
        'spin-slow-reverse': 'spin-slow-reverse 64s linear infinite',
        'pulse-ring': 'pulse-ring 2.2s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        marquee: 'marquee 32s linear infinite',
        shimmer: 'shimmer 1.2s ease-in-out',
      },
    },
  },
  plugins: [],
};

export default config;
