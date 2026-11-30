/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        ivory: '#F8F6F0',
        sand: '#E9E1D5',
        beige: '#D8C9B5',
        champagne: '#C8AD83',
        gold: {
          DEFAULT: '#A68A5D',
          light: '#BFA177',
        },
        forest: {
          DEFAULT: '#263B32',
          deep: '#1C2B24',
          moss: '#66735B',
          light: '#8B9680',
        },
        espresso: '#39352F',
        charcoal: '#292B28',
      },
      fontFamily: {
        display: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        sans: ['Manrope', 'system-ui', 'sans-serif'],
      },
      fontSize: {
        '8xl': '6.5rem',
        '9xl': '8rem',
      },
      letterSpacing: {
        'wide-2': '0.18em',
        'wide-3': '0.25em',
        'wide-4': '0.35em',
      },
      maxWidth: {
        'prose-narrow': '38rem',
        'prose-wide': '56rem',
      },
      transitionTimingFunction: {
        smooth: 'cubic-bezier(0.22, 1, 0.36, 1)',
      },
      keyframes: {
        'fade-up': {
          '0%': { opacity: '0', transform: 'translateY(24px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        'slow-zoom': {
          '0%': { transform: 'scale(1)' },
          '100%': { transform: 'scale(1.08)' },
        },
        'shimmer': {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
      },
      animation: {
        'fade-up': 'fade-up 1.2s cubic-bezier(0.22, 1, 0.36, 1) both',
        'slow-zoom': 'slow-zoom 18s ease-out forwards',
        'shimmer': 'shimmer 3s linear infinite',
      },
    },
  },
  plugins: [],
}
