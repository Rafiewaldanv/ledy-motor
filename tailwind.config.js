/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Barlow', 'sans-serif'],
        heading: ['"Barlow Condensed"', 'sans-serif'],
      },
      colors: {
        oranye: '#FF6600',
        aspal: '#15171A',
        jalan: '#23262B',
        marka: '#F4F5F3',
        abu: '#A9AFB5',
        kebun: '#1E4D3B',
      },
    },
  },
  plugins: [],
}
