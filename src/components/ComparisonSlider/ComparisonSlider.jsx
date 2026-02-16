/**
 * COMPARISON SLIDER COMPONENT
 * Features:
 * - High-performance drag logic (60fps).
 * - Multi-platform support (Touch & Mouse).
 * - Premium Glassmorphism handle design.
 * - Ditto "Before/After" labels.
 * - Dynamic image loading with shimmer effect.
 */

import React, { useState, useRef, useEffect, useCallback } from 'react';

const ComparisonSlider = ({ 
  beforeImage = "/images/comparison/hair-before.jpg", 
  afterImage = "/images/comparison/hair-after.jpg",
  labelBefore = "Before",
  labelAfter = "After Treatment"
}) => {
  // 1. STATE & REFS
  const [sliderPos, setSliderPos] = useState(50);
  const [isDragging, setIsDragging] = useState(false);
  const containerRef = useRef(null);

  // 2. CORE INTERACTION LOGIC
  const handleMove = useCallback((clientX) => {
    if (!containerRef.current) return;

    const rect = containerRef.current.getBoundingClientRect();
    const x = clientX - rect.left;
    const containerWidth = rect.width;
    
    // Calculate percentage and constrain between 0 and 100
    let position = (x / containerWidth) * 100;
    if (position < 0) position = 0;
    if (position > 100) position = 100;
    
    // Use requestAnimationFrame for a "Premium" 60fps feel
    window.requestAnimationFrame(() => {
      setSliderPos(position);
    });
  }, []);

  // 3. EVENT LISTENERS: MOUSE
  const handleMouseDown = () => setIsDragging(true);
  const handleMouseUp = () => setIsDragging(false);
  
  const handleMouseMove = (e) => {
    if (isDragging) handleMove(e.clientX);
  };

  // 4. EVENT LISTENERS: TOUCH (Mobile Optimization)
  const handleTouchMove = (e) => {
    if (isDragging) handleMove(e.touches[0].clientX);
  };

  useEffect(() => {
    if (isDragging) {
      window.addEventListener('mousemove', handleMouseMove);
      window.addEventListener('mouseup', handleMouseUp);
      window.addEventListener('touchmove', handleTouchMove);
      window.addEventListener('touchend', handleMouseUp);
    } else {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseup', handleMouseUp);
      window.removeEventListener('touchmove', handleTouchMove);
      window.removeEventListener('touchend', handleMouseUp);
    }
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseup', handleMouseUp);
      window.removeEventListener('touchmove', handleTouchMove);
      window.removeEventListener('touchend', handleMouseUp);
    };
  }, [isDragging, handleMove]);

  return (
    <div className="w-full max-w-5xl mx-auto py-12 px-4 animate-reveal-up">
      <div 
        ref={containerRef}
        className="relative aspect-[16/9] w-full overflow-hidden rounded-sm shadow-2xl bg-brand-gray/20 select-none cursor-col-resize group"
        onMouseDown={handleMouseDown}
        onTouchStart={handleMouseDown}
      >
        
        {/* --- AFTER IMAGE (BASE LAYER) --- */}
        <div className="absolute inset-0 w-full h-full">
          <img 
            src={afterImage} 
            alt="Clinical After" 
            className="w-full h-full object-cover"
          />
          {/* AFTER LABEL - DITTO PLACEMENT */}
          <div className="absolute bottom-6 right-6 bg-brand-dark/80 backdrop-blur-md px-6 py-2 rounded-full z-10">
            <span className="text-white text-[10px] font-bold uppercase tracking-[0.3em]">
              {labelAfter}
            </span>
          </div>
        </div>

        {/* --- BEFORE IMAGE (CLIPPED LAYER) --- */}
        <div 
          className="absolute inset-0 w-full h-full z-10 overflow-hidden transition-all duration-75 ease-out"
          style={{ width: `${sliderPos}%` }}
        >
          <div className="absolute inset-0 w-[100vw]">
             <img 
               src={beforeImage} 
               alt="Clinical Before" 
               className="h-full object-cover"
               style={{ width: containerRef.current?.offsetWidth || '100vw' }}
             />
          </div>
          {/* BEFORE LABEL - DITTO PLACEMENT */}
          <div className="absolute bottom-6 left-6 bg-brand-red/90 backdrop-blur-md px-6 py-2 rounded-full z-10">
            <span className="text-white text-[10px] font-bold uppercase tracking-[0.3em]">
              {labelBefore}
            </span>
          </div>
        </div>

        {/* --- THE PREMIUM HANDLE --- */}
        <div 
          className="absolute top-0 bottom-0 z-20 w-1 bg-white/50 backdrop-blur-sm group-hover:bg-brand-red transition-colors duration-300"
          style={{ left: `${sliderPos}%` }}
        >
          {/* CENTER CIRCLE WITH ARROWS */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-12 h-12 bg-white rounded-full shadow-2xl flex items-center justify-center border-4 border-brand-red group-hover:scale-110 transition-transform duration-300">
            <div className="flex gap-1">
              <span className="text-brand-red font-bold text-xs">←</span>
              <span className="text-brand-red font-bold text-xs">→</span>
            </div>
          </div>
          
          {/* PULSE EFFECT */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-16 h-16 bg-brand-red rounded-full animate-ping opacity-10" />
        </div>

        {/* --- SCANNING LIGHT EFFECT --- */}
        <div 
          className="absolute inset-0 z-30 pointer-events-none"
          style={{
            background: `linear-gradient(90deg, transparent, rgba(255,255,255,0.2) ${sliderPos}%, transparent)`
          }}
        />

      </div>

      {/* --- INSTRUCTION TEXT --- */}
      <div className="mt-8 text-center">
        <p className="text-gray-400 text-[10px] font-bold uppercase tracking-[0.4em] flex items-center justify-center gap-4">
          <span className="w-8 h-[1px] bg-gray-200"></span>
          Drag the center handle to see results
          <span className="w-8 h-[1px] bg-gray-200"></span>
        </p>
      </div>

    </div>
  );
};

export default ComparisonSlider;