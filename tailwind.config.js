/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
    "./components/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'text-white': '#F2F2F2',
        'primary-orange': '#F7931E',
        'primary-black': '#333333',
      },
    },
  },
  plugins: [],
}

