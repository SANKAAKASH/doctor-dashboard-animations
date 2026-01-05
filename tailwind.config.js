/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      animation: {
        'gradient-shift': 'gradient-shift 15s ease infinite',
        'float': 'float 20s ease-in-out infinite',
        'float-3d': 'float-3d 20s ease-in-out infinite',
        'shake': 'shake 0.5s ease-in-out',
      },
      keyframes: {
        'gradient-shift': {
          '0%, 100%': { 'background-position': '0% 50%' },
          '50%': { 'background-position': '100% 50%' },
        },
        'float': {
          '0%, 100%': { transform: 'translateY(0px) translateX(0px) rotate(0deg)', opacity: '0.3' },
          '33%': { transform: 'translateY(-30px) translateX(20px) rotate(120deg)', opacity: '0.6' },
          '66%': { transform: 'translateY(30px) translateX(-20px) rotate(240deg)', opacity: '0.4' },
        },
        'float-3d': {
          '0%, 100%': { transform: 'translateY(0px) translateX(0px) translateZ(0px) rotateY(0deg)' },
          '25%': { transform: 'translateY(-40px) translateX(30px) translateZ(20px) rotateY(90deg)' },
          '50%': { transform: 'translateY(-20px) translateX(-30px) translateZ(40px) rotateY(180deg)' },
          '75%': { transform: 'translateY(-60px) translateX(20px) translateZ(30px) rotateY(270deg)' },
        },
        'shake': {
          '0%, 100%': { transform: 'translateX(0)' },
          '10%, 30%, 50%, 70%, 90%': { transform: 'translateX(-5px)' },
          '20%, 40%, 60%, 80%': { transform: 'translateX(5px)' },
        },
      },
      backdropBlur: {
        xs: '2px',
      },
    },
  },
  plugins: [],
};
