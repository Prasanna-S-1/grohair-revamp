/**
 * UPDATED POSTCSS CONFIGURATION
 * Fixes the 'subpath ./nesting' export error by using the 
 * official postcss-import and tailwindcss/nesting compatibility layer.
 */

export default {
  plugins: {
    // 1. Handles @import statements in your index.css
    'postcss-import': {},
    
    // 2. The corrected nesting plugin path for Tailwind v3+
    'tailwindcss/nesting': 'postcss-nesting',
    
    // 3. The core Tailwind engine
    tailwindcss: {},
    
    // 4. Ensures clinical red accents look the same on Safari/Chrome
    autoprefixer: {},
  },
}