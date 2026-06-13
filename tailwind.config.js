/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#0057B8',
          light: '#1e73d3',
          dark: '#003e85',
        },
        secondary: {
          DEFAULT: '#00AEEF',
          light: '#33beef',
          dark: '#008bbd',
        },
        accent: {
          DEFAULT: '#16A34A',
          light: '#22c55e',
          dark: '#15803d',
        },
        darkBg: '#0F172A',
        lightBg: '#F8FAFC',
      },
      fontFamily: {
        sans: ['Outfit', 'Inter', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
