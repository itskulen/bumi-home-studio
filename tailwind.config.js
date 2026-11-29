/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        earth: {
          50: '#FAF8F5',
          100: '#F4EFEA',
          200: '#E7DDD3',
          300: '#D5C4B4',
          400: '#BAA18D',
          500: '#9E806B',
          600: '#846754',
          700: '#674F41',
          800: '#4D3B31',
          900: '#342822',
        },
        terracotta: {
          light: '#D3826A',
          DEFAULT: '#B85D3B',
          dark: '#8C3D22',
          deep: '#6F2E18'
        },
        linen: {
          DEFAULT: '#F7F5F0',
          dark: '#EFEBE3'
        },
        sandstone: {
          DEFAULT: '#E3DDD3',
          dark: '#CEC5B7'
        },
        studio: {
          olive: '#3B3830',
          dark: '#24221D',
          charcoal: '#1A1916',
          muted: '#7A7569'
        }
      },
      fontFamily: {
        serif: ['Italiana', 'Cormorant Garamond', 'Georgia', 'serif'],
        editorial: ['Playfair Display', 'Cormorant Garamond', 'serif'],
        sans: ['Plus Jakarta Sans', 'system-ui', 'sans-serif'],
      },
      letterSpacing: {
        widest: '.2em',
        ultra: '.3em'
      }
    },
  },
  plugins: [],
}
