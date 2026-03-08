/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        tinder: {
          red: '#fe3c72',
          pink: '#ff655b',
          green: '#42e6a4',
          black: '#21262e',
        }
      }
    },
  },
  plugins: [],
}
