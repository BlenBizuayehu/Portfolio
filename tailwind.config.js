/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        display: ['"Instrument Serif"', 'Georgia', 'serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'monospace'],
      },
      colors: {
        ink: { DEFAULT: '#0b0c0e', 2: '#111317', 3: '#181b21', line: '#23262d' },
        bone: { DEFAULT: '#ece8df', 2: '#b9b5ac', 3: '#8a8780' },
        paper: { DEFAULT: '#f3f0e8', 2: '#e7e2d6', ink: '#16171a', mute: '#5d5a54' },
        signal: '#d6f26b',
      },
      maxWidth: { page: '1240px' },
    },
  },
  plugins: [],
};
