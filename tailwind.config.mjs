/** @type {import('tailwindcss').Config} */
export default {
  content: [
    './app/**/*.{js,jsx}',
    './components/**/*.{js,jsx}',
  ],
  theme: {
    extend: {
      colors: {
        forest:    '#1B3A2D',
        sage:      '#7A9E7E',
        gold:      '#C8A96E',
        offwhite:  '#FAF8F5',
        nearblack: '#0F1F17',
        charcoal:  '#1A1A1A',
        warmgray:  '#6B6B6B',
        surface:   '#F5F3F0',
        border:    '#E8E4DF',
      },
      fontFamily: {
        serif: ['var(--font-dm-serif)', 'Georgia', 'serif'],
        sans:  ['var(--font-inter)', 'Helvetica', 'sans-serif'],
      },
      maxWidth: {
        site: '1280px',
      },
      borderRadius: {
        card: '12px',
        btn:  '6px',
      },
      boxShadow: {
        nav: '0 2px 12px rgba(0,0,0,0.12)',
      },
    },
  },
  plugins: [],
}
