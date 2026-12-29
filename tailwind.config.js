/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        forest: {
          DEFAULT: '#174D32',
          deep: '#103B29',
          dark: '#0F3522',
          light: '#1F6341',
        },
        leaf: {
          DEFAULT: '#4C9B55',
          light: '#64B26C',
        },
        harvest: {
          DEFAULT: '#D9A441',
          dark: '#B8872C',
          light: '#E7BC67',
        },
        cream: '#F7F8F1',
        charcoal: '#303830',
        body: '#303830',
      },
      fontFamily: {
        heading: ['Poppins', 'sans-serif'],
        body: ['Inter', 'sans-serif'],
      },
      boxShadow: {
        card: '0 8px 30px rgba(23, 77, 50, 0.08)',
        'card-hover': '0 16px 40px rgba(23, 77, 50, 0.14)',
      },
    },
  },
  plugins: [],
};
