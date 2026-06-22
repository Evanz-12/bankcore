import type { Config } from 'tailwindcss'

const config: Config = {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        brand: {
          DEFAULT: '#6C47FF',
          dim: 'rgba(108, 71, 255, 0.15)',
          glow: 'rgba(108, 71, 255, 0.25)',
        },
        success: {
          DEFAULT: '#00C896',
          dim: 'rgba(0, 200, 150, 0.15)',
        },
        danger: {
          DEFAULT: '#FF4D6A',
          dim: 'rgba(255, 77, 106, 0.15)',
        },
        app: {
          bg: '#08070F',
          surface: '#0F0D1F',
          muted: '#7B7A8E',
          text: '#F2EFFF',
          faint: 'rgba(242, 239, 255, 0.35)',
        },
        land: {
          bg: '#F5F3FF',
          text: '#0A0814',
          secondary: '#4A4668',
          muted: '#8B88A8',
          lime: '#C8FF57',
        },
      },
      fontFamily: {
        display: ['Space Grotesk', 'sans-serif'],
        body: ['Inter', 'sans-serif'],
      },
      boxShadow: {
        'glow-brand': '0 0 60px rgba(108, 71, 255, 0.20)',
        'glow-success': '0 0 40px rgba(0, 200, 150, 0.15)',
        'glow-danger': '0 0 40px rgba(255, 77, 106, 0.15)',
        card: '0 4px 24px rgba(0, 0, 0, 0.25)',
      },
      backdropBlur: {
        glass: '20px',
      },
      borderRadius: {
        '2xl': '20px',
        '3xl': '28px',
        '4xl': '36px',
      },
    },
  },
  plugins: [],
}

export default config
