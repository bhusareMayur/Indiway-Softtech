/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui', '-apple-system', 'Segoe UI', 'Roboto', 'sans-serif'],
      },
      colors: {
        brand: {
          coral: '#D8533E',
          'coral-hover': '#BE422F',
          'coral-light': '#FDF2F0',
          green: '#238B51',
          'green-hover': '#1B6E40',
          'green-light': '#EEF8F2',
          steel: '#4D789C',
          'steel-hover': '#3B5F7D',
          'steel-light': '#F0F5F9',
        },
        surface: {
          white: '#FFFFFF',
          pearl: '#F7F8FA',
          charcoal: '#1E293B',
          border: '#E2E8F0',
        },
      },
    },
  },
  plugins: [],
};
