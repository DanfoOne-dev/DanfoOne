/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Manrope', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
      colors: {
        ink: {
          950: '#08090D',
          900: '#0C0E14',
          850: '#10131B',
          800: '#141824',
          700: '#1C2233',
          600: '#2A3350',
        },
        brand: {
          300: '#6FA8FF',
          400: '#4C8DF6',
          500: '#2563EB',
          600: '#1D4ED8',
          700: '#1E40AF',
        },
        gold: {
          300: '#FFE380',
          400: '#FFD429',
          500: '#F5C400',
          600: '#D9A900',
        },
      },
      boxShadow: {
        soft: '0 1px 2px rgba(8,9,13,0.06), 0 8px 24px rgba(8,9,13,0.08)',
        lift: '0 2px 4px rgba(8,9,13,0.08), 0 16px 40px rgba(8,9,13,0.14)',
        glowGold: '0 0 0 1px rgba(255,212,41,0.35), 0 8px 32px rgba(255,212,41,0.18)',
      },
      keyframes: {
        'fade-up': {
          '0%': { opacity: '0', transform: 'translateY(16px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        'dash-flow': {
          '0%': { strokeDashoffset: '24' },
          '100%': { strokeDashoffset: '0' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-8px)' },
        },
      },
      animation: {
        'fade-up': 'fade-up 0.6s ease-out both',
        'dash-flow': 'dash-flow 1.2s linear infinite',
        float: 'float 5s ease-in-out infinite',
      },
    },
  },
  plugins: [],
};
