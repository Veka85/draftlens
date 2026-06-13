/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        gold: {
          300: '#F0D080',
          400: '#E0B04B',
          500: '#C8942A',
          600: '#A8740A',
        },
        navy: {
          700: '#1a2a45',
          800: '#0d1526',
          900: '#070d1a',
          950: '#040810',
        },
      },
      animation: {
        'float': 'float 4s ease-in-out infinite',
        'glow-pulse': 'glow-pulse 3s ease-in-out infinite',
        'fade-in-up': 'fade-in-up 0.6s ease-out forwards',
        'fade-in': 'fade-in 0.5s ease-out forwards',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        'glow-pulse': {
          '0%, 100%': { boxShadow: '0 0 20px rgba(200, 148, 42, 0.2)' },
          '50%': { boxShadow: '0 0 40px rgba(200, 148, 42, 0.45)' },
        },
        'fade-in-up': {
          from: { opacity: '0', transform: 'translateY(24px)' },
          to: { opacity: '1', transform: 'translateY(0)' },
        },
        'fade-in': {
          from: { opacity: '0' },
          to: { opacity: '1' },
        },
      },
      backgroundImage: {
        'grid-pattern': `linear-gradient(rgba(26,42,69,0.4) 1px, transparent 1px),
                         linear-gradient(90deg, rgba(26,42,69,0.4) 1px, transparent 1px)`,
        'hero-glow': 'radial-gradient(ellipse 80% 60% at 50% -10%, rgba(200,148,42,0.15) 0%, transparent 70%)',
        'gold-gradient': 'linear-gradient(135deg, #F0D080 0%, #C8942A 50%, #E8C060 100%)',
      },
    },
  },
  plugins: [],
}
