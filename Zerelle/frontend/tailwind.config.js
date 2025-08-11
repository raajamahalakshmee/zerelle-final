/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
    "./public/index.html"
  ],
  theme: {
    extend: {
      colors: {
        'zerelle': {
          'coffee': '#6F4E37',
          'tortilla': '#F4E2D8',
          'coffee-light': '#8B6B4A',
          'coffee-dark': '#5A3E2E',
          'tortilla-light': '#F8E8E0',
          'tortilla-dark': '#E8D4C8',
          'coffee-50': '#F8F6F4',
          'coffee-100': '#F0EDE8',
          'coffee-200': '#E1D9D0',
          'coffee-300': '#C7B8A8',
          'coffee-400': '#A8957F',
          'coffee-500': '#8B6B4A',
          'coffee-600': '#6F4E37',
          'coffee-700': '#5A3E2E',
          'coffee-800': '#4A3325',
          'coffee-900': '#3D2A1E',
          'tortilla-50': '#FEFCFA',
          'tortilla-100': '#FDF8F3',
          'tortilla-200': '#FBF0E7',
          'tortilla-300': '#F8E8E0',
          'tortilla-400': '#F4E2D8',
          'tortilla-500': '#E8D4C8',
          'tortilla-600': '#DCC6B8',
          'tortilla-700': '#C4A99A',
          'tortilla-800': '#A88C7A',
          'tortilla-900': '#8B6F5A'
        },
        'semantic': {
          'success': '#10B981',
          'success-light': '#34D399',
          'success-dark': '#059669',
          'warning': '#F59E0B',
          'warning-light': '#FBBF24',
          'warning-dark': '#D97706',
          'error': '#EF4444',
          'error-light': '#F87171',
          'error-dark': '#DC2626',
          'info': '#3B82F6',
          'info-light': '#60A5FA',
          'info-dark': '#2563EB'
        }
      },
      fontFamily: {
        'sans': ['Inter', 'system-ui', 'sans-serif'],
        'serif': ['Playfair Display', 'serif'],
        'display': ['Playfair Display', 'serif'],
        'body': ['Inter', 'system-ui', 'sans-serif']
      },
      fontSize: {
        'xs': ['0.75rem', { lineHeight: '1rem' }],
        'sm': ['0.875rem', { lineHeight: '1.25rem' }],
        'base': ['1rem', { lineHeight: '1.5rem' }],
        'lg': ['1.125rem', { lineHeight: '1.75rem' }],
        'xl': ['1.25rem', { lineHeight: '1.75rem' }],
        '2xl': ['1.5rem', { lineHeight: '2rem' }],
        '3xl': ['1.875rem', { lineHeight: '2.25rem' }],
        '4xl': ['2.25rem', { lineHeight: '2.5rem' }],
        '5xl': ['3rem', { lineHeight: '1' }],
        '6xl': ['3.75rem', { lineHeight: '1' }],
        '7xl': ['4.5rem', { lineHeight: '1' }],
        '8xl': ['6rem', { lineHeight: '1' }],
        '9xl': ['8rem', { lineHeight: '1' }]
      },
      spacing: {
        '18': '4.5rem',
        '88': '22rem',
        '128': '32rem',
        '144': '36rem'
      },
      animation: {
        'fade-in': 'fadeIn 0.5s ease-in-out',
        'fade-out': 'fadeOut 0.5s ease-in-out',
        'slide-up': 'slideUp 0.5s ease-out',
        'slide-down': 'slideDown 0.5s ease-out',
        'slide-left': 'slideLeft 0.5s ease-out',
        'slide-right': 'slideRight 0.5s ease-out',
        'bounce-gentle': 'bounceGentle 2s infinite',
        'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'wiggle': 'wiggle 1s ease-in-out infinite',
        'float': 'float 3s ease-in-out infinite',
        'glow': 'glow 2s ease-in-out infinite alternate'
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' }
        },
        fadeOut: {
          '0%': { opacity: '1' },
          '100%': { opacity: '0' }
        },
        slideUp: {
          '0%': { transform: 'translateY(20px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' }
        },
        slideDown: {
          '0%': { transform: 'translateY(-20px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' }
        },
        slideLeft: {
          '0%': { transform: 'translateX(20px)', opacity: '0' },
          '100%': { transform: 'translateX(0)', opacity: '1' }
        },
        slideRight: {
          '0%': { transform: 'translateX(-20px)', opacity: '0' },
          '100%': { transform: 'translateX(0)', opacity: '1' }
        },
        bounceGentle: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-5px)' }
        },
        wiggle: {
          '0%, 100%': { transform: 'rotate(-3deg)' },
          '50%': { transform: 'rotate(3deg)' }
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' }
        },
        glow: {
          '0%': { boxShadow: '0 0 5px #6F4E37' },
          '100%': { boxShadow: '0 0 20px #6F4E37, 0 0 30px #6F4E37' }
        }
      },
      boxShadow: {
        'coffee': '0 4px 6px -1px rgba(111, 78, 55, 0.1), 0 2px 4px -1px rgba(111, 78, 55, 0.06)',
        'coffee-lg': '0 10px 15px -3px rgba(111, 78, 55, 0.1), 0 4px 6px -2px rgba(111, 78, 55, 0.05)',
        'coffee-xl': '0 20px 25px -5px rgba(111, 78, 55, 0.1), 0 10px 10px -5px rgba(111, 78, 55, 0.04)',
        'tortilla': '0 4px 6px -1px rgba(244, 226, 216, 0.1), 0 2px 4px -1px rgba(244, 226, 216, 0.06)',
        'tortilla-lg': '0 10px 15px -3px rgba(244, 226, 216, 0.1), 0 4px 6px -2px rgba(244, 226, 216, 0.05)',
        'inner-coffee': 'inset 0 2px 4px 0 rgba(111, 78, 55, 0.06)',
        'inner-tortilla': 'inset 0 2px 4px 0 rgba(244, 226, 216, 0.06)'
      },
      borderRadius: {
        '4xl': '2rem',
        '5xl': '2.5rem'
      },
      backdropBlur: {
        'xs': '2px'
      },
      transitionProperty: {
        'height': 'height',
        'spacing': 'margin, padding'
      },
      zIndex: {
        '60': '60',
        '70': '70',
        '80': '80',
        '90': '90',
        '100': '100'
      }
    },
  },
  plugins: [
    require('@tailwindcss/forms'),
    require('@tailwindcss/typography'),
    require('@tailwindcss/aspect-ratio')
  ],
}
