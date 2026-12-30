/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        ink: {
          DEFAULT: '#141F33',
          50: '#3B537D',
          100: '#31456A',
          200: '#283A5A',
          300: '#1F3050',
          400: '#1A2944',
          500: '#141F33',
          600: '#101929',
          700: '#0C131F',
          800: '#080D15',
          900: '#04070A',
        },
        parchment: {
          DEFAULT: '#F3EEE0',
          dim: '#E7DFC9',
          card: '#FAF6EA',
        },
        brass: {
          DEFAULT: '#C9A227',
          light: '#E0BE55',
          dark: '#9C7B18',
        },
        rust: {
          DEFAULT: '#A5433A',
          light: '#C1584D',
        },
        sage: {
          DEFAULT: '#6E8F6B',
          light: '#87A884',
        },
        slateink: {
          DEFAULT: '#8B95A6',
        },
      },
      fontFamily: {
        display: ['"Fraunces"', 'serif'],
        body: ['"Inter"', 'sans-serif'],
        read: ['"Source Serif 4"', 'serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
      backgroundImage: {
        'wood-grain': 'linear-gradient(180deg, #7A5230 0%, #5E3D22 100%)',
        'catalog-card': 'repeating-linear-gradient(0deg, transparent, transparent 27px, rgba(20,31,51,0.06) 28px)',
      },
      boxShadow: {
        'card': '0 1px 2px rgba(4,7,10,0.4), 0 8px 24px -8px rgba(4,7,10,0.5)',
        'stamp': '0 0 0 1px rgba(165,67,58,0.5)',
      },
      keyframes: {
        flipIn: {
          '0%': { transform: 'rotateY(-12deg) scale(0.94)', opacity: 0 },
          '100%': { transform: 'rotateY(0deg) scale(1)', opacity: 1 },
        },
        stampIn: {
          '0%': { transform: 'scale(2.2) rotate(-18deg)', opacity: 0 },
          '60%': { transform: 'scale(0.95) rotate(-8deg)', opacity: 1 },
          '100%': { transform: 'scale(1) rotate(-8deg)', opacity: 1 },
        },
        drawerOpen: {
          '0%': { transform: 'translateY(-6px)', opacity: 0 },
          '100%': { transform: 'translateY(0)', opacity: 1 },
        },
      },
      animation: {
        flipIn: 'flipIn 0.35s cubic-bezier(0.2,0.7,0.3,1)',
        stampIn: 'stampIn 0.4s cubic-bezier(0.34,1.56,0.64,1)',
        drawerOpen: 'drawerOpen 0.2s ease-out',
      },
    },
  },
  plugins: [],
}

