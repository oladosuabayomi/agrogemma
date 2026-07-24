/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/app/**/*.{js,jsx}',
    './src/components/**/*.{js,jsx}',
  ],
  theme: {
    extend: {
      colors: {
        forest: {
          950: '#0D2318',
          900: '#123524',
          800: '#16412C',
          700: '#1E5631',
          600: '#276B3E',
          500: '#328049',
          400: '#4E9A5F',
        },
        leaf: {
          500: '#5FB86B',
          400: '#7FCB86',
          300: '#A6DDAA',
          200: '#CDECCE',
        },
        mint: {
          50: '#F4F9F2',
          100: '#E9F4E5',
        },
        clay: {
          500: '#E2914F',
          400: '#EBAB74',
          100: '#FBEBD9',
        },
        ink: {
          900: '#131A15',
          700: '#334035',
          500: '#5B6960',
          300: '#93A198',
        },
      },
      fontFamily: {
        display: ['var(--font-sora)', 'sans-serif'],
        body: ['var(--font-inter)', 'sans-serif'],
        mono: ['var(--font-jetbrains)', 'monospace'],
      },
      boxShadow: {
        card: '0 1px 2px rgba(18,53,36,0.04), 0 8px 24px -8px rgba(18,53,36,0.12)',
        'card-lg': '0 4px 8px rgba(18,53,36,0.05), 0 24px 48px -16px rgba(18,53,36,0.18)',
        glow: '0 0 0 1px rgba(95,184,107,0.15), 0 0 40px rgba(95,184,107,0.25)',
      },
      backgroundImage: {
        'radial-fade': 'radial-gradient(circle at 50% 0%, rgba(95,184,107,0.16), transparent 60%)',
        grain: "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='120' height='120'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='2' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.035'/%3E%3C/svg%3E\")",
      },
      keyframes: {
        scanline: {
          '0%': { transform: 'translateY(-100%)' },
          '100%': { transform: 'translateY(100%)' },
        },
        'pulse-ring': {
          '0%': { transform: 'scale(0.9)', opacity: 0.7 },
          '80%, 100%': { transform: 'scale(1.6)', opacity: 0 },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        'fade-up': {
          '0%': { opacity: 0, transform: 'translateY(16px)' },
          '100%': { opacity: 1, transform: 'translateY(0px)' },
        },
      },
      animation: {
        scanline: 'scanline 2.2s ease-in-out infinite',
        'pulse-ring': 'pulse-ring 2.4s cubic-bezier(0.2,0.6,0.4,1) infinite',
        float: 'float 5s ease-in-out infinite',
        'fade-up': 'fade-up 0.6s ease forwards',
      },
      borderRadius: {
        '2xl': '1.25rem',
        '3xl': '1.75rem',
      },
    },
  },
  plugins: [],
};
