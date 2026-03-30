/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          500: '#667eea',
          600: '#5a67d8',
        },
        secondary: {
          500: '#764ba2',
        },
      },
      animation: {
        'spin-slow': 'spin 1s linear infinite',
        'bounce-slight': 'bounce 0.5s ease-in-out',
      },
    },
  },
  plugins: [],
}
