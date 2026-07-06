/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#D4AF37', // Gold
          dark: '#AA882C',
          light: '#F3E5AB',
        },
        bg: {
          dark: '#0A0E17', // Dark blue-black
          card: '#121824', // Card dark background
          accent: '#1B2336', // Slightly lighter blue-black
        },
        accent: {
          blue: '#1E3A8A', // Blue for physical site
          green: '#10B981', // Whatsapp green or secondary
        }
      },
      fontFamily: {
        serif: ['Playfair Display', 'serif'],
        sans: ['Montserrat', 'sans-serif'],
      }
    },
  },
  plugins: [],
}
