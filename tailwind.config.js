/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        midnight: '#080D19',
        deepnavy: '#0B1220',
        electric: '#398BFF',
        cyanaccent: '#48D9F5',
        offwhite: '#F3F6FC',
        muted: '#8B9BB4',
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
