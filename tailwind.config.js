/** @type {import('tailwindcss').Config} */
export default {
  content: [
    './index.html',
    './services.html',
    './blog.html',
    './contact.html',
    './src/**/*.{js,ts,jsx,tsx}',
  ],
  darkMode: 'class',
  theme: {
    extend: {
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'system-ui', '-apple-system', 'sans-serif'],
        display: ['"Plus Jakarta Sans"', 'system-ui', '-apple-system', 'sans-serif'],
        script: ['Caveat', 'cursive'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
      colors: {
        moss: {
          DEFAULT: '#4D6B3C',
          dark: '#3A522C',
          light: '#6E9456',
          soft: '#F4F7F2',
        },
        emerald: {
          accent: '#10B981',
        },
        editorial: {
          dark: '#111310',
          gray: '#60645E',
          border: 'rgba(0, 0, 0, 0.08)',
        },
      },
      boxShadow: {
        '2xs': '0 1px 1px 0 rgba(0, 0, 0, 0.03)',
        xs: '0 1px 2px 0 rgba(0, 0, 0, 0.05)',
        glass: '0 20px 40px -15px rgba(0, 0, 0, 0.05), 0 0 1px 1px rgba(0, 0, 0, 0.06)',
        'glass-hover':
          '0 30px 60px -20px rgba(77, 107, 60, 0.12), 0 0 1px 1px rgba(0, 0, 0, 0.1)',
        pill: '0 4px 20px rgba(0, 0, 0, 0.06)',
      },
      backdropBlur: {
        xs: '2px',
      },
      borderRadius: {
        xs: '0.125rem',
      },
      zIndex: {
        15: '15',
      },
    },
  },
  plugins: [],
};
