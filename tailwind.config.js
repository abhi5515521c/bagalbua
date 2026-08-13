/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'bg-primary': 'var(--bg-primary)',
        'bg-secondary': 'var(--bg-secondary)',
        'text-primary': 'var(--text-primary)',
        'text-secondary': 'var(--text-secondary)',
        'accent': 'var(--accent)',
        'border-custom': 'var(--border)',
      },
      fontFamily: {
        display: ['"Bebas Neue"', 'cursive', 'sans-serif'],
        sans: ['"Inter"', 'sans-serif'],
      },
      boxShadow: {
        'accent-glow': '0 0 25px rgba(185, 28, 28, 0.4)',
        'accent-glow-lg': '0 0 40px rgba(185, 28, 28, 0.6)',
      }
    },
  },
  plugins: [],
}
