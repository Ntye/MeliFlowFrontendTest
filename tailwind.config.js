/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{html,ts}",
  ],
  theme: {
    extend: {
      colors: {
        'honey': {
          light: '#FFFBEB',
          DEFAULT: '#FBBF24',
          dark: '#D97706',
        },
        'sand': {
          light: '#FDFBF7',
          DEFAULT: '#F5EFE6',
        },
        'brown': {
          soft: '#A16207',
        }
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
