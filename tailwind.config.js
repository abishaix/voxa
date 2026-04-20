/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        canvas: '#f2ede4',
        paper: '#fbf7ee',
        ink: '#1a1814',
        'ink-2': '#5a554b',
        'ink-3': '#8a8376',
        rule: '#e8e0d0',
        'rule-soft': '#efe8d8',
        blush: '#e8a59a',
        terra: '#c85a3f',
        kraft: '#d9bf94',
        'kraft-dark': '#c8aa7d',
        'kraft-text': '#5a4420',
        'accent-soft': '#f6ddd4',
      },
      spacing: {
        '1.25': '0.3125rem',
        '2.5': '0.625rem',
        '3.5': '0.875rem',
        '4.5': '1.125rem',
        '5.5': '1.375rem',
        '9.5': '2.375rem',
      },
      borderRadius: {
        '2.5': '0.625rem',
        '3.5': '0.875rem',
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        serif: ['Fraunces', 'serif'],
        handwrite: ['Caveat', 'cursive'],
      },
      fontSize: {
        xs: '10px',
        sm: '11px',
        base: '12.5px',
        lg: '13px',
        xl: '15px',
        '2xl': '18px',
        '3xl': '22px',
        '4xl': '26px',
        '5xl': '30px',
        '6xl': '48px',
      },
    },
  },
  plugins: [],
};
