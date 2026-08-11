/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        github: {
          darkest: '#080c10',
          darker: '#0d1117',
          dark: '#161b22',
          card: '#1c2128',
          border: '#30363d',
          borderLight: '#444c56',
          text: '#e6edf3',
          muted: '#8b949e',
          accent: '#58a6ff',
          green: '#238636',
          greenBright: '#3fb950',
          purple: '#8957e5',
          purpleBright: '#a371f7',
          orange: '#f05032',
          amber: '#d29922',
          red: '#f85149',
        },
        git: {
          orange: '#f05032',
          red: '#de4c36',
        },
        gitlab: {
          orange: '#fc6d26',
          purple: '#e24329',
        }
      },
      fontFamily: {
        sans: ['Inter', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'Roboto', 'sans-serif'],
        mono: ['JetBrains Mono', 'Fira Code', 'Consolas', 'monospace'],
      },
      boxShadow: {
        'glow-green': '0 0 25px -5px rgba(63, 185, 80, 0.4)',
        'glow-blue': '0 0 25px -5px rgba(88, 166, 255, 0.4)',
        'glow-purple': '0 0 25px -5px rgba(163, 113, 247, 0.4)',
        'glow-orange': '0 0 25px -5px rgba(240, 80, 50, 0.4)',
        'glow-amber': '0 0 25px -5px rgba(210, 153, 34, 0.4)',
        'glow-red': '0 0 25px -5px rgba(248, 81, 73, 0.4)',
        'card-hover': '0 12px 32px -8px rgba(0, 0, 0, 0.6), 0 0 0 1px rgba(88, 166, 255, 0.2)',
      },
      animation: {
        'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'float': 'float 6s ease-in-out infinite',
        'glow-pulse': 'glowPulse 2s ease-in-out infinite alternate',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        glowPulse: {
          '0%': { opacity: '0.4' },
          '100%': { opacity: '0.8' },
        }
      }
    },
  },
  plugins: [],
}
