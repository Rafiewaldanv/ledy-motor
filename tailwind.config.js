/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['"Plus Jakarta Sans Variable"', 'sans-serif'],
      },
      colors: {
        tinta: '#3B2417',
        redup: '#755C4D',
        // Oranye ringan, dari yang paling pucat sampai warna untuk teks.
        jeruk: { 50: '#FFF6EE', 100: '#FFEBDB', 200: '#FFDABD', 300: '#FFC193', 400: '#FFA45C', 500: '#FF8F3D', 700: '#A84300' },
      },
      boxShadow: {
        lembut: '0 1px 2px rgb(168 67 0 / 0.06), 0 10px 32px -8px rgb(168 67 0 / 0.18)',
      },
    },
  },
  plugins: [],
}
