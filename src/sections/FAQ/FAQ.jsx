import React, { useState } from 'react';
import { faqData } from '../../data/faqData';

/**
 * FAQ SECTION - ULTRA PREMIUM
 * Features:
 * - Removed broken image links, replaced with elegant typography/stars.
 * - Cinematic floating "Clinical Box" with inner glow.
 * - Smooth, hardware-accelerated accordion transitions.
 * - Premium editorial typography (Serif + Italics).
 */
const FAQ = () => {
  // 1. STATE MANAGEMENT: Allows only one FAQ to be open at a time for a "Clean" feel
  const [activeIndex, setActiveIndex] = useState(0);

  const toggleAccordion = (index) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  return (
    <section className="relative py-24 md:py-32 bg-white overflow-hidden z-20">
      
      {/* --- BACKGROUND DECORATION: SUBTLE MESH --- */}
      <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-brand-red/5 rounded-full blur-[120px] -translate-y-1/2 translate-x-1/3 pointer-events-none" />
      <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-[0.02] pointer-events-none" />

      <div className="container mx-auto px-6 max-w-7xl relative z-10">
        <div className="grid lg:grid-cols-12 gap-16 lg:gap-24 items-start">
          
          {/* --- LEFT COLUMN: SECTION HEADER & CLINICAL BOX --- */}
          <div className="lg:col-span-5 lg:sticky lg:top-32 animate-reveal-up">
            
            {/* Header */}
            <span className="text-brand-red font-bold uppercase tracking-[0.4em] text-[10px] mb-6 block">
              Patient Knowledge Base
            </span>
            <h2 className="text-5xl md:text-6xl font-serif font-bold text-brand-dark mb-8 leading-[1.1] tracking-tight">
              Your Questions, <br />
              <span className="text-brand-red italic font-light">Answered.</span>
            </h2>
            <p className="text-gray-500 text-base md:text-lg leading-relaxed mb-12 max-w-md">
              We believe in complete transparency. Here are the most common clinical inquiries regarding our hair and skin transformations at the Valliyur facility.
            </p>

            {/* CLINICAL HELP BOX (Upgraded to Ultra Premium) */}
            <div className="bg-brand-dark p-10 md:p-12 rounded-2xl shadow-[0_20px_50px_-10px_rgba(0,0,0,0.2)] relative overflow-hidden group hover:-translate-y-2 transition-all duration-700 ease-[cubic-bezier(0.25,0.46,0.45,0.94)] border border-white/10">
              {/* Subtle inner glow effect */}
              <div className="absolute inset-0 shadow-[inset_0_0_80px_rgba(211,47,47,0.1)] pointer-events-none" />
              
              {/* Decorative Corner Element */}
              <div className="absolute -top-16 -right-16 w-48 h-48 bg-brand-red/10 rounded-full group-hover:scale-150 transition-transform duration-1000 ease-out blur-2xl" />
              
              <h4 className="text-white font-serif text-2xl md:text-3xl mb-4 relative z-10 tracking-tight">
                Still have a specific concern?
              </h4>
              <p className="text-gray-400 text-sm md:text-base mb-10 relative z-10 leading-relaxed">
                Our clinical coordinators are available for a detailed one-on-one session to discuss your personalized restoration plan.
              </p>
              
              {/* Animated Link */}
              <a 
                href="tel:+919786856789" 
                className="inline-flex items-center gap-4 text-brand-red font-bold text-[10px] md:text-xs uppercase tracking-[0.2em] hover:text-white transition-colors duration-300 relative z-10 group/link"
              >
                Connect With An Expert 
                <svg className="w-4 h-4 transform group-hover/link:translate-x-2 transition-transform duration-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </a>
            </div>

          </div>

          {/* --- RIGHT COLUMN: INTERACTIVE ACCORDION --- */}
          <div className="lg:col-span-7">
            <div className="border-t border-gray-200">
              {faqData.map((item, index) => (
                <div 
                  key={item.id}
                  className={`group border-b border-gray-200 transition-colors duration-500 animate-reveal-up ${
                    activeIndex === index ? 'bg-[#f8f9fa]' : 'hover:bg-gray-50/50'
                  }`}
                  style={{ animationDelay: `${index * 100}ms` }}
                >
                  
                  {/* ACCORDION HEADER */}
                  <button
                    onClick={() => toggleAccordion(index)}
                    className="w-full flex justify-between items-center text-left gap-6 p-6 md:p-8 focus:outline-none"
                  >
                    <h3 className={`text-lg md:text-xl font-serif font-bold transition-colors duration-300 ${
                      activeIndex === index ? 'text-brand-red' : 'text-brand-dark group-hover:text-brand-red'
                    }`}>
                      {item.question}
                    </h3>
                    
                    {/* PLUS/MINUS ICON: Premium Animated SVG */}
                    <div className={`relative flex-shrink-0 w-8 h-8 flex items-center justify-center transition-transform duration-700 ease-[cubic-bezier(0.25,0.46,0.45,0.94)] ${
                      activeIndex === index ? 'rotate-180' : 'rotate-0'
                    }`}>
                      <div className={`absolute w-4 h-[2px] rounded-full transition-colors duration-300 ${activeIndex === index ? 'bg-brand-red' : 'bg-gray-400 group-hover:bg-brand-red'}`} />
                      <div className={`absolute w-[2px] h-4 rounded-full transition-all duration-500 ${
                        activeIndex === index ? 'scale-y-0 bg-brand-red' : 'scale-y-100 bg-gray-400 group-hover:bg-brand-red'
                      }`} />
                    </div>
                  </button>

                  {/* ACCORDION CONTENT: Smooth Expand Logic */}
                  <div 
                    className={`overflow-hidden transition-all duration-700 ease-[cubic-bezier(0.25,0.46,0.45,0.94)] px-6 md:px-8 ${
                      activeIndex === index ? 'max-h-[500px] opacity-100 pb-8' : 'max-h-0 opacity-0 pb-0'
                    }`}
                  >
                    <div className="pl-4 border-l-2 border-brand-red/20">
                      <p className="text-gray-500 leading-relaxed text-sm md:text-base">
                        {item.answer}
                      </p>
                    </div>
                  </div>

                </div>
              ))}
            </div>

            {/* BOTTOM DECORATION (Fixed the broken images) */}
            <div className="mt-12 flex items-center gap-4 animate-reveal-up [animation-delay:400ms]">
               {/* Elegant Star Rating instead of broken user avatars */}
               <div className="flex gap-1">
                 {[1,2,3,4,5].map(star => (
                   <svg key={star} className="w-4 h-4 text-[#c5a059]" fill="currentColor" viewBox="0 0 20 20">
                     <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                   </svg>
                 ))}
               </div>
               <p className="text-xs md:text-sm text-gray-500 font-medium tracking-wide">
                 Join <span className="text-brand-dark font-bold">3,000+ satisfied patients</span> who found their answers here.
               </p>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
};

export default FAQ;