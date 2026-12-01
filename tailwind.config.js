/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        makol: {
          red: {
            DEFAULT: '#C8102E',
            hover: '#A50D25',
            light: '#FDF2F4',
            dark: '#8B0A1F'
          },
          green: {
            DEFAULT: '#174D2B',
            hover: '#113A20',
            light: '#F0F5F2',
            dark: '#0C2816'
          },
          bg: '#F7F8F5',
          text: '#252525',
          muted: '#737373',
          border: '#E5E7EB',
          surface: '#FFFFFF',
        }
      },
      fontFamily: {
        sans: ['Plus Jakarta Sans', 'Inter', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        'card': '0 1px 3px 0 rgba(0, 0, 0, 0.05), 0 1px 2px 0 rgba(0, 0, 0, 0.03)',
        'card-hover': '0 10px 15px -3px rgba(0, 0, 0, 0.08), 0 4px 6px -2px rgba(0, 0, 0, 0.04)',
      }
    },
  },
  plugins: [],
}
