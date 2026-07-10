/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        ink: '#0F1419',
        surface: '#161C25',
        surface2: '#1D2530',
        line: '#2A3341',
        text: '#E4E9F0',
        muted: '#7C8896',
        pass: '#4ADE80',
        passDim: '#1F3B2C',
        signal: '#38BDF8',
        warn: '#F5B155',
        fail: '#F87171',
      },
      fontFamily: {
        mono: ['"JetBrains Mono"', 'monospace'],
        sans: ['Inter', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
