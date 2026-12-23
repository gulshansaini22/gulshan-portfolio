/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Reference portfolio core dark palette
        bg: {
          dark: '#0C0C0C',
          deep: '#080808',
          surface: '#141415',
          card: '#161616',
          elevated: '#181820',
        },
        // Cyber neon accents matching reference
        neon: {
          cyan: '#00F0FF',
          green: '#00FF88',
          purple: '#D980FA',
          magenta: '#B600A8',
          pink: '#FF3388',
          amber: '#FFB800',
          blue: '#4D7CFF',
          yellow: '#FFD700',
        },
        // Text palette
        text: {
          primary: '#D7E2EA',
          secondary: '#BBCCD7',
          muted: '#8B9DAA',
        },
        // Backwards compatible accents
        accent: {
          purple: '#D980FA',
          cyan: '#00F0FF',
          green: '#00FF88',
          pink: '#FF3388',
          blue: '#4D7CFF',
          amber: '#FFB800',
        },
      },
      fontFamily: {
        sans: ['Kanit', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'Roboto', 'sans-serif'],
        display: ['Kanit', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'SFMono-Regular', 'Menlo', 'monospace'],
      },
      boxShadow: {
        'neon-cyan': '0 0 12px rgba(0, 240, 255, 0.45), inset 0 0 8px rgba(0, 240, 255, 0.15)',
        'neon-green': '0 0 12px rgba(0, 255, 136, 0.45), inset 0 0 8px rgba(0, 255, 136, 0.15)',
        'neon-purple': '0 0 12px rgba(217, 128, 250, 0.45), inset 0 0 8px rgba(217, 128, 250, 0.15)',
        'neon-pink': '0 0 12px rgba(255, 51, 136, 0.45), inset 0 0 8px rgba(255, 51, 136, 0.15)',
        'neon-amber': '0 0 12px rgba(255, 184, 0, 0.45), inset 0 0 8px rgba(255, 184, 0, 0.15)',
        'neon-blue': '0 0 12px rgba(77, 124, 255, 0.45), inset 0 0 8px rgba(77, 124, 255, 0.15)',
        'card-dark': '0 10px 24px rgba(0, 0, 0, 0.85)',
        'card-deep': '0 20px 50px rgba(0, 0, 0, 0.95)',
      },
      dropShadow: {
        'neon-cyan': '0 0 12px rgba(0, 240, 255, 0.6)',
        'neon-green': '0 0 12px rgba(0, 255, 136, 0.6)',
        'neon-purple': '0 0 12px rgba(217, 128, 250, 0.6)',
        'neon-pink': '0 0 12px rgba(255, 51, 136, 0.6)',
        'neon-amber': '0 0 12px rgba(255, 184, 0, 0.6)',
      },
      animation: {
        'float': 'float 6s ease-in-out infinite',
        'pulse-subtle': 'pulse-subtle 3s ease-in-out infinite',
        'glow-spin': 'glow-spin 12s linear infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        'pulse-subtle': {
          '0%, 100%': { opacity: '0.6' },
          '50%': { opacity: '1' },
        },
        'glow-spin': {
          '0%': { transform: 'rotate(0deg)' },
          '100%': { transform: 'rotate(360deg)' },
        },
      },
    },
  },
  plugins: [],
}