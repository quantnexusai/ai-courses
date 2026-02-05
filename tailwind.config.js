/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        // Canvas — cool, crisp white. Primary "air" background.
        canvas: {
          50: '#fafafa',
          100: '#f5f5f5',
          200: '#eeeeee',
          300: '#e0e0e0',
          400: '#bdbdbd',
          500: '#9e9e9e',
          600: '#757575',
          700: '#616161',
          800: '#424242',
          900: '#212121',
        },
        // Parchment — aged paper. "Deep Work" zones, marginalia sidebars.
        parchment: {
          50: '#faf8f3',
          100: '#f4efe4',
          200: '#ebe3d1',
          300: '#d8c9a7',
          400: '#c8b48c',
          500: '#b49d6f',
          600: '#9a8358',
          700: '#7d6a47',
          800: '#65553a',
          900: '#524630',
        },
        // Foundation — deep moss green. Growth, endurance, academic grounding.
        foundation: {
          50: '#f4f7ee',
          100: '#e6edda',
          200: '#cddbb5',
          300: '#a8c282',
          400: '#84a555',
          500: '#6b8c3a',
          600: '#5c6f2b',
          700: '#485823',
          800: '#3b471e',
          900: '#313b1b',
        },
        // Catalyst — burnt orange. Action, CTAs, "Eureka" moments.
        catalyst: {
          50: '#fef6ee',
          100: '#fdead4',
          200: '#fad1a8',
          300: '#f5b170',
          400: '#ef8937',
          500: '#de802b',
          600: '#c96518',
          700: '#a74d16',
          800: '#863d19',
          900: '#6c3318',
        },
        // Ink — neutral text and structure.
        ink: {
          50: '#f6f6f6',
          100: '#e7e7e7',
          200: '#d1d1d1',
          300: '#b0b0b0',
          400: '#888888',
          500: '#6d6d6d',
          600: '#5d5d5d',
          700: '#4f4f4f',
          800: '#3d3d3d',
          900: '#2a2a2a',
          950: '#1a1a1a',
        },
      },
      fontFamily: {
        display: ['DM Serif Display', 'Georgia', 'serif'],
        body: ['Inter', 'system-ui', 'sans-serif'],
      },
      fontSize: {
        'hero': ['4.5rem', { lineHeight: '1.05', letterSpacing: '-0.02em' }],
        'hero-lg': ['3.5rem', { lineHeight: '1.1', letterSpacing: '-0.02em' }],
        'hero-md': ['2.75rem', { lineHeight: '1.1', letterSpacing: '-0.01em' }],
        'hero-sm': ['2rem', { lineHeight: '1.2', letterSpacing: '-0.01em' }],
        'section': ['1.5rem', { lineHeight: '1.3' }],
      },
      animation: {
        'flow': 'flow 2s ease-in-out forwards',
        'fade-rise': 'fadeRise 0.7s cubic-bezier(0.22, 1, 0.36, 1) forwards',
        'fade-in': 'fadeIn 0.5s ease forwards',
        'lift': 'lift 0.3s ease forwards',
        'slide-in': 'slideIn 0.5s cubic-bezier(0.22, 1, 0.36, 1) forwards',
        'progress-flow': 'progressFlow 1.5s ease-in-out',
        'pulse-soft': 'pulseSoft 4s ease-in-out infinite',
      },
      keyframes: {
        flow: {
          '0%': { width: '0%' },
          '100%': { width: '100%' },
        },
        fadeRise: {
          '0%': { opacity: '0', transform: 'translateY(20px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        lift: {
          '0%': { transform: 'translateY(0)', boxShadow: '0 1px 3px rgba(0,0,0,0.08)' },
          '100%': { transform: 'translateY(-4px)', boxShadow: '0 12px 24px rgba(0,0,0,0.1)' },
        },
        slideIn: {
          '0%': { opacity: '0', transform: 'translateX(-12px)' },
          '100%': { opacity: '1', transform: 'translateX(0)' },
        },
        progressFlow: {
          '0%': { width: '0%' },
          '100%': { width: 'var(--progress)' },
        },
        pulseSoft: {
          '0%, 100%': { opacity: '0.6' },
          '50%': { opacity: '1' },
        },
      },
      transitionTimingFunction: {
        'lyceum': 'cubic-bezier(0.22, 1, 0.36, 1)',
      },
    },
  },
  plugins: [],
}
