/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        neon: {
          cyan: '#00f0ff',
          purple: '#b400ff',
          magenta: '#ff00e5',
          blue: '#006eff',
        },
      },
      animation: {
        'neon-pulse': 'neonPulse 2s ease-in-out infinite',
        float: 'float 3s ease-in-out infinite',
      },
      keyframes: {
        neonPulse: {
          '0%, 100%': {
            textShadow: '0 0 7px #00f0ff, 0 0 10px #00f0ff, 0 0 21px #00f0ff',
          },
          '50%': {
            textShadow: '0 0 4px #00f0ff, 0 0 6px #00f0ff, 0 0 12px #00f0ff',
          },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' },
        },
      },
    },
  },
  plugins: [],
};
