/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        coffee: {
          50: '#fdf8f0',
          100: '#f9eddb',
          200: '#f2d7b0',
          300: '#e9bc7e',
          400: '#df9a4c',
          500: '#d68032',
          600: '#c46827',
          700: '#a34f22',
          800: '#854022',
          900: '#6d361e',
          950: '#3b1a0e',
        },
        cream: {
          50: '#fefdfb',
          100: '#fdf9f0',
          200: '#faf0dc',
          300: '#f5e3c0',
          400: '#efd19e',
          500: '#e8bc7a',
        },
      },
      fontFamily: {
        serif: ['Playfair Display', 'Georgia', 'serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
}