import React, { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';

/**
 * ABOUT INTRO SECTION - ULTRA PREMIUM
 * Features:
 * - Perfectly Aligned Image Grid: Left image height perfectly matches the right stack.
 * - Staggered scroll-reveal typography for cinematic reading experience.
 * - "Draw Line" animated borders for section headers.
 * - Interactive glassmorphic-styled CTA button.
 */
const AboutIntro = () => {
  const sectionRef = useRef(null);

  // 1. PREMIUM ENTRANCE ANIMATION LOGIC
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('opacity-100', 'translate-y-0');
            entry.target.classList.remove('opacity-0', 'translate-y-10');
          }
        });
      },
      { threshold: 0.1 }
    );

    const children = sectionRef.current.querySelectorAll('.animate-on-scroll');
    children.forEach((child) => observer.observe(child));

    return () => observer.disconnect();
  }, []);

  return (
    <section 
      ref={sectionRef}
      className="relative py-24 md:py-32 overflow-hidden bg-white"
    >
      {/* Subtle Background Pattern */}
      <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-[0.02] pointer-events-none" />

      <div className="container mx-auto px-6 max-w-7xl relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-start">
          
          {/* --- LEFT COLUMN: TYPOGRAPHY & CONTENT --- */}
          {/* Added self-center to align text block vertically in the middle of the images */}
          <div className="pr-0 lg:pr-10 lg:self-center">
            
            {/* Header Block */}
            <div className="animate-on-scroll opacity-0 translate-y-10 transition-all duration-1000 ease-[cubic-bezier(0.25,0.46,0.45,0.94)] mb-12">
              <div className="flex items-center gap-4 mb-6">
                <span className="h-[2px] w-12 bg-brand-red" />
                <span className="text-brand-red font-bold uppercase tracking-[0.4em] text-[10px]">
                  About Us
                </span>
              </div>
              <h2 className="text-4xl md:text-5xl lg:text-6xl font-serif font-bold text-brand-dark mb-6 leading-[1.1] tracking-tight">
                At Advanced Hair <br className="hidden lg:block"/>& Skin – Valliyur.
              </h2>
              <p className="text-gray-500 leading-relaxed text-base md:text-lg max-w-lg">
                We offer safe, modern hair and skin treatments designed to restore your confidence with <span className="italic text-brand-dark font-medium">natural results.</span>
              </p>
            </div>

            <div className="space-y-10 border-l border-gray-100 pl-6 md:pl-10 relative">
              {/* Animated Vertical Line */}
              <div className="absolute top-0 left-0 w-[1px] h-full bg-gradient-to-b from-brand-red via-brand-red/20 to-transparent origin-top scale-y-0 animate-[scaleY_1.5s_ease-out_forwards]" />

              {/* Hair Solutions Block */}
              <div className="animate-on-scroll opacity-0 translate-y-10 transition-all duration-1000 delay-200 ease-out group">
                <h3 className="text-xl font-serif font-bold text-brand-dark mb-3 group-hover:text-brand-red transition-colors duration-300">
                  Advanced Hair Solutions
                </h3>
                <p className="text-gray-500 leading-relaxed text-sm md:text-[15px] max-w-md">
                  We offer modern treatments for hair loss, thinning, and scalp concerns. From safe therapies to advanced transplants, our focus is on restoring natural, healthy growth.
                </p>
              </div>

              {/* Skin Solutions Block */}
              <div className="animate-on-scroll opacity-0 translate-y-10 transition-all duration-1000 delay-300 ease-out group">
                <h3 className="text-xl font-serif font-bold text-brand-dark mb-3 group-hover:text-brand-red transition-colors duration-300">
                  Advanced Skin Solutions
                </h3>
                <p className="text-gray-500 leading-relaxed text-sm md:text-[15px] max-w-md">
                  Our skin care services cover everything from acne and scars to brightening and anti-ageing. Each treatment is tailored to bring out clear, glowing, and youthful skin.
                </p>
              </div>
            </div>

            {/* CTA Button */}
            <div className="animate-on-scroll opacity-0 translate-y-10 transition-all duration-1000 delay-500 ease-out mt-12">
              <Link 
                to="/about-us" 
                className="group relative inline-flex items-center gap-4 px-10 py-4 rounded-full bg-brand-red text-white text-xs uppercase tracking-[0.2em] font-bold overflow-hidden transition-all duration-500 hover:shadow-[0_20px_40px_-10px_rgba(211,47,47,0.4)]"
              >
                <div className="absolute inset-0 bg-brand-dark transform scale-x-0 origin-left transition-transform duration-500 ease-out group-hover:scale-x-100" />
                <span className="relative z-10 transition-colors duration-300">Learn More</span>
                <svg className="w-4 h-4 relative z-10 transform group-hover:translate-x-2 transition-transform duration-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </Link>
            </div>

          </div>

          {/* --- RIGHT COLUMN: PERFECTLY ALIGNED IMAGE GRID --- */}
          <div className="grid grid-cols-2 gap-4 md:gap-6 animate-on-scroll opacity-0 translate-y-10 transition-all duration-1000 delay-300 ease-out items-stretch">
            
            {/* Left Tall Image (Doctor Consultation) */}
            <div className="relative rounded-[1.5rem] md:rounded-[2rem] overflow-hidden h-full shadow-lg hover:shadow-2xl hover:-translate-y-2 transition-all duration-700 ease-out group">
              <div className="absolute inset-0 bg-brand-dark/10 group-hover:bg-transparent transition-colors duration-700 z-10" />
              <img 
                src="/images/AboutIntro/abt-1.jpg" 
                alt="Clinic Consultation" 
                className="w-full h-full object-cover scale-100 group-hover:scale-110 transition-transform duration-[1500ms] ease-[cubic-bezier(0.25,0.46,0.45,0.94)]" 
              />
            </div>

            {/* Right Stacked Images (Skin & Hair closeups) */}
            {/* FIX APPLIED: Removed 'pt-12 md:pt-16'. This makes the top and bottom perfectly flush with the left image. */}
            <div className="flex flex-col gap-4 md:gap-6">
              
              {/* Top Right Image (Skin) */}
              <div className="relative rounded-[1.5rem] md:rounded-[2rem] overflow-hidden aspect-square shadow-lg hover:shadow-2xl hover:-translate-y-2 transition-all duration-700 ease-out group">
                <div className="absolute inset-0 bg-brand-dark/10 group-hover:bg-transparent transition-colors duration-700 z-10" />
                <img 
                  src="/images/AboutIntro/abt-2.jpg" 
                  alt="Skin Treatment" 
                  className="w-full h-full object-cover scale-100 group-hover:scale-110 transition-transform duration-[1500ms] ease-[cubic-bezier(0.25,0.46,0.45,0.94)]" 
                />
              </div>
              
              {/* Bottom Right Image (Hair) */}
              <div className="relative rounded-[1.5rem] md:rounded-[2rem] overflow-hidden aspect-square shadow-lg hover:shadow-2xl hover:-translate-y-2 transition-all duration-700 ease-out group">
                <div className="absolute inset-0 bg-brand-dark/10 group-hover:bg-transparent transition-colors duration-700 z-10" />
                <img 
                  src="/images/AboutIntro/abt-3.jpg" 
                  alt="Hair Treatment" 
                  className="w-full h-full object-cover scale-100 group-hover:scale-110 transition-transform duration-[1500ms] ease-[cubic-bezier(0.25,0.46,0.45,0.94)]" 
                />
              </div>

            </div>

          </div>

        </div>
      </div>

      {/* Inline style for the vertical line drawing animation */}
      <style dangerouslySetInnerHTML={{__html: `
        @keyframes scaleY {
          0% { transform: scaleY(0); }
          100% { transform: scaleY(1); }
        }
      `}} />
    </section>
  );
};

export default AboutIntro;