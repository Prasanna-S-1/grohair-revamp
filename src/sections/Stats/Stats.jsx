import React, { useState, useEffect, useRef } from 'react';

/**
 * CUSTOM HOOK & COMPONENT: Animated Counter
 * Smoothly counts up from 0 to the target number when the element scrolls into view.
 */
const AnimatedCounter = ({ target, duration = 2000 }) => {
  const [count, setCount] = useState(0);
  const [isVisible, setIsVisible] = useState(false);
  const counterRef = useRef(null);

  // 1. Intersection Observer to detect when the stat comes into view
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect(); // Only animate once
        }
      },
      { threshold: 0.5 } // Trigger when 50% visible
    );

    if (counterRef.current) {
      observer.observe(counterRef.current);
    }

    return () => observer.disconnect();
  }, []);

  // 2. The counting logic (runs at 60fps)
  useEffect(() => {
    if (!isVisible) return;

    let start = 0;
    // Calculate how much to add per frame (assuming 60 frames per second)
    const increment = target / (duration / 16); 

    const timer = setInterval(() => {
      start += increment;
      if (start >= target) {
        setCount(target);
        clearInterval(timer);
      } else {
        setCount(Math.ceil(start));
      }
    }, 16);

    return () => clearInterval(timer);
  }, [isVisible, target, duration]);

  // .toLocaleString() adds the commas automatically (e.g., 6000 -> 6,000)
  return <span ref={counterRef}>{count.toLocaleString()}</span>;
};

/**
 * STATS SECTION - ULTRA PREMIUM
 * Features:
 * - Animated counting numbers with metallic gradient typography.
 * - Deep, diffused luxury shadows that expand on hover.
 * - Cinematic "draw line" bottom borders.
 * - Editorial serif/italic header.
 */
const Stats = () => {
  // DATA: Extracted directly from your original code
  const statsData = [
    {
      id: 1,
      target: 6000,
      label: "Successful Treatments",
      suffix: "+",
      hasSuffix: true
    },
    {
      id: 2,
      target: 3000,
      label: "Happy Clients",
      suffix: "+",
      hasSuffix: true
    },
    {
      id: 3,
      target: 2500,
      label: "Hair Restoration",
      suffix: "",
      hasSuffix: false
    },
    {
      id: 4,
      target: 1000,
      label: "Skin Sessions Performed",
      suffix: "",
      hasSuffix: false
    }
  ];

  return (
    // A very soft off-white background makes the pure white cards pop
    <section className="relative py-24 bg-gray-50/50 overflow-hidden z-10">
      
      {/* Subtle background noise/texture for a richer feel */}
      <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-[0.02] pointer-events-none" />

      <div className="container mx-auto px-6 max-w-7xl relative z-20">
        
        {/* --- SECTION HEADER --- */}
        <div className="text-center mb-20 animate-reveal-up">
          <span className="text-brand-red font-bold uppercase tracking-[0.4em] text-[10px] mb-4 block">
            Clinical Milestone
          </span>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-serif font-bold text-brand-dark tracking-tight">
            Trusted By <span className="italic text-brand-red font-light">Thousands.</span>
          </h2>
        </div>

        {/* --- STATS GRID --- */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {statsData.map((stat, index) => (
            <div 
              key={stat.id}
              className="group relative bg-white px-6 py-16 flex flex-col items-center justify-center text-center rounded-2xl overflow-hidden animate-reveal-up transition-all duration-700 ease-[cubic-bezier(0.25,0.46,0.45,0.94)] hover:-translate-y-3 shadow-[0_20px_50px_-10px_rgba(0,0,0,0.05)] hover:shadow-[0_30px_60px_-15px_rgba(0,0,0,0.15)] border border-gray-50"
              style={{ animationDelay: `${index * 150}ms` }}
            >
              
              {/* THE NUMBER (Metallic Gradient) */}
              <div className="flex items-start justify-center mb-6 transform transition-transform duration-500 group-hover:scale-110">
                <h3 className="text-5xl lg:text-6xl font-serif font-bold text-transparent bg-clip-text bg-gradient-to-br from-brand-dark to-gray-600 tracking-tight">
                  <AnimatedCounter target={stat.target} />
                </h3>
                
                {/* THE BLUE '+' SUFFIX (Gradient) */}
                {stat.hasSuffix && (
                  <span className="text-transparent bg-clip-text bg-gradient-to-br from-blue-500 to-blue-700 text-3xl font-bold ml-1 -mt-1">
                    {stat.suffix}
                  </span>
                )}
              </div>

              {/* THE LABEL */}
              <p className="text-gray-500 text-sm md:text-[15px] font-medium tracking-wide">
                {stat.label}
              </p>

              {/* THE "DRAW LINE" BOTTOM BORDER */}
              <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-1/2 h-1.5 bg-gradient-to-r from-brand-red to-[#c5a059] scale-x-0 group-hover:scale-x-100 transition-transform duration-700 ease-out rounded-t-full" />
              
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Stats;