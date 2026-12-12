/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['"Poppins"', 'sans-serif'],
        heading: ['"Montserrat"', 'sans-serif'],
      },
      colors: {
        brand: {
          orange: '#FF6600',
          dark: '#333333',
          light: '#F5F5F5'
        }
      }
    },
  },
  plugins: [],
}
