/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        cream: {
          50: '#fffdf9',
          100: '#fdfbf7',
          200: '#f5efe6',
          300: '#ebdcd0',
        },
        rose: {
          950: '#4a1525',
          900: '#6b1d33',
          850: '#82243f',
        },
        gold: {
          DEFAULT: '#c5a059',
          light: '#dfc288',
          dark: '#9a7531',
        }
      },
      fontFamily: {
        serif: ['Cinzel', 'Fraunces', 'Georgia', 'serif'],
        sans: ['Plus Jakarta Sans', 'Inter', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        'luxury': '0 20px 40px -15px rgba(107, 29, 51, 0.07)',
        'luxury-lg': '0 25px 50px -12px rgba(107, 29, 51, 0.15)',
      }
    },
  },
  plugins: [],
};