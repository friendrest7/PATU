import type { Config } from 'tailwindcss';

const config: Config = {
  darkMode: ['class'],
  content: [
    './app/**/*.{ts,tsx}',
    './components/**/*.{ts,tsx}',
    './context/**/*.{ts,tsx}',
    './lib/**/*.{ts,tsx}',
    './messages/**/*.json'
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          50: '#edfdf4',
          100: '#d3f8e1',
          200: '#a8efc4',
          300: '#6bdfa0',
          400: '#3bc97c',
          500: '#1ea864',
          600: '#15874f',
          700: '#106740',
          800: '#0d5134',
          900: '#0a432a'
        }
      },
      boxShadow: {
        glass: '0 20px 60px rgba(2, 6, 23, 0.18)',
        glow: '0 0 40px rgba(30, 168, 100, 0.35)'
      },
      backgroundImage: {
        'radial-green':
          'radial-gradient(circle at top, rgba(30,168,100,0.35), transparent 55%), linear-gradient(180deg, rgba(2,6,23,0.92), rgba(2,6,23,0.75))'
      }
    }
  },
  plugins: []
};

export default config;
