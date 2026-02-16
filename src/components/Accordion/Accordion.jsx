/**
 * PREMIUM ACCORDION COMPONENT
 * Features:
 * - Dynamic height sensing for smooth "Slide" effects.
 * - Framer Motion integration for high-end spring physics.
 * - Verbatim "Ditto" plus/minus icon transformation.
 * - Clinical typography with high-contrast active states.
 * - Accessibility-first architecture (WAI-ARIA).
 */

import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const Accordion = ({ 
  question, 
  answer, 
  isOpen, 
  onClick, 
  index 
}) => {
  
  // 1. ANIMATION VARIANTS: High-end clinical easing
  const contentVariants = {
    collapsed: { 
      height: 0, 
      opacity: 0,
      transition: { 
        height: { duration: 0.4, ease: [0.04, 0.62, 0.23, 0.98] },
        opacity: { duration: 0.25, delay: 0 } 
      }
    },
    expanded: { 
      height: "auto", 
      opacity: 1,
      transition: { 
        height: { duration: 0.5, ease: [0.04, 0.62, 0.23, 0.98] },
        opacity: { duration: 0.4, delay: 0.1 } 
      }
    }
  };

  const iconVariants = {
    collapsed: { rotate: 0 },
    expanded: { rotate: 180 }
  };

  const verticalLineVariants = {
    collapsed: { scaleY: 1, opacity: 1 },
    expanded: { scaleY: 0, opacity: 0 }
  };

  return (
    <div 
      className={`group w-full mb-4 transition-all duration-700 ${
        isOpen ? 'bg-brand-gray/40 rounded-sm' : 'bg-transparent'
      }`}
    >
      {/* --- ACCORDION TRIGGER (HEADER) --- */}
      <button
        type="button"
        onClick={onClick}
        aria-expanded={isOpen}
        aria-controls={`accordion-content-${index}`}
        className="w-full flex items-center justify-between p-6 md:p-8 text-left transition-all duration-300 outline-none"
      >
        {/* QUESTION TEXT: DITTO TYPOGRAPHY */}
        <span className={`text-lg md:text-xl font-bold tracking-tight transition-colors duration-500 pr-10 ${
          isOpen ? 'text-brand-red' : 'text-brand-dark group-hover:text-brand-red'
        }`}>
          {question}
        </span>

        {/* --- PREMIUM PLUS/MINUS ICON --- */}
        <motion.div 
          animate={isOpen ? "expanded" : "collapsed"}
          variants={iconVariants}
          className="relative w-6 h-6 flex-shrink-0 flex items-center justify-center"
        >
          {/* Horizontal Line (Always visible) */}
          <div className="absolute w-full h-[2px] bg-brand-red rounded-full" />
          
          {/* Vertical Line (Transforms to hide/show) */}
          <motion.div 
            variants={verticalLineVariants}
            className="absolute w-[2px] h-full bg-brand-red rounded-full origin-center"
          />

          {/* BACKGROUND PULSE: Subtle clinical glow on hover */}
          <div className="absolute inset-0 bg-brand-red/5 rounded-full scale-0 group-hover:scale-150 transition-transform duration-500 -z-10" />
        </motion.div>
      </button>

      {/* --- ACCORDION CONTENT (ANSWER) --- */}
      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            id={`accordion-content-${index}`}
            initial="collapsed"
            animate="expanded"
            exit="collapsed"
            variants={contentVariants}
            className="overflow-hidden"
          >
            <div className="px-6 md:px-8 pb-8">
              {/* THE ANSWER TEXT: DITTO SPACING */}
              <div className="relative pl-6 border-l-2 border-brand-red/20">
                <p className="text-gray-500 text-sm md:text-base leading-relaxed animate-reveal-up">
                  {answer}
                </p>
                
                {/* DECORATIVE "DITTO" DOT */}
                <div className="absolute top-2 -left-[5px] w-2 h-2 rounded-full bg-brand-red shadow-[0_0_10px_rgba(211,47,47,0.4)]" />
              </div>

              {/* CLINICAL ACTION HINT */}
              <div className="mt-8 flex items-center gap-4 opacity-0 animate-reveal-up [animation-delay:300ms]">
                <div className="h-[1px] flex-grow bg-gray-100" />
                <button className="text-[10px] font-bold text-brand-red uppercase tracking-[0.2em] hover:text-brand-dark transition-colors">
                  Contact Specialist
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* --- ACCESSIBILITY HELPER --- */}
      <span className="sr-only">Click to toggle answer for: {question}</span>
    </div>
  );
};

export default Accordion;