/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./App.{js,jsx}', './src/**/*.{js,jsx}'],
  darkMode: 'class',
  presets: [require('nativewind/preset')],
  theme: {
    extend: {
      colors: {
        primary: {
          50: '#E9F3EF',
          100: '#CEE6DC',
          500: '#0B6B4F',
          700: '#075640',
          900: '#003F2D',
        },
        rice: '#E9B949',
        limestone: '#ECEBE6',
        ivory: '#F8F7F2',
        earth: '#B7653B',
      },
      fontFamily: {
        sans: ['BeVietnamPro_400Regular'],
        medium: ['BeVietnamPro_500Medium'],
        semibold: ['BeVietnamPro_600SemiBold'],
        bold: ['BeVietnamPro_700Bold'],
      },
      borderRadius: { card: '16px' },
    },
  },
  plugins: [],
};
