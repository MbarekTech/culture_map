/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        moroccan: {
          terracotta: '#E2725B',
          indigo: '#1E3A5F',
          emerald: '#2D5A27',
          sand: '#F4EBD0',
          gold: '#D4A853',
          crimson: '#9B2335'
        }
      },
      fontFamily: {
        display: ['Playfair Display', 'serif'],
        body: ['Inter', 'sans-serif']
      }
    },
  },
  plugins: [],
}
