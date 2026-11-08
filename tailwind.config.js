/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        wise: {
          primary: '#9fe870',
          'primary-active': '#cdffad',
          'primary-neutral': '#c5edab',
          'primary-pale': 'rgb(var(--wise-primary-pale) / <alpha-value>)',
          ink: 'rgb(var(--wise-ink) / <alpha-value>)',
          'ink-deep': '#163300',
          body: 'rgb(var(--wise-body) / <alpha-value>)',
          mute: 'rgb(var(--wise-mute) / <alpha-value>)',
          canvas: 'rgb(var(--wise-canvas) / <alpha-value>)',
          'canvas-soft': 'rgb(var(--wise-canvas-soft) / <alpha-value>)',
          positive: '#2ead4b',
          'positive-deep': 'rgb(var(--wise-positive-deep) / <alpha-value>)',
          warning: '#ffd11a',
          'warning-deep': '#b86700',
          'warning-content': '#4a3b1c',
          negative: '#d03238',
          'negative-deep': '#a72027',
          'negative-darkest': '#a7000d',
          'negative-bg': '#320707',
          'accent-orange': '#ffc091',
          'accent-cyan': '#38c8ff',
        },
      },
      fontFamily: {
        sans: [
          "'Wise Sans'",
          "'Inter'",
          "system-ui",
          "-apple-system",
          "BlinkMacSystemFont",
          "sans-serif",
        ],
        mono: [
          "'JetBrains Mono'",
          "ui-monospace",
          "Menlo",
          "Monaco",
          "Consolas",
          "monospace",
        ],
      },
      borderRadius: {
        'wise-xl': '24px',
        'wise-lg': '16px',
        'wise-md': '12px',
        'wise-sm': '8px',
        'wise-pill': '9999px',
      },
    },
  },
  plugins: [],
}
