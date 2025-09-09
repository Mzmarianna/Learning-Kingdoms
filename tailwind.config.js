/** @type {import('tailwindcss').Config} */
import defaultTheme from 'tailwindcss/defaultTheme';

export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Poppins', ...defaultTheme.fontFamily.sans],
      },
      colors: {
        primary: {
          DEFAULT: '#0D0E12', // Near black
          light: '#1A1C23', // Card background
        },
        accent: {
          DEFAULT: '#00BFFF', // Deep sky blue
          secondary: '#BF40BF', // Magenta
          success: '#39FF14', // Neon green
          danger: '#FF073A', // Neon red
        },
        glow: {
          start: '#00BFFF',
          end: '#BF40BF',
        }
      },
      animation: {
        aurora: 'aurora 60s linear infinite',
      },
      keyframes: {
        aurora: {
          '0%': { backgroundPosition: '0% 50%' },
          '50%': { backgroundPosition: '100% 50%' },
          '100%': { backgroundPosition: '0% 50%' },
        },
      }
    },
  },
  plugins: [
    require('@tailwindcss/typography'),
  ],
}
