import React, { useState } from 'react';

/**
 * COMPARISON & PROCESS SECTION - ULTRA PREMIUM
 * Features:
 * - Interactive Before/After Image Slider with Glassmorphic pulsating handle.
 * - "Clinical Timeline" visual effect for the process steps.
 * - Cinematic floating labels (Before/After) inside the image canvas.
 * - Luxury typography with staggered reveal animations.
 */
const Comparison = () => {
  // State for the image slider position (starts at 50%)
  const [sliderPosition, setSliderPosition] = useState(50);

  // DITTO DATA: Extracted directly from your original code
  const processSteps = [
    {
      id: 1,
      title: "Assess & Prepare",
      description: "Examine your skin to identify concerns, cleanse, and prepare it for treatment."
    },
    {
      id: 2,
      title: "Treat & Revitalize",
      description: "Hydrate, restore, and enhance your natural glow with GloSkin."
    },
    {
      id: 3,
      title: "Reveal, Maintain & Protect",
      description: "Visible results with smooth, bright, healthy skin that lasts."
    }
  ];

  return (
    // Premium soft background matching your aesthetic
    <section className="relative py-24 md:py-32 bg-[#F9F4F3] overflow-hidden z-10">
      
      {/* Subtle background noise/texture for a richer feel */}
      <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-[0.03] pointer-events-none" />

      <div className="container mx-auto px-6 max-w-7xl relative z-20">
        
        {/* --- SECTION HEADER --- */}
        <div className="text-center mb-20 animate-reveal-up">
          <span className="text-brand-red font-bold uppercase tracking-[0.4em] text-[10px] mb-4 block">
            Clinical Evidence
          </span>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-serif font-bold text-brand-dark tracking-tight mb-6">
            Experience <span className="italic text-brand-red font-light">The Difference.</span>
          </h2>
          <p className="text-gray-500 text-sm md:text-base max-w-xl mx-auto leading-relaxed">
            Witness the transformative power of our treatments. Drag the slider to see real, unfiltered clinical results.
          </p>
        </div>

        {/* --- MAIN CONTENT GRID --- */}
        <div className="grid lg:grid-cols-12 gap-16 lg:gap-24 items-center">
          
          {/* LEFT COLUMN: THE CLINICAL TIMELINE (Takes up 5 columns) */}
          <div className="lg:col-span-5 relative">
            
            {/* The Connecting Timeline Line */}
            <div className="absolute left-[31px] top-10 bottom-10 w-[2px] bg-gradient-to-b from-brand-red/30 via-brand-red/10 to-transparent hidden md:block" />

            <div className="flex flex-col gap-12 relative z-10">
              {processSteps.map((step, index) => (
                <div 
                  key={step.id} 
                  className="flex items-start gap-6 lg:gap-8 group cursor-pointer animate-reveal-up"
                  style={{ animationDelay: `${index * 150}ms` }}
                >
                  {/* Circular Icon Container (The Node) */}
                  <div className="relative w-16 h-16 rounded-full bg-white shadow-lg flex items-center justify-center flex-shrink-0 transition-all duration-700 ease-[cubic-bezier(0.25,0.46,0.45,0.94)] group-hover:bg-brand-red group-hover:scale-110 group-hover:shadow-brand-red/40 border border-gray-100 group-hover:border-brand-red z-10">
                    <svg 
                      className="w-6 h-6 text-brand-red transition-all duration-700 group-hover:text-white group-hover:translate-x-1" 
                      fill="none" 
                      stroke="currentColor" 
                      viewBox="0 0 24 24"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3" />
                    </svg>
                  </div>
                  
                  {/* Text Content */}
                  <div className="pt-2">
                    <h3 className="text-xl md:text-2xl font-serif font-bold text-brand-dark mb-3 transition-colors duration-300 group-hover:text-brand-red">
                      {step.title}
                    </h3>
                    <p className="text-gray-500 text-sm md:text-[15px] leading-relaxed max-w-md transition-colors duration-300 group-hover:text-gray-700">
                      {step.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* RIGHT COLUMN: INTERACTIVE BEFORE/AFTER SLIDER (Takes up 7 columns) */}
          <div className="lg:col-span-7 relative w-full aspect-[4/3] md:aspect-[16/11] bg-gray-200 rounded-[2rem] shadow-[0_30px_60px_-15px_rgba(0,0,0,0.15)] overflow-hidden animate-reveal-up [animation-delay:300ms] group border-[6px] border-white">
            
            {/* Cinematic Labels */}
            <div className="absolute top-6 left-6 px-4 py-2 bg-black/40 backdrop-blur-md border border-white/20 rounded-full text-[9px] md:text-[10px] uppercase tracking-[0.2em] text-white z-10 font-bold shadow-lg">
              Before
            </div>
            <div className="absolute top-6 right-6 px-4 py-2 bg-brand-red/80 backdrop-blur-md border border-white/20 rounded-full text-[9px] md:text-[10px] uppercase tracking-[0.2em] text-white z-10 font-bold shadow-lg">
              After
            </div>

            {/* 1. AFTER IMAGE (Background) */}
            <img 
              src="/images/SkinComp/skin-after.jpg" 
              alt="After Treatment" 
              className="absolute inset-0 w-full h-full object-cover pointer-events-none"
            />

            {/* 2. BEFORE IMAGE (Foreground, Clipped by State) */}
            <img 
              src="/images/SkinComp/skin-before.jpg" 
              alt="Before Treatment" 
              className="absolute inset-0 w-full h-full object-cover pointer-events-none"
              style={{ clipPath: `polygon(0 0, ${sliderPosition}% 0, ${sliderPosition}% 100%, 0 100%)` }}
            />

            {/* 3. LUXURY SLIDER HANDLE */}
            <div 
              className="absolute top-0 bottom-0 w-[2px] bg-white shadow-[0_0_10px_rgba(0,0,0,0.5)] pointer-events-none"
              style={{ left: `${sliderPosition}%` }}
            >
              {/* Glassmorphic Pulsating Button */}
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-10 h-14 md:w-12 md:h-16 bg-white/80 backdrop-blur-sm border border-white rounded-full shadow-[0_10px_20px_rgba(211,47,47,0.3)] flex items-center justify-center pointer-events-none transition-transform duration-300 group-hover:scale-110">
                
                {/* Subtle outer pulse effect */}
                <div className="absolute inset-0 rounded-full border-2 border-brand-red/30 animate-ping opacity-75" />

                {/* Left/Right Red Arrows */}
                <div className="flex items-center gap-0.5 text-brand-red relative z-10">
                  <svg className="w-4 h-4 md:w-5 md:h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7" /></svg>
                  <svg className="w-4 h-4 md:w-5 md:h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7" /></svg>
                </div>
              </div>
            </div>

            {/* 4. THE INVISIBLE RANGE INPUT */}
            <input 
              type="range" 
              min="0" 
              max="100" 
              value={sliderPosition} 
              onChange={(e) => setSliderPosition(e.target.value)}
              className="absolute inset-0 w-full h-full opacity-0 cursor-ew-resize z-20"
              aria-label="Image comparison slider"
            />
            
          </div>

        </div>
      </div>
    </section>
  );
};

export default Comparison;