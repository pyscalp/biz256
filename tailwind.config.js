/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'brand-dark': '#1a202c', // A dark slate gray
        'brand-darker': '#12161f', // A slightly darker shade for backgrounds
        'brand-light': '#f7fafc', // An off-white
        'brand-accent': '#00bcd4', // A vibrant cyan/teal
        'brand-accent-hover': '#00a5bb', // A darker cyan for hover
      },
      fontFamily: {
        sans: ['"Inter"', 'sans-serif'],
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
      },
      animation: {
        fadeIn: 'fadeIn 1s ease-in-out',
      },
    },
  },
  plugins: [],
}