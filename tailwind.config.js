/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        serif: ['Playfair Display', 'Georgia', 'serif'],
      },
      colors: {
        gold: {
          300: '#ebd299',
          400: '#dfba6e',
          500: '#cfa047',
          600: '#b38231',
        },
        estate: {
          950: '#0b1014',
          900: '#121920',
          800: '#1a242e',
        },
      },
    },
  },
  plugins: [],
};
