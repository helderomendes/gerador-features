/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        // Revi brand
        'revi-navy': '#001149',
        'revi-blue': '#1C7AFD',
        'revi-green': '#5EF750',
        'revi-grey': '#E6E6E6',
        // Refined dark surface palette (Linear-inspired, but with Revi navy undertone)
        surface: {
          0: '#07091A',   // body bg — navy-tinted near-black
          1: '#0C1024',   // panels
          2: '#11162F',   // cards / inputs
          3: '#1A2046',   // hover / active inputs
          4: '#252C5A',   // borders strong
        },
        border: {
          subtle: '#1A2046',
          DEFAULT: '#252C5A',
          strong: '#3A4480',
        },
        ink: {
          0: '#FAFBFF',   // primary text
          1: '#C9CFE4',   // secondary text
          2: '#8189A8',   // tertiary text
          3: '#525A78',   // disabled / hints
        },
      },
      fontFamily: {
        sans: ['Inter', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'Roboto', 'Arial', 'sans-serif'],
      },
      fontSize: {
        '2xs': ['0.6875rem', { lineHeight: '1rem' }],
      },
      boxShadow: {
        'glow-blue': '0 0 0 1px rgba(28,122,253,0.4), 0 0 20px -4px rgba(28,122,253,0.3)',
        'glow-green': '0 0 0 1px rgba(94,247,80,0.3), 0 0 16px -4px rgba(94,247,80,0.25)',
        'card': '0 1px 2px rgba(0,0,0,0.3), 0 0 0 1px rgba(255,255,255,0.04)',
        'panel': '0 8px 32px -8px rgba(0,0,0,0.5)',
      },
      backgroundImage: {
        'gradient-navy': 'linear-gradient(180deg, #07091A 0%, #0C1024 100%)',
        'gradient-glow': 'radial-gradient(circle at 20% 0%, rgba(28,122,253,0.08), transparent 50%), radial-gradient(circle at 80% 100%, rgba(94,247,80,0.04), transparent 50%)',
      },
      animation: {
        'fade-in': 'fade-in 0.2s ease-out',
        'slide-up': 'slide-up 0.3s ease-out',
        'pulse-soft': 'pulse-soft 2s ease-in-out infinite',
      },
      keyframes: {
        'fade-in': { '0%': { opacity: 0 }, '100%': { opacity: 1 } },
        'slide-up': { '0%': { opacity: 0, transform: 'translateY(8px)' }, '100%': { opacity: 1, transform: 'translateY(0)' } },
        'pulse-soft': { '0%, 100%': { opacity: 1 }, '50%': { opacity: 0.5 } },
      },
    },
  },
  plugins: [],
}
