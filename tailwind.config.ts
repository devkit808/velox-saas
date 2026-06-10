import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        cream:   '#faf8f4',
        parchment: '#ede9e1',
        ink:     '#0c0c0c',
        muted:   '#78716c',
        violet:  '#7c3aed',
        'violet-light': '#a78bfa',
        lime:    '#a3e635',
        'lime-dark': '#65a30d',
      },
      fontFamily: {
        sans:  ['var(--font-inter)', 'system-ui', 'sans-serif'],
        serif: ['var(--font-serif)', 'Georgia', 'serif'],
      },
      boxShadow: {
        glass:      '0 8px 32px rgba(0,0,0,0.07), inset 0 1px 0 rgba(255,255,255,0.9)',
        'glass-dark': '0 8px 40px rgba(0,0,0,0.5), inset 0 1px 0 rgba(255,255,255,0.05)',
        violet:     '0 0 40px rgba(124,58,237,0.3)',
        'violet-sm': '0 0 20px rgba(124,58,237,0.2)',
        bento:      '0 2px 12px rgba(0,0,0,0.05)',
        'bento-hover': '0 20px 48px rgba(0,0,0,0.10)',
      },
      animation: {
        'blob':           'blob 12s ease-in-out infinite',
        'blob-delay':     'blob 12s ease-in-out 4s infinite',
        'blob-delay-2':   'blob 12s ease-in-out 8s infinite',
        'cursor-blink':   'cursor-blink 1s ease-in-out infinite',
        'marquee':        'marquee 28s linear infinite',
        'fade-up':        'fade-up 0.6s ease-out forwards',
        'scale-in':       'scale-in 0.5s ease-out forwards',
        'float':          'float 6s ease-in-out infinite',
        'shimmer':        'shimmer 2.5s linear infinite',
        'spin-slow':      'spin 8s linear infinite',
      },
      keyframes: {
        blob: {
          '0%, 100%': { transform: 'translate(0, 0) scale(1)' },
          '25%': { transform: 'translate(24px, -18px) scale(1.06)' },
          '50%': { transform: 'translate(-18px, 24px) scale(0.94)' },
          '75%': { transform: 'translate(12px, -12px) scale(1.02)' },
        },
        'cursor-blink': {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0' },
        },
        marquee: {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' },
        },
        'fade-up': {
          '0%': { opacity: '0', transform: 'translateY(20px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        'scale-in': {
          '0%': { opacity: '0', transform: 'scale(0.95)' },
          '100%': { opacity: '1', transform: 'scale(1)' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
      },
    },
  },
  plugins: [],
}

export default config
