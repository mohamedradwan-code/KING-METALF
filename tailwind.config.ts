import type { Config } from 'tailwindcss'

export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        steel: {
          900: '#0a0a0a',
          850: '#0f0f10',
          800: '#111315',
          750: '#16181a',
          700: '#1a1a1a',
          sheen: '#9aa0a6'
        }
      },
      boxShadow: {
        'inner-steel': 'inset 0 1px 1px rgba(255,255,255,0.06), inset 0 -1px 2px rgba(0,0,0,0.65)',
        'glossy': '0 0 0 1px rgba(255,255,255,0.06), inset 0 1px 0 rgba(255,255,255,0.06)'
      },
      backgroundImage: {
        'steel-gradient': 'linear-gradient(140deg, #0a0a0a 0%, #111315 40%, #1a1a1a 100%), radial-gradient(1200px circle at 0% 0%, rgba(255,255,255,0.05), rgba(0,0,0,0) 40%)'
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'Segoe UI', 'Roboto', 'Helvetica', 'Arial', 'sans-serif']
      }
    }
  },
  plugins: []
} satisfies Config
