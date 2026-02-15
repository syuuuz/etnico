
/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'dorigen-green': '#006837',
        'dorigen-yellow': '#FDCB02',
      }
    },
  },
  plugins: [],
}
