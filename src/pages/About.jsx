import React, { useEffect, useState, useRef } from 'react';
import { Link } from 'react-router-dom';

/**
 * CUSTOM HOOK & COMPONENT: Animated Counter
 * Smoothly counts up from 0 to the target number when scrolled into view.
 */
const AnimatedCounter = ({ target, duration = 2000 }) => {
  const [count, setCount] = useState(0);
  const [isVisible, setIsVisible] = useState(false);
  const counterRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.5 }
    );

    if (counterRef.current) observer.observe(counterRef.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!isVisible) return;
    let start = 0;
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

  return <span ref={counterRef}>{count.toLocaleString()}</span>;
};


/**
 * ABOUT US PAGE - ULTRA PREMIUM BUILD
 * Features:
 * - Ambient animated glowing Hero section.
 * - Editorial "Overlap" image grids with 3D offset frames.
 * - Fluid easing image zooms with drawing-line hover effects.
 * - Live animated number counters for stats.
 * - Cinematic Dark CTA block.
 */
const About = () => {
  // Ensure the page loads at the top
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    document.title = "About Us | Advanced GroHair & GloSkin";
  }, []);

  return (
    <div className="min-h-screen bg-white font-sans overflow-hidden">
      
      {/* --- CINEMATIC HERO SECTION --- */}
      <section className="relative bg-brand-dark text-white pt-48 pb-40 flex flex-col items-center justify-center z-10">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-gray-800 via-brand-dark to-black -z-10" />
        
        {/* Animated glowing orbs for premium ambiance */}
        <div className="absolute -top-[20%] -left-[10%] w-[50%] h-[50%] bg-brand-red/20 rounded-full blur-[120px] animate-pulse" />
        <div className="absolute bottom-[-20%] -right-[10%] w-[50%] h-[50%] bg-[#c5a059]/10 rounded-full blur-[120px] animate-pulse [animation-delay:2s]" />
        
        {/* Subtle background pattern */}
        <div className="absolute inset-0 opacity-5 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] mix-blend-overlay -z-10" />
        
        <div className="relative z-20 flex flex-col items-center px-6">
          {/* Breadcrumbs */}
          <nav className="flex items-center gap-3 text-[10px] font-bold uppercase tracking-[0.3em] text-gray-400 mb-8 animate-reveal-up">
            <Link to="/" className="hover:text-brand-red transition-colors">Home</Link>
            <span>/</span>
            <span className="text-white">About Us</span>
          </nav>

          <h1 className="text-5xl md:text-7xl font-serif font-bold uppercase tracking-widest text-center animate-reveal-up [animation-delay:100ms] drop-shadow-lg">
            About Us
          </h1>
          <div className="w-24 h-1 mt-10 animate-reveal-up [animation-delay:200ms]" 
               style={{ backgroundImage: 'linear-gradient(to right, #D32F2F, #c5a059)' }}>
          </div>
        </div>
      </section>

      {/* --- PHILOSOPHY SECTION (Glow Strong. Grow Strong.) --- */}
      {/* -mt-16 to pull the philosophy block slightly over the dark header */}
      <section className="relative py-24 bg-white z-20 container mx-auto px-6 max-w-5xl rounded-2xl shadow-[0_-20px_50px_-15px_rgba(0,0,0,0.05)] -mt-16 mb-16">
        <div className="text-center">
          <h2 className="text-4xl md:text-6xl font-serif font-bold text-brand-dark mb-8 animate-reveal-up tracking-tight">
            <span className="text-brand-red italic font-light">Glow Strong.</span> Grow Strong.
          </h2>
          <p className="text-lg md:text-xl text-gray-500 leading-relaxed animate-reveal-up [animation-delay:100ms] max-w-3xl mx-auto">
            Discover the power of advanced clinical care. At Advanced GroHair & GloSkin Valliyur, we combine <strong className="text-brand-dark font-medium">medical expertise with aesthetic artistry</strong> to deliver transformative, lasting results.
          </p>
        </div>
      </section>

      {/* --- DUAL FOCUS SECTION (Hair & Skin) --- */}
      <section className="py-24 bg-[#f8f9fa]">
        <div className="container mx-auto px-6 max-w-7xl">
          <div className="flex flex-col gap-32">
            
            {/* HAIR BLOCK - Image Left, Text Right */}
            <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-center group/block">
              {/* Image with 3D Offset Effect */}
              <div className="relative animate-reveal-up">
                <div className="absolute top-8 -right-8 w-full h-full bg-brand-red/5 rounded-2xl -z-10 transition-transform duration-700 group-hover/block:translate-x-2 group-hover/block:-translate-y-2" />
                <div className="relative aspect-square md:aspect-[4/3] overflow-hidden rounded-2xl shadow-2xl group">
                  <div className="absolute inset-0 bg-brand-dark/10 group-hover:bg-transparent transition-colors duration-700 z-10" />
                  <img 
                    src="/images/about/about-hair.jpg" 
                    alt="Hair Restoration" 
                    className="w-full h-full object-cover scale-105 group-hover:scale-110 transition-transform duration-1000 ease-[cubic-bezier(0.25,0.46,0.45,0.94)]"
                  />
                  {/* Hover Draw Line */}
                  <div className="absolute bottom-0 left-0 w-full h-1.5 bg-gradient-to-r from-brand-red to-[#c5a059] z-20 scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-700 ease-out" />
                </div>
              </div>
              
              <div className="flex flex-col justify-center animate-reveal-up [animation-delay:200ms]">
                <div className="flex items-center gap-4 mb-6">
                  <span className="h-[2px] w-12 bg-brand-red" />
                  <span className="text-brand-red font-bold uppercase tracking-[0.4em] text-[10px]">For Hair</span>
                </div>
                <h3 className="text-5xl font-serif font-bold text-brand-dark mb-6">GroHair</h3>
                <p className="text-gray-500 text-lg leading-relaxed mb-10">
                  Strong, healthy hair starts at the root. Our advanced hair care solutions are designed to <strong className="text-brand-dark font-medium">nourish the scalp, strengthen strands, and support natural growth</strong>, giving you thicker, fuller, and more resilient hair.
                </p>
                <Link to="/hair-treatments-valliyur" className="inline-flex items-center gap-3 text-xs font-bold uppercase tracking-[0.2em] text-brand-dark group-hover/link:text-brand-red transition-colors duration-300 group/link">
                  Explore Hair Plans
                  <svg className="w-4 h-4 transform group-hover/link:translate-x-2 transition-transform duration-500 text-brand-red" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                </Link>
              </div>
            </div>

            {/* SKIN BLOCK - Text Left, Image Right */}
            <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-center group/block">
              <div className="flex flex-col justify-center animate-reveal-up order-2 lg:order-1">
                <div className="flex items-center gap-4 mb-6">
                  <span className="h-[2px] w-12 bg-brand-red" />
                  <span className="text-brand-red font-bold uppercase tracking-[0.4em] text-[10px]">For Skin</span>
                </div>
                <h3 className="text-5xl font-serif font-bold text-brand-dark mb-6">GloSkin</h3>
                <p className="text-gray-500 text-lg leading-relaxed mb-10">
                  Radiant skin is the foundation of confidence. Our skin care range is formulated to <strong className="text-brand-dark font-medium">hydrate, protect, and restore balance</strong>, helping you achieve a natural, healthy glow that lasts.
                </p>
                <Link to="/skin-treatements" className="inline-flex items-center gap-3 text-xs font-bold uppercase tracking-[0.2em] text-brand-dark group-hover/link:text-brand-red transition-colors duration-300 group/link">
                  Explore Skin Plans
                  <svg className="w-4 h-4 transform group-hover/link:translate-x-2 transition-transform duration-500 text-brand-red" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                </Link>
              </div>
              
              <div className="relative animate-reveal-up [animation-delay:200ms] order-1 lg:order-2">
                <div className="absolute top-8 -left-8 w-full h-full bg-brand-dark/5 rounded-2xl -z-10 transition-transform duration-700 group-hover/block:-translate-x-2 group-hover/block:-translate-y-2" />
                <div className="relative aspect-square md:aspect-[4/3] overflow-hidden rounded-2xl shadow-2xl group">
                  <div className="absolute inset-0 bg-brand-dark/10 group-hover:bg-transparent transition-colors duration-700 z-10" />
                  <img 
                    src="/images/about/about-skin.jpg" 
                    alt="Skin Rejuvenation" 
                    className="w-full h-full object-cover scale-105 group-hover:scale-110 transition-transform duration-1000 ease-[cubic-bezier(0.25,0.46,0.45,0.94)]"
                  />
                  <div className="absolute bottom-0 right-0 w-full h-1.5 bg-gradient-to-l from-brand-red to-[#c5a059] z-20 scale-x-0 group-hover:scale-x-100 origin-right transition-transform duration-700 ease-out" />
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* --- STATS SECTION (With Animated Counters) --- */}
      <section className="py-24 bg-white border-t border-gray-100">
        <div className="container mx-auto px-6 max-w-6xl">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 text-center divide-y md:divide-y-0 md:divide-x divide-gray-200">
            
            <div className="py-6 md:py-0 animate-reveal-up group">
              <h4 className="text-6xl md:text-7xl font-serif font-bold text-brand-dark mb-4 transition-transform duration-500 group-hover:-translate-y-2">
                <AnimatedCounter target={20} /><span className="text-brand-red">+</span>
              </h4>
              <p className="text-[10px] md:text-xs font-bold uppercase tracking-[0.3em] text-gray-400">Years of Experience</p>
            </div>
            
            <div className="py-6 md:py-0 animate-reveal-up [animation-delay:100ms] group">
              <h4 className="text-6xl md:text-7xl font-serif font-bold text-brand-dark mb-4 transition-transform duration-500 group-hover:-translate-y-2">
                <AnimatedCounter target={3000} /><span className="text-brand-red">+</span>
              </h4>
              <p className="text-[10px] md:text-xs font-bold uppercase tracking-[0.3em] text-gray-400">Happy Customers</p>
            </div>
            
            <div className="py-6 md:py-0 animate-reveal-up [animation-delay:200ms] group">
              <h4 className="text-6xl md:text-7xl font-serif font-bold text-brand-dark mb-4 transition-transform duration-500 group-hover:-translate-y-2">
                <AnimatedCounter target={6000} /><span className="text-brand-red">+</span>
              </h4>
              <p className="text-[10px] md:text-xs font-bold uppercase tracking-[0.3em] text-gray-400">Successful Treatments</p>
            </div>

          </div>
        </div>
      </section>

      {/* --- CINEMATIC CTA SECTION --- */}
      <section className="relative py-32 overflow-hidden bg-brand-dark text-white">
        {/* Subtle Background Texture */}
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-10 mix-blend-overlay" />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-80" />

         <div className="container mx-auto px-6 text-center relative z-10 animate-reveal-up">
            <span className="text-brand-red font-bold uppercase tracking-[0.4em] text-[10px] mb-6 block">Take The Next Step</span>
            <h4 className="text-5xl md:text-6xl font-serif font-bold mb-8 tracking-tight">
              Ready to <span className="italic font-light">Glow</span> and <span className="italic font-light">Grow?</span>
            </h4>
            <p className="text-gray-400 mb-12 max-w-2xl mx-auto text-base md:text-lg leading-relaxed">
              Discover the power of advanced clinical care with GroHair & GloSkin Valliyur. Book your comprehensive consultation today.
            </p>
            <Link to="/contact-us" className="bg-white text-brand-dark font-bold text-xs uppercase tracking-widest px-10 py-5 rounded-full shadow-[0_20px_40px_rgba(255,255,255,0.1)] hover:bg-brand-red hover:text-white hover:shadow-brand-red/30 hover:-translate-y-1 transition-all duration-300 inline-block">
               Secure Your Appointment
            </Link>
         </div>
      </section>

    </div>
  );
};

export default About;