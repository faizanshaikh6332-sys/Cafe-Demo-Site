/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        cream: '#FAF3E0',
        beige: '#EDE0C8',
        brown: {
          DEFAULT: '#6B3F2A',
          light: '#8B5E3C',
          dark: '#4A2A1A',
        },
        espresso: '#2C1A0E',
        gold: {
          DEFAULT: '#C8963E',
          light: '#D4A574',
          dark: '#A67A2E',
        },
        latte: '#D4A574',
        mocha: '#5C3317',
      },
      fontFamily: {
        serif: ['Playfair Display', 'Georgia', 'serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
        display: ['Cormorant Garamond', 'Georgia', 'serif'],
      },
      backgroundImage: {
        'gradient-warm': 'linear-gradient(135deg, #FAF3E0 0%, #EDE0C8 100%)',
        'gradient-espresso': 'linear-gradient(135deg, #2C1A0E 0%, #4A2A1A 100%)',
        'gradient-gold': 'linear-gradient(135deg, #C8963E 0%, #D4A574 100%)',
      },
      boxShadow: {
        'warm': '0 4px 24px rgba(107, 63, 42, 0.15)',
        'warm-lg': '0 8px 48px rgba(107, 63, 42, 0.25)',
        'gold': '0 4px 24px rgba(200, 150, 62, 0.3)',
      },
      animation: {
        'float': 'float 3s ease-in-out infinite',
        'shimmer': 'shimmer 2s linear infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
      },
      screens: {
        'xs': '375px',
      },
    },
  },
  plugins: [],
}
