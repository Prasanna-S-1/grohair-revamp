import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

/**
 * HERO SECTION - ULTRA PREMIUM MINIMALIST (COMPACT BANNER)
 * Features:
 * - Constrained Cinematic Height: Matches original site's compact banner feel instead of full-screen.
 * - Image Focus Fix: Uses object-[center_25%] to ensure faces are never cut off on desktop.
 * - Cinematic Lighting: Vignette and gradient overlays for high-end contrast.
 * - Glassmorphic Button: Frosted glass effect with a glowing hover state.
 * - Editorial Progress Bars: Sleek lines that physically fill up over 6 seconds.
 */
const Hero = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isTransitioning, setIsTransitioning] = useState(false);

  // 1. MINIMALIST SLIDE DATA (Unchanged)
  const slides = [
    {
      id: 1,
      title: "Pure Grow. Pure Glow.",
      image: "/images/hero/hero-1.jpg", 
      cta: "Book An Appointment",
      link: "/contact-us"
    },
    {
      id: 2,
      title: "Clinical Precision. Aesthetic Perfection.",
      image: "/images/hero/hero-2.jpg",
      cta: "Book An Appointment",
      link: "/contact-us"
    }
  ];

  // 2. SLIDER LOGIC: Auto-advance every 6 seconds
  useEffect(() => {
    const timer = setInterval(() => {
      handleNext();
    }, 6000);
    return () => clearInterval(timer);
  }, [currentSlide]);

  const handleNext = () => {
    if (isTransitioning) return;
    setIsTransitioning(true);
    setTimeout(() => {
      setCurrentSlide((prev) => (prev === slides.length - 1 ? 0 : prev + 1));
      setIsTransitioning(false);
    }, 1000); // 1-second crossfade
  };

  return (
    // FIX: Removed 100vh calculation. Now uses fixed, compact heights for a true "banner" look.
    <section className="relative w-full overflow-hidden bg-brand-dark flex items-center justify-center mt-[80px] lg:mt-[100px] h-[450px] md:h-[500px] lg:h-[600px]">
      
      {/* --- BACKGROUND LAYER: KEN BURNS EFFECT & CINEMATIC LIGHTING --- */}
      {slides.map((slide, index) => (
        <div 
          key={slide.id}
          className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
            index === currentSlide ? 'opacity-100 z-10' : 'opacity-0 z-0'
          }`}
        >
          {/* THE ZOOMING IMAGE */}
          <div className="absolute inset-0 transition-transform duration-[10000ms] ease-linear scale-100 origin-center"
               style={{ transform: index === currentSlide ? 'scale(1.1)' : 'scale(1)' }}>
            <img 
              src={slide.image} 
              alt={slide.title}
              /* FIX: object-[center_25%] forces the browser to focus on the upper 25% of the image, keeping faces in frame on ultrawide desktop screens! */
              className="w-full h-full object-cover object-[center_25%] md:object-[center_20%]"
            />
          </div>
          
          {/* LUXURY OVERLAYS */}
          {/* 1. Bottom-up gradient for perfect text readability */}
          <div className="absolute inset-0 bg-gradient-to-t from-brand-dark/90 via-brand-dark/30 to-transparent" />
          {/* 2. Vignette (Dark edges) to draw the eye to the center */}
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-transparent via-black/10 to-black/60" />
        </div>
      ))}

      {/* --- CONTENT LAYER: CENTERED & MINIMALIST --- */}
      <div className="container mx-auto px-6 relative z-20 flex flex-col items-center text-center">
        
        {slides.map((slide, index) => (
          index === currentSlide && (
            <div key={slide.id} className="flex flex-col items-center max-w-5xl">
              
              {/* MAIN TITLE (Slightly scaled to fit the new compact banner height perfectly) */}
              <div className="overflow-hidden mb-8 md:mb-10 pb-4">
                <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-serif font-bold text-white tracking-tight drop-shadow-2xl animate-reveal-up">
                  {slide.title}
                </h1>
              </div>

              {/* GLASSMORPHIC LUXURY BUTTON */}
              <div className="overflow-hidden animate-reveal-up [animation-delay:200ms]">
                <Link 
                  to={slide.link} 
                  className="group relative inline-flex items-center gap-3 md:gap-4 px-8 py-3 md:px-10 md:py-4 rounded-full border border-white/30 bg-white/10 backdrop-blur-md text-white text-[10px] md:text-xs uppercase tracking-[0.2em] font-bold overflow-hidden transition-all duration-500 hover:bg-white hover:text-brand-dark hover:border-white hover:shadow-[0_0_40px_rgba(255,255,255,0.3)]"
                >
                  <span className="relative z-10">{slide.cta}</span>
                  <svg className="w-4 h-4 relative z-10 transform group-hover:translate-x-2 transition-transform duration-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3" />
                  </svg>
                </Link>
              </div>

            </div>
          )
        ))}
        
      </div>

      {/* --- EDITORIAL SLIDER PROGRESS LINES (Replaces standard dots) --- */}
      <div className="absolute bottom-8 md:bottom-12 left-1/2 -translate-x-1/2 z-30 flex items-center gap-3 md:gap-4">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => {
              if (!isTransitioning) {
                setIsTransitioning(true);
                setTimeout(() => {
                  setCurrentSlide(index);
                  setIsTransitioning(false);
                }, 500);
              }
            }}
            className="relative h-[2px] rounded-full overflow-hidden transition-all duration-500 group"
            style={{ width: index === currentSlide ? '48px' : '20px' }} // Slightly shorter for compact mobile look
            aria-label={`Go to slide ${index + 1}`}
          >
            {/* Background Track */}
            <div className="absolute inset-0 bg-white/30 group-hover:bg-white/50 transition-colors" />
            
            {/* Animated Filling Track (Fills exactly over 6 seconds) */}
            <div 
              className="absolute top-0 left-0 h-full bg-white"
              style={{
                width: index === currentSlide ? '100%' : '0%',
                transition: index === currentSlide ? 'width 6000ms linear' : 'none'
              }}
            />
          </button>
        ))}
      </div>

      {/* --- SUBTLE SCROLL INDICATOR (Desktop Only) --- */}
      <div className="absolute bottom-0 right-10 z-30 hidden md:flex flex-col items-center gap-4 pb-8 opacity-70 hover:opacity-100 transition-opacity">
        <span className="text-[9px] font-bold uppercase tracking-[0.4em] text-white" style={{ writingMode: 'vertical-rl' }}>
          Discover
        </span>
        <div className="w-[1px] h-10 bg-white/20 relative overflow-hidden">
           <div className="absolute top-0 left-0 w-full h-1/2 bg-white animate-bounce" />
        </div>
      </div>

    </section>
  );
};

export default Hero;