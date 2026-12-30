/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          navy: '#09255A',
          'navy-dark': '#061A42',
          blue: '#163D8E',
          'blue-light': '#2452B0',
          teal: '#22C0A8',
          'teal-dark': '#189E89',
          'teal-soft': '#E7F9F6',
          sky: '#EDF5FC',
          'sky-soft': '#F4F8FD',
          'sky-border': '#D7E5F5',
          ink: '#0F2547',
          muted: '#4A5F7A',
          whatsapp: '#25D366',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
        display: ['Poppins', 'Inter', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        card: '0 8px 30px -12px rgba(9, 37, 90, 0.10)',
        'card-hover': '0 18px 42px -14px rgba(9, 37, 90, 0.18)',
        nav: '0 6px 24px -10px rgba(9, 37, 90, 0.10)',
        pill: '0 10px 24px -10px rgba(22, 61, 142, 0.38)',
      },
      backgroundImage: {
        'hero-sky':
          'linear-gradient(105deg, #F6FAFF 0%, #EAF3FC 44%, #D9EAF9 100%)',
      },
    },
  },
  plugins: [],
};
