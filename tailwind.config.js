/** @type {import('tailwindcss').Config} */
export default {
  // Dark mode activado (muy recomendable en fintech 2025)
  darkMode: 'class',

  // Contenido: incluye todos los archivos relevantes
  content: [
    './index.html',
    './src/**/*.{js,ts,jsx,tsx,mdx,astro,vue,svelte}',
  ],

  theme: {
    extend: {
      // ────────────────────────────────────────────────
      // Colores – paleta principal + semánticos fintech
      // ────────────────────────────────────────────────
      colors: {
        primary: {
          50: '#eef2ff',
          100: '#e0e7ff',
          200: '#c7d2fe',
          300: '#a5b4fc',
          400: '#818cf8',
          500: '#6366f1',
          600: '#4f46e5',
          700: '#4338ca',
          800: '#3730a3',
          900: '#312e81',
          950: '#1e1b4b',
        },
        success: {
          50: '#f0fdf4',
          100: '#dcfce7',
          500: '#22c55e',
          600: '#16a34a',
          700: '#15803d',
          800: '#166534',
        },
        warning: {
          50: '#fffbeb',
          100: '#fef3c7',
          500: '#f59e0b',
          600: '#d97706',
          700: '#b45309',
        },
        danger: {
          50: '#fef2f2',
          100: '#fee2e2',
          500: '#ef4444',
          600: '#dc2626',
          700: '#b91c1c',
        },
        neutral: {
          50: '#f9fafb',
          100: '#f3f4f6',
          200: '#e5e7eb',
          300: '#d1d5db',
          400: '#9ca3af',
          500: '#6b7280',
          600: '#4b5563',
          700: '#374151',
          800: '#1f2937',
          900: '#111827',
          950: '#030712',
        },
      },

      // ────────────────────────────────────────────────
      // Animaciones – ampliadas y útiles para UI moderna
      // ────────────────────────────────────────────────
      animation: {
        float: 'float 6s ease-in-out infinite',
        'float-delayed': 'float-delayed 7.5s ease-in-out infinite',
        'fade-in-up': 'fadeInUp 0.8s ease-out forwards',
        'fade-in-right': 'fadeInRight 1s ease-out forwards',
        'breathe-slow': 'breathe 8s ease-in-out infinite',
        'pulse-glow': 'pulseGlow 2s infinite',
        'scale-in': 'scaleIn 0.6s ease-out forwards',
        marquee: 'marquee 30s linear infinite',
        'marquee-slow': 'marquee 45s linear infinite',
        'spin-slow': 'spin 20s linear infinite',
      },

      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-12px)' },
        },
        'float-delayed': {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-16px)' },
        },
        fadeInUp: {
          from: { opacity: '0', transform: 'translateY(32px)' },
          to: { opacity: '1', transform: 'translateY(0)' },
        },
        fadeInRight: {
          from: { opacity: '0', transform: 'translateX(48px)' },
          to: { opacity: '1', transform: 'translateX(0)' },
        },
        breathe: {
          '0%, 100%': { transform: 'scale(1)' },
          '50%': { transform: 'scale(1.025)' },
        },
        pulseGlow: {
          '0%, 100%': { boxShadow: '0 0 0 0 rgba(79, 70, 229, 0.35)' },
          '50%': { boxShadow: '0 0 0 12px rgba(79, 70, 229, 0)' },
        },
        scaleIn: {
          from: { opacity: '0', transform: 'scale(0.96)' },
          to: { opacity: '1', transform: 'scale(1)' },
        },
        marquee: {
          from: { transform: 'translateX(0)' },
          to: { transform: 'translateX(-50%)' },
        },
        spin: {
          from: { transform: 'rotate(0deg)' },
          to: { transform: 'rotate(360deg)' },
        },
      },

      // ────────────────────────────────────────────────
      // Sombras – más variedad y realismo
      // ────────────────────────────────────────────────
      boxShadow: {
        sm: '0 1px 3px rgba(0,0,0,0.08)',
        DEFAULT: '0 4px 12px rgba(0,0,0,0.08)',
        md: '0 10px 25px -5px rgba(0,0,0,0.1)',
        lg: '0 20px 40px -10px rgba(0,0,0,0.12)',
        xl: '0 25px 50px -12px rgba(0,0,0,0.25)',
        '2xl': '0 35px 80px -15px rgba(0,0,0,0.3)',
        'mockup': '0 60px 120px -20px rgba(0,0,0,0.25)',
        'mockup-lg': '0 80px 160px -30px rgba(0,0,0,0.3)',
        'card': '0 4px 20px rgba(0,0,0,0.08)',
        'inner-glow': 'inset 0 2px 4px rgba(0,0,0,0.06)',
      },

      // ────────────────────────────────────────────────
      // Tipografía – Inter + opción heading diferenciada
      // ────────────────────────────────────────────────
      fontFamily: {
        sans: ['Inter var', 'system-ui', 'sans-serif'],
        heading: ['Inter var', 'system-ui', 'sans-serif'],
        // Alternativas populares 2025: 'Manrope var', 'Satoshi var', 'Geist var'
      },

      // ────────────────────────────────────────────────
      // Bordes redondeados modernos
      // ────────────────────────────────────────────────
      borderRadius: {
        '4xl': '2rem',
        '5xl': '2.5rem',
        '6xl': '3rem',
        pill: '100vmax',
      },

      // ────────────────────────────────────────────────
      // Espaciado y transiciones
      // ────────────────────────────────────────────────
      spacing: {
        '18': '4.5rem',
        '22': '5.5rem',
        '128': '32rem',
      },

      transitionProperty: {
        height: 'height',
        spacing: 'margin, padding',
        width: 'width',
        'max-height': 'max-height',
      },

      // ────────────────────────────────────────────────
      // Aspect ratios útiles para mockups y cards
      // ────────────────────────────────────────────────
      aspectRatio: {
        phone: '9/19.5',     // ~iPhone ratio
        'phone-wide': '10/20',
        dashboard: '16/9',
        square: '1/1',
      },
    },
  },

  plugins: [
    // Descomenta los que necesites (instálalos con npm i -D)
    // require('@tailwindcss/forms'),
    // require('@tailwindcss/typography'),
    // require('@tailwindcss/aspect-ratio'),
    // require('@tailwindcss/container-queries'),
  ],
}