/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
      },
      colors: {
        background: '#111827',
        'background-secondary': '#1F2937',
        primary: '#3B82F6',
        'text-primary': '#F3F4F6',
        'text-secondary': '#9CA3AF',
      },
      animation: {
        'fade-in-up': 'fadeInUp 0.8s ease-out forwards',
        'slide-in-left': 'slideInLeft 0.8s ease-out forwards',
        blink: 'blink 1s step-end infinite',
        'gentle-float': 'gentleFloat linear infinite',
      },
      keyframes: {
        fadeInUp: {
          '0%': { opacity: '0', transform: 'translateY(20px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        slideInLeft: {
          '0%': { opacity: '0', transform: 'translateX(-20px)' },
          '100%': { opacity: '1', transform: 'translateX(0)' },
        },
        blink: {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0' },
        },
        gentleFloat: {
          '0%': { transform: 'translateY(20px) rotate(0deg)', opacity: '0' },
          '50%': { opacity: '0.3' },
          '100%': { transform: 'translateY(-100vh) translateX(50px) rotate(20deg)', opacity: '0' },
        },
      },
    },
  },
  plugins: [],
};
