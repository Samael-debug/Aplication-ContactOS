/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{vue,js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        'display': ['"Syne"', 'sans-serif'],
        'body': ['"DM Sans"', 'sans-serif'],
        'mono': ['"JetBrains Mono"', 'monospace'],
      },
      colors: {
        ink: {
          50: '#f0f0f4',
          100: '#e0e1ea',
          200: '#c2c4d6',
          300: '#9497b8',
          400: '#6b6f97',
          500: '#4d5079',
          600: '#3c3e63',
          700: '#2e3050',
          800: '#1e2038',
          900: '#13152a',
          950: '#0b0c1a',
        },
        coral: {
          400: '#ff7a6b',
          500: '#ff5c4a',
          600: '#e63f2c',
        },
        mint: {
          400: '#4aecc0',
          500: '#22d9a8',
        },
        amber: {
          400: '#fbbf24',
          500: '#f59e0b',
        }
      },
      boxShadow: {
        'glow': '0 0 30px rgba(255, 92, 74, 0.2)',
        'glow-mint': '0 0 30px rgba(34, 217, 168, 0.15)',
        'card': '0 4px 24px rgba(11, 12, 26, 0.4)',
      },
      backgroundImage: {
        'grid-pattern': "url(\"data:image/svg+xml,%3Csvg width='40' height='40' viewBox='0 0 40 40' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cpath d='M0 40L40 0H20L0 20M40 40V20L20 40' fill='%23ffffff' fill-opacity='0.02'/%3E%3C/g%3E%3C/svg%3E\")",
      }
    },
  },
  plugins: [],
}
