/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Core background palette
        bg: {
          dark: '#080811',
          surface: '#0f0f23',
          elevated: '#171738',
        },
        // Refined brand accents
        accent: {
          purple: '#8b5cf6',
          violet: '#7c3aed',
          blue: '#3b82f6',
          cyan: '#06b6d4',
          emerald: '#10b981',
          pink: '#ec4899',
        },
        // Text palette
        text: {
          primary: '#f8fafc',
          secondary: '#94a3b8',
          muted: '#64748b',
        },
        // Glass border tokens
        glass: {
          border: 'rgba(255, 255, 255, 0.08)',
          'border-hover': 'rgba(255, 255, 255, 0.16)',
          surface: 'rgba(15, 15, 35, 0.65)',
        },
        // Backwards compatibility tokens
        primary: '#080811',
        secondary: '#0f0f23',
        accent1: '#8b5cf6',
        accent2: '#ec4899',
        accent3: '#3b82f6',
        light: '#f8fafc',
      },
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'Inter', 'system-ui', '-apple-system', 'sans-serif'],
        display: ['Outfit', '"Plus Jakarta Sans"', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
      boxShadow: {
        'glow-purple': '0 0 30px -5px rgba(139, 92, 246, 0.3)',
        'glow-blue': '0 0 30px -5px rgba(59, 130, 246, 0.3)',
        'glow-cyan': '0 0 30px -5px rgba(6, 182, 212, 0.3)',
        'glass-card': '0 8px 32px 0 rgba(0, 0, 0, 0.37)',
      },
      animation: {
        'float': 'float 6s ease-in-out infinite',
        'pulse-subtle': 'pulse-subtle 4s ease-in-out infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        'pulse-subtle': {
          '0%, 100%': { opacity: '0.4' },
          '50%': { opacity: '0.8' },
        },
      },
    },
  },
  plugins: [],
}