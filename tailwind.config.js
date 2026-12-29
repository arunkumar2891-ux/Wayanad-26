/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        forest: {
          DEFAULT: '#183D32',
          50: '#EEF4F0',
          100: '#D8E6DE',
          200: '#B0CCBE',
          300: '#83AE99',
          400: '#5E8F76',
          500: '#47765A',
          600: '#3B644D',
          700: '#2F5240',
          800: '#244234',
          900: '#183D32',
          950: '#0F2A22',
        },
        ivory: '#F5F0E6',
        sand: {
          light: '#EADDC4',
          DEFAULT: '#D8C6A5',
          dark: '#BCA578',
        },
        gold: {
          light: '#EDD3A8',
          DEFAULT: '#D8A65A',
          dark: '#C08E42',
        },
        charcoal: '#252B27',
      },
      fontFamily: {
        serif: ['"Fraunces"', 'Georgia', 'serif'],
        sans: ['"Outfit"', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        card: '0 2px 8px rgba(24,61,50,0.06), 0 12px 32px rgba(24,61,50,0.08)',
        'card-hover': '0 4px 12px rgba(24,61,50,0.10), 0 20px 48px rgba(24,61,50,0.14)',
      },
      backgroundImage: {
        'mist-gradient': 'linear-gradient(180deg, rgba(24,61,50,0.85) 0%, rgba(24,61,50,0.35) 45%, rgba(24,61,50,0.9) 100%)',
        'gold-gradient': 'linear-gradient(135deg, #EDD3A8 0%, #D8A65A 100%)',
      },
    },
  },
  plugins: [],
};
