/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        salsa: {
          orange: '#f97316',
          yellow: '#facc15',
          red: '#dc2626',
          purple: '#7e22ce',
          // añadimos variantes para más profundidad
          neon: '#ff7b00',
          fucsia: '#e11d74',
        },
      },
      fontFamily: {
        display: ['Righteous', 'cursive'], // títulos, números, rango
        body: ['Inter', 'system-ui', 'sans-serif'], // cuerpo, descripciones
      },
      boxShadow: {
        'neon-orange': '0 0 15px #f97316, 0 0 30px #f97316',
        'neon-yellow': '0 0 15px #facc15, 0 0 30px #facc15',
        'neon-red': '0 0 12px #dc2626, 0 0 25px #dc2626',
        'glass': '0 8px 32px rgba(0,0,0,0.25)',
      },
      keyframes: {
        'bounce-salsa': {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        'pulse-neon': {
          '0%, 100%': { boxShadow: '0 0 10px #facc15' },
          '50%': { boxShadow: '0 0 25px #f97316, 0 0 50px #dc2626' },
        },
      },
      animation: {
        'bounce-salsa': 'bounce-salsa 0.7s ease-in-out infinite',
        'pulse-neon': 'pulse-neon 2s ease-in-out infinite',
      },
      backdropBlur: {
        xs: '2px',
      },
    },
  },
  plugins: [],
};