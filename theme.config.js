/** @type {import('tailwindcss').Config} */
export default {
  theme: {
    extend: {
      animation: {
        'spin-slow': 'spin 3s linear infinite'
      },
      colors: {
        gold: {
          50: '#fbf7ed',
          100: '#f5ecd1',
          200: '#e9d4a7',
          300: '#deb974',
          400: '#d4a04d',
          500: '#c68a35',
          600: '#b47129',
          700: '#955724',
          800: '#7a4724',
          900: '#653b21',
        },
        dark: {
          50: '#f6f6f7',
          100: '#e1e3e7',
          200: '#c2c6ce',
          300: '#9ca2ae',
          400: '#767d8d',
          500: '#5b6273',
          600: '#484d5d',
          700: '#3b3f4d',
          800: '#323542',
          900: '#1f2028',
        }
      }
    },
  },
};