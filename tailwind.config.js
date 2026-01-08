/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'macos-bg': '#1a1a1a',
        'macos-surface': '#2d2d2d',
        'macos-surface-light': '#3d3d3d',
        'macos-border': '#404040',
        'macos-accent': '#007AFF',
        'macos-red': '#FF5F57',
        'macos-yellow': '#FEBC2E',
        'macos-green': '#28C840',
      },
      fontFamily: {
        'sf': ['-apple-system', 'BlinkMacSystemFont', 'SF Pro Display', 'Segoe UI', 'Roboto', 'sans-serif'],
        'mono': ['SF Mono', 'JetBrains Mono', 'Menlo', 'Monaco', 'monospace'],
      },
      backdropBlur: {
        'macos': '20px',
      },
      animation: {
        'bounce-dock': 'bounce-dock 0.5s ease-in-out',
        'blink': 'blink 1s step-end infinite',
      },
      keyframes: {
        'bounce-dock': {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-20px)' },
        },
        'blink': {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0' },
        },
      },
    },
  },
  plugins: [],
}
