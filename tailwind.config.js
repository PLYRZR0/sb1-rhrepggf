/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      animation: {
        'spin-slow': 'spin 3s linear infinite'
      },
      colors: {
        // Nieuwe Brinkers huisstijl
        primary: {
          50: '#fef2f2',
          100: '#fee2e2',
          200: '#fecaca',
          300: '#fca5a5',
          400: '#f87171',
          500: '#ef4444',
          600: '#dc2626',
          700: '#b91c1c',
          800: '#991b1b',
          900: '#7A1C1C', // Hoofdkleur dieprood
        },
        secondary: {
          50: '#f9fafb',
          100: '#f3f4f6',
          200: '#e5e7eb',
          300: '#d1d5db',
          400: '#9ca3af',
          500: '#6b7280',
          600: '#4b5563',
          700: '#374151',
          800: '#1f2937',
          900: '#1C1C1C', // Donkergrijs/antraciet
        },
        accent: {
          50: '#fef2f2',
          100: '#fee2e2',
          200: '#fecaca',
          300: '#fca5a5',
          400: '#f87171',
          500: '#ef4444',
          600: '#dc2626',
          700: '#b91c1c',
          800: '#991b1b',
          900: '#4E0F0F', // Donkerrood voor hover effecten
        },
        neutral: {
          50: '#FFFFFF', // Wit
          100: '#f8fafc',
          200: '#f1f5f9',
          300: '#e2e8f0',
          400: '#cbd5e1',
          500: '#B0B0B0', // Zacht zilvergrijs
          600: '#64748b',
          700: '#475569',
          800: '#334155',
          900: '#1e293b',
        },
        // Legacy support - map old colors to new ones
        gold: {
          50: '#fef2f2',
          100: '#fee2e2',
          200: '#fecaca',
          300: '#fca5a5',
          400: '#f87171',
          500: '#7A1C1C', // Map to primary red
          600: '#b91c1c',
          700: '#991b1b',
          800: '#7f1d1d',
          900: '#4E0F0F',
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
          900: '#1C1C1C', // Map to secondary dark
        }
      }
    },
  },
  plugins: [],
};