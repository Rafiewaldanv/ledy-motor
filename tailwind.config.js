/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['"Plus Jakarta Sans Variable"', 'sans-serif'],
      },
      boxShadow: {
        lembut: '0 1px 2px rgb(31 41 55 / 0.06), 0 12px 32px -8px rgb(31 41 55 / 0.16)',
      },
    },
  },
  plugins: [],
}
