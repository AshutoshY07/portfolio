/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        midnight: '#101214',
        deepnavy: '#0F2228',
        slatebg: '#3C4D57',
        electric: '#B58963',
        cyanaccent: '#D8C3B4',
        offwhite: '#EFE7E1',
        muted: '#A19796',
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        display: ['Space Grotesk', 'Inter', 'sans-serif'],
        sora: ['Sora', 'Inter', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
