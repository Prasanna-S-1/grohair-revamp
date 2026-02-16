import React from 'react';
import { Link } from 'react-router-dom';

/**
 * CTA SECTION (Call To Action) - ULTRA PREMIUM
 * Features:
 * - Mobile-Optimized: Fluid typography and adaptive padding to fit all screens perfectly.
 * - Relevant Imagery: Uses your local clinical hero image to stay strictly on-brand.
 * - Ambient animated glowing frame behind the main card.
 * - Cinematic dark-overlay aesthetics with slow-zoom parallax.
 * - Interactive "sweep" button micro-interaction.
 */
const CTA = () => {
  return (
    // Responsive outer padding so it doesn't create massive white gaps on mobile
    <section className="py-16 md:py-32 bg-white flex justify-center overflow-hidden z-20 relative px-4 sm:px-6">
      <div className="container mx-auto max-w-6xl">
        
        {/* --- FLOATING BANNER CARD WITH AMBIENT GLOW --- */}
        <div className="relative group animate-reveal-up">
          
          {/* Animated Ambient Glow (Behind the card - scaled down slightly for mobile) */}
          <div className="absolute -inset-1 sm:-inset-2 bg-gradient-to-r from-brand-red via-brand-dark to-[#c5a059] rounded-[2rem] sm:rounded-[3rem] blur-lg sm:blur-2xl opacity-40 group-hover:opacity-70 transition duration-1000 group-hover:duration-500" />

          {/* Main Card Container - Adaptive rounded corners for mobile vs desktop */}
          <div className="relative rounded-[1.5rem] sm:rounded-[2.5rem] shadow-2xl overflow-hidden bg-brand-dark border border-white/10">
            
            {/* BACKGROUND IMAGE & CINEMATIC OVERLAYS */}
            <div className="absolute inset-0">
              {/* RELEVANT IMAGE FIX: Using your local hero-1.jpg so it perfectly matches the clinic's vibe */}
              <img 
                src="/images/hero/hero-1.jpg" 
                alt="Premium Clinical Care" 
                className="w-full h-full object-cover opacity-30 mix-blend-luminosity group-hover:scale-110 transition-transform duration-[2000ms] ease-[cubic-bezier(0.25,0.46,0.45,0.94)]"
              />
              {/* Dark gradient fade ensures perfect text contrast on both mobile and desktop */}
              <div className="absolute inset-0 bg-gradient-to-t from-brand-dark via-brand-dark/80 to-brand-dark/30" />
              {/* Subtle texture mesh */}
              <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-[0.05] mix-blend-overlay" />
            </div>

            {/* CONTENT LAYER - Mobile optimized padding and text sizes */}
            <div className="relative z-10 py-16 px-6 sm:py-24 sm:px-12 md:py-32 flex flex-col items-center justify-center text-center">
              
              <span className="text-brand-red font-bold uppercase tracking-[0.3em] sm:tracking-[0.4em] text-[9px] sm:text-[10px] mb-4 block drop-shadow-md">
                Take The Next Step
              </span>
              
              {/* Fluid typography scales from 3xl on phones up to 7xl on large desktops */}
              <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-7xl font-serif font-bold text-white mb-8 sm:mb-10 tracking-tight drop-shadow-lg leading-[1.1]">
                Ready To <span className="italic font-light text-brand-red">Glow</span> & Grow?
              </h2>
              
              {/* LUXURY INTERACTIVE BUTTON - Responsive sizing */}
              <Link 
                to="/contact-us"
                className="group/btn relative inline-flex items-center gap-3 sm:gap-4 px-8 py-4 sm:px-10 sm:py-5 rounded-full bg-brand-red text-white text-[10px] sm:text-xs uppercase tracking-[0.2em] font-bold overflow-hidden transition-all duration-500 hover:shadow-[0_20px_40px_-10px_rgba(211,47,47,0.4)]"
              >
                {/* Background Sweep Element */}
                <div className="absolute inset-0 bg-white transform scale-x-0 origin-left transition-transform duration-500 ease-out group-hover/btn:scale-x-100" />
                
                {/* Text */}
                <span className="relative z-10 transition-colors duration-300 group-hover/btn:text-brand-dark">
                  Book An Appointment
                </span>
                
                {/* Arrow */}
                <svg 
                  className="w-4 h-4 sm:w-5 sm:h-5 relative z-10 transform group-hover/btn:translate-x-2 transition-all duration-300 group-hover/btn:text-brand-red" 
                  fill="none" 
                  viewBox="0 0 24 24" 
                  stroke="currentColor"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </Link>

            </div>
            
          </div>
        </div>

      </div>
    </section>
  );
};

export default CTA;