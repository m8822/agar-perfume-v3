/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      fontFamily: {
        serif: ['"Cormorant Garamond"', 'Georgia', 'Cambria', 'serif'],
        sans: ['"Jost"', 'system-ui', '-apple-system', 'sans-serif'],
        mono: ['ui-monospace', 'SFMono-Regular', 'Menlo', 'Monaco', 'Consolas', 'monospace']
      },
      colors: {
        linen: '#F3EFE6',
        alabaster: '#FAF7F1',
        limestone: '#EBE5D9',
        sage: {
          DEFAULT: '#4A5D4E',
          light: '#647C69',
          glow: '#89A890',
          deep: '#36463A'
        },
        terracotta: {
          DEFAULT: '#B56A4C',
          soft: '#C98468',
          deep: '#915036'
        },
        espresso: '#1E1B18',
        umber: '#575047',
        cedar: '#0E1412',
        pine: '#16201C',
        moss: '#1E2B26',
        amberbrass: '#D89B62',
        parchment: '#EFEAE0',
        lichen: '#B4AEA2'
      },
      borderRadius: {
        '4xl': '2rem',
        '5xl': '2.5rem'
      },
      boxShadow: {
        'botanical': '0 20px 50px -18px rgba(30, 27, 24, 0.14)',
        'botanical-dark': '0 24px 60px -18px rgba(0, 0, 0, 0.55)',
        'glass': '0 10px 30px -12px rgba(30, 27, 24, 0.10)'
      }
    }
  },
  plugins: []
};
