/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        'oswald': ['Oswald', 'sans-serif'],
        'roboto': ['Roboto', 'sans-serif'],
      },
      colors: {
        'dim-red': '#ff0040',
        'dim-red-dark': '#8B0000',
      },
      animation: {
        'drip': 'drip 2s infinite',
        'glitch-1': 'glitch-1 0.3s infinite linear alternate-reverse',
        'glitch-2': 'glitch-2 0.3s infinite linear alternate-reverse',
      },
      keyframes: {
        drip: {
          '0%': { height: '0', opacity: '1' },
          '50%': { height: '30px', opacity: '1' },
          '100%': { height: '50px', opacity: '0' },
        },
        'glitch-1': {
          '0%': { clipPath: 'inset(20% 0 60% 0)', transform: 'translate(-2px, 2px)' },
          '20%': { clipPath: 'inset(60% 0 10% 0)', transform: 'translate(2px, -2px)' },
          '40%': { clipPath: 'inset(40% 0 40% 0)', transform: 'translate(-2px, 2px)' },
          '60%': { clipPath: 'inset(80% 0 5% 0)', transform: 'translate(2px, -2px)' },
          '80%': { clipPath: 'inset(10% 0 70% 0)', transform: 'translate(-2px, 2px)' },
          '100%': { clipPath: 'inset(30% 0 30% 0)', transform: 'translate(2px, -2px)' },
        },
        'glitch-2': {
          '0%': { clipPath: 'inset(10% 0 80% 0)', transform: 'translate(2px, -2px)' },
          '20%': { clipPath: 'inset(30% 0 50% 0)', transform: 'translate(-2px, 2px)' },
          '40%': { clipPath: 'inset(70% 0 20% 0)', transform: 'translate(2px, -2px)' },
          '60%': { clipPath: 'inset(20% 0 60% 0)', transform: 'translate(-2px, 2px)' },
          '80%': { clipPath: 'inset(50% 0 30% 0)', transform: 'translate(2px, -2px)' },
          '100%': { clipPath: 'inset(0% 0 90% 0)', transform: 'translate(-2px, -2px)' },
        },
      },
    },
  },
  plugins: [],
}
