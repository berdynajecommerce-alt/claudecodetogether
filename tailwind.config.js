/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        cream: {
          DEFAULT: '#FDF9F5',
          100: '#FDF9F5',
          200: '#F5EDE0',
          300: '#EDE0D4',
        },
        sienna: {
          DEFAULT: '#B87251',
          50: '#FAF0E8',
          100: '#F0D8C4',
          200: '#E5BFA0',
          300: '#D4A074',
          400: '#C4885F',
          500: '#B87251',
          600: '#9B5C3E',
          700: '#7A4530',
        },
        brown: {
          900: '#2C1810',
          800: '#3D2315',
          700: '#6B4C36',
          600: '#8B7355',
          500: '#A89070',
          400: '#C4A882',
          100: '#F0E6D6',
        },
        sage: {
          DEFAULT: '#6B8F71',
          light: '#A8C5AD',
          dark: '#4A6E50',
        },
      },
      fontFamily: {
        display: ['"Playfair Display"', 'Georgia', 'serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      animation: {
        'fade-up': 'fadeUp 0.6s ease-out forwards',
        float: 'float 4s ease-in-out infinite',
      },
      keyframes: {
        fadeUp: {
          '0%': { opacity: '0', transform: 'translateY(30px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-12px)' },
        },
      },
    },
  },
  plugins: [],
}
