/** @type {import('tailwindcss').Config} */
export default {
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
          'primary-pale': '#e2f6d5',
          ink: '#0e0f0c',
          'ink-deep': '#163300',
          body: '#454745',
          mute: '#868685',
          canvas: '#ffffff',
          'canvas-soft': '#e8ebe6',
          positive: '#2ead4b',
          'positive-deep': '#054d28',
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
