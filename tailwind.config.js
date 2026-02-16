/** @type {import('tailwindcss').Config} */
export default {
  // 1. CONTENT SCANNING: Tracks all files using these classes for the production build
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  
  theme: {
    // 2. CONTAINER DEFAULTS: The "Ditto" layout width for desktop and mobile
    container: {
      center: true,
      padding: {
        DEFAULT: '1rem',
        sm: '2rem',
        lg: '4rem',
        xl: '5rem',
        '2xl': '6rem',
      },
    },

    extend: {
      // 3. OFFICIAL CLINICAL PALETTE: Extracted from adgrovalliyur.com
      colors: {
  brand: {
    // Signature Red
    red: {
      light: '#E57373',
      DEFAULT: '#D32F2F', 
      dark: '#B71C1C',
    },
    // Luxury Dark
    dark: {
      900: '#1a1a1a', 
      DEFAULT: '#1a1a1a',
    },
    // Soft Clinical Grays
    gray: {
      light: '#fafafa',
      DEFAULT: '#f5f5f5',
      dark: '#ebebeb',
    },
    // Premium Gold for "Glow" effects
    gold: {
      light: '#dfc690',
      DEFAULT: '#c5a059',
      dark: '#a6823e',
    },
    bg: '#FFFFFF',
  },

  // FLAT MAPPING - Ensures utilities like 'to-brand-gold' work instantly
  'brand-red': '#D32F2F',
  'brand-dark': '#1a1a1a',
  'brand-gray': '#f5f5f5',
  'brand-bg': '#FFFFFF',
  'brand-gold': '#c5a059', // FIX: This resolves the PostCSS build error
},

      // 4. TYPOGRAPHY: Luxury Serifs and Clinical Sans-Serifs
      fontFamily: {
        serif: ['"Playfair Display"', 'serif'], // Heading font
        sans: ['"Inter"', 'sans-serif'],        // Readability font
        medical: ['"Montserrat"', 'sans-serif'] // Numeric/Stat font
      },

      // 5. PREMIUM ANIMATION KEYFRAMES: The "Super Premium" Feel
      keyframes: {
        // Entrance: Subtle rise and fade
        'reveal-up': {
          '0%': { opacity: '0', transform: 'translateY(40px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        // Hero Effect: Slow immersive zoom (Ken Burns)
        'slow-zoom': {
          '0%': { transform: 'scale(1)' },
          '100%': { transform: 'scale(1.12)' },
        },
        // Icon Dynamics: Floating clinical elements
        'float': {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        // Loader: Drawing the red accent lines
        'draw-line': {
          '0%': { width: '0%' },
          '100%': { width: '100%' },
        },
        // Shimmer: For the "Skeleton" loading effect on images
        'shimmer': {
          '100%': { left: '100%' },
        }
      },

      // 6. ANIMATION TIMINGS: Orchestrated durations for medical UI
      animation: {
        'reveal-up': 'reveal-up 1.2s cubic-bezier(0.22, 1, 0.36, 1) forwards',
        'slow-zoom': 'slow-zoom 20s linear infinite alternate',
        'float': 'float 4s ease-in-out infinite',
        'draw-line': 'draw-line 0.8s ease-out forwards',
        'shimmer': 'shimmer 2s infinite',
      },

      // 7. PREMIUM SHADOWS: Multi-layered for 3D depth
      boxShadow: {
        'premium': '0 10px 30px -10px rgba(0, 0, 0, 0.05)',
        'premium-hover': '0 20px 40px -15px rgba(0, 0, 0, 0.12)',
        'clinical': '0 4px 12px -1px rgba(211, 47, 47, 0.08)',
      },

      // 8. CUSTOM SPACING: For the exact "Ditto" alignment
      spacing: {
        '18': '4.5rem',
        '22': '5.5rem',
        '30': '7.5rem',
        '128': '32rem',
      },

      // 9. Z-INDEX: Ensuring Navbar and Dropdowns stay on top
      zIndex: {
        '70': '70',
        '80': '80',
        '90': '90',
        '100': '100',
      },

      // 10. BACKDROP BLUR: For the Glassmorphism Navbar
      backdropBlur: {
        xs: '2px',
      }
    },
  },

  // 11. PLUGINS: Core Tailwind utility extensions
  plugins: [],
}