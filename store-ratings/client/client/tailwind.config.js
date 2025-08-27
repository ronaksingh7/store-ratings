/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: [
    './index.html',
    './src/**/*.{ts,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        primary: '#10b981',
        muted: '#9ca3af',
      },
      boxShadow: {
        soft: '0 2px 10px rgba(0,0,0,0.06)'
      }
    },
  },
  plugins: [],
}


