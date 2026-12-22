/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        ivory: '#FFFAF2',
        pearl: '#FFF3EA',
        blush: '#F6D9D3',
        rose: '#E8B4B8',
        deepRose: '#C98A92',
        peach: '#F9D8C3',
        sage: '#9DB38E',
        leaf: '#C9D8BE',
        gold: '#C8A45C',
        goldLight: '#EBD79B',
        goldDark: '#9E7B38',
        powder: '#DCEAF0',
        sky: '#D6E8F5',
        skyDeep: '#9CC3E0',
        mint: '#CDE8D9',
        lilac: '#E6DBF3',
        butter: '#FFE9A8',
        cocoa: '#5B4040',
        mauve: '#7A5C5C',
      },
      fontFamily: {
        script: ['"Great Vibes"', '"Noto Serif Devanagari"', 'cursive'],
        heading: ['"Playfair Display"', '"Noto Serif Devanagari"', 'serif'],
        body: ['"Cormorant Garamond"', '"Noto Sans Devanagari"', 'serif'],
      },
    },
  },
  plugins: [],
};
