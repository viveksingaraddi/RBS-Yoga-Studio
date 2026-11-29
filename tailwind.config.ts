import type { Config } from 'tailwindcss';

/**
 * RBS Yoga Studio design tokens.
 *
 * Palette is unchanged (it is the brand). What is added here is the *token
 * layer* the codebase was missing: a container, a type scale, radius,
 * keyframes — several of which were being used as utility classes that
 * silently did nothing (`rounded-xs`, `animate-fadeIn`) because nothing
 * declared them.
 */
export default {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    container: {
      center: true,
      padding: {
        DEFAULT: '1.5rem',
        sm: '2rem',
        lg: '2.5rem',
        xl: '3rem',
      },
      screens: {
        '2xl': '80rem',
      },
    },
    extend: {
      colors: {
        forest: {
          DEFAULT: '#173F34',
          light: '#215345',
          dark: '#0F2A23',
        },
        sage: {
          DEFAULT: '#E9EDE5',
          light: '#F3F6F0',
          dark: '#D2DAD0',
        },
        ivory: {
          DEFAULT: '#F8F6F0',
          pure: '#FCFBF9',
          muted: '#EDE9DF',
        },
        earth: {
          DEFAULT: '#B69B73',
          light: '#C7B08D',
          dark: '#9E825A',
        },
        olive: {
          DEFAULT: '#68776B',
          light: '#829285',
          dark: '#4E5B50',
        },
        charcoal: {
          DEFAULT: '#1E3029',
          soft: '#2C3D36',
        },
        /* Accessible accent for small text on ivory — 5.1:1, unlike earth (2.4:1) */
        moss: '#4E5B50',
      },
      fontFamily: {
        /* Bound to the next/font variables so the webfont is always used */
        serif: ['var(--font-serif)', 'Cormorant Garamond', 'Georgia', 'serif'],
        sans: ['var(--font-sans)', 'Inter', 'system-ui', 'sans-serif'],
      },
      fontSize: {
        /* Display scale for editorial headings */
        'display-2': ['clamp(2.75rem, 6vw, 4.5rem)', { lineHeight: '1.04', letterSpacing: '-0.02em' }],
        'display-1': ['clamp(3.25rem, 8vw, 6.5rem)', { lineHeight: '0.98', letterSpacing: '-0.025em' }],
        'title-1': ['clamp(2rem, 4vw, 3.25rem)', { lineHeight: '1.1', letterSpacing: '-0.015em' }],
        'title-2': ['clamp(1.6rem, 3vw, 2.5rem)', { lineHeight: '1.15', letterSpacing: '-0.01em' }],
      },
      borderRadius: {
        xs: '2px',
      },
      boxShadow: {
        subtle: '0 4px 20px -2px rgba(23, 63, 52, 0.06)',
        card: '0 10px 30px -4px rgba(23, 63, 52, 0.08)',
        elevated: '0 20px 40px -6px rgba(23, 63, 52, 0.12)',
        lift: '0 24px 60px -20px rgba(15, 42, 35, 0.28)',
      },
      backgroundImage: {
        'hero-glow':
          'radial-gradient(58% 52% at 18% 12%, rgba(233, 237, 229, 0.95) 0%, rgba(248, 246, 240, 0) 62%), radial-gradient(46% 46% at 88% 8%, rgba(182, 155, 115, 0.22) 0%, rgba(248, 246, 240, 0) 68%)',
        'hero-veil':
          'linear-gradient(180deg, rgba(248,246,240,0) 55%, rgba(248,246,240,0.85) 88%, #F8F6F0 100%)',
        'forest-grad': 'linear-gradient(140deg, #173F34 0%, #0F2A23 52%, #1E3029 100%)',
        'earth-grad': 'linear-gradient(135deg, #B69B73 0%, #C7B08D 100%)',
        'sage-glow': 'radial-gradient(circle at 30% 20%, rgba(233,237,229,0.9), rgba(248,246,240,0) 70%)',
        grain:
          "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='140' height='140' viewBox='0 0 140 140'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='3'/%3E%3C/filter%3E%3Crect width='140' height='140' filter='url(%23n)' opacity='0.5'/%3E%3C/svg%3E\")",
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        riseIn: {
          '0%': { opacity: '0', transform: 'translate3d(0, 26px, 0)' },
          '100%': { opacity: '1', transform: 'none' },
        },
        slideDown: {
          '0%': { opacity: '0', transform: 'translateY(-8px) scale(0.98)' },
          '100%': { opacity: '1', transform: 'none' },
        },
        slideUp: {
          '0%': { opacity: '0', transform: 'translateY(12px)' },
          '100%': { opacity: '1', transform: 'none' },
        },
        softPulse: {
          '0%, 100%': { opacity: '0.45' },
          '50%': { opacity: '1' },
        },
        floaty: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-10px)' },
        },
      },
      animation: {
        fadeIn: 'fadeIn 0.35s ease-out both',
        riseIn: 'riseIn 0.9s cubic-bezier(0.16, 1, 0.3, 1) both',
        slideDown: 'slideDown 0.22s cubic-bezier(0.16, 1, 0.3, 1) both',
        slideUp: 'slideUp 0.3s cubic-bezier(0.16, 1, 0.3, 1) both',
        softPulse: 'softPulse 2.2s ease-in-out infinite',
        floaty: 'floaty 6s ease-in-out infinite',
      },
      transitionTimingFunction: {
        'out-expo': 'cubic-bezier(0.16, 1, 0.3, 1)',
      },
    },
  },
  plugins: [],
} satisfies Config;
