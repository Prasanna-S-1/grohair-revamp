import React from 'react';
import { Link } from 'react-router-dom';

/**
 * SOLUTIONS SECTION - ULTRA PREMIUM
 * Features:
 * - Tighter top padding (`pt-12`) to reduce dead space from the previous section.
 * - High-end editorial portrait cards (aspect-[4/5]).
 * - Cinematic inner-frame reveal on hover.
 * - Fluid bezier-curve image zooming.
 * - Staggered typography reveal for a true luxury feel.
 */
const Solutions = () => {
  // 1. DATA ARRAY
  const solutionCategories = [
    {
      id: "hair",
      title: "Hair Treatments",
      path: "/hair-treatments-valliyur",
      image: "/images/Solutions/sol-1.jpg", 
    },
    {
      id: "skin",
      title: "Skin Treatments",
      path: "/skin-treatements",
      image: "/images/Solutions/sol-2.jpg", // Fixed missing forward slash
    }
  ];

  return (
    // Reduced top padding (pt-12 md:pt-16) to pull it closer to the section above
    <section className="relative pt-12 pb-24 md:pt-16 md:pb-32 bg-white overflow-hidden z-20">
      
      {/* Subtle Luxury Background Pattern */}
      <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-[0.02] pointer-events-none" />

      <div className="container mx-auto px-6 relative z-10">
        
        {/* --- SECTION HEADER --- */}
        <div className="text-center mb-16 animate-reveal-up">
          <span className="text-brand-red font-bold uppercase tracking-[0.4em] text-[10px] mb-4 block">
            Clinical Excellence
          </span>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-serif font-bold text-brand-dark mb-4 tracking-tight">
            Explore <span className="italic text-brand-red font-light">Solutions.</span>
          </h2>
          <p className="text-gray-500 text-sm md:text-base max-w-xl mx-auto leading-relaxed">
            Healthy hair. Glowing skin. Discover our USFDA-approved protocols designed to deliver <span className="font-medium text-brand-dark">real, transformative results.</span>
          </p>
        </div>

        {/* --- SOLUTIONS GRID --- */}
        <div className="grid md:grid-cols-2 gap-8 lg:gap-12 max-w-5xl mx-auto">
          {solutionCategories.map((item, index) => (
            <Link 
              key={item.id} 
              to={item.path}
              className={`group relative block overflow-hidden rounded-2xl shadow-lg hover:shadow-[0_30px_60px_-15px_rgba(0,0,0,0.3)] transition-all duration-700 hover:-translate-y-2 aspect-[4/5] md:aspect-[3/4] bg-brand-dark ${
                index === 0 ? 'animate-reveal-up' : 'animate-reveal-up [animation-delay:200ms]'
              }`}
            >
              
              {/* THE TREATMENT IMAGE (Slow Cinematic Zoom) */}
              <img 
                src={item.image} 
                alt={item.title}
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-[1500ms] ease-[cubic-bezier(0.25,0.46,0.45,0.94)] group-hover:scale-110" 
              />

              {/* CINEMATIC GRADIENT OVERLAY */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent opacity-80 group-hover:opacity-90 transition-opacity duration-700" />

              {/* INNER LUXURY FRAME (Reveals on hover) */}
              <div className="absolute inset-5 border border-white/0 rounded-xl group-hover:border-white/30 scale-95 group-hover:scale-100 transition-all duration-700 ease-out pointer-events-none z-20" />

              {/* CONTENT CONTAINER */}
              <div className="absolute inset-0 p-10 md:p-12 flex flex-col justify-end z-30">
                
                {/* TITLE */}
                <h3 className="text-3xl md:text-4xl font-serif font-bold text-white mb-4 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500 ease-out drop-shadow-lg">
                  {item.title}
                </h3>
                
                {/* EXPLORE LINK (Slides up from invisible masking box) */}
                <div className="overflow-hidden">
                  <div className="flex items-center gap-3 text-brand-red font-bold uppercase tracking-[0.2em] text-[10px] md:text-xs transform translate-y-full group-hover:translate-y-0 transition-transform duration-500 delay-100 ease-out">
                    Discover Treatments
                    <svg className="w-4 h-4 transform group-hover:translate-x-2 transition-transform duration-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 8l4 4m0 0l-4 4m4-4H3" />
                    </svg>
                  </div>
                </div>

              </div>

            </Link>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Solutions;