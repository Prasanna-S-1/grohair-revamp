import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { hairData } from '../../data/hairData';
import { skinData } from '../../data/skinData';

/**
 * MASTER NAVBAR COMPONENT - ULTRA PREMIUM
 * Features:
 * - High-Precision Scroll Progress: Uses requestAnimationFrame for pixel-perfect tracking.
 * - ResizeObserver: Recalculates if the page height changes dynamically.
 * - Mobile Optimized: Dedicated Close (X) symbol and standardized alignment.
 */
const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const { pathname } = useLocation();

  // 1. HIGH-PRECISION SCROLL & HEIGHT LOGIC
  useEffect(() => {
    let ticking = false;

    const calculateProgress = () => {
      // Get the current scroll position
      const winScroll = window.pageYOffset || document.documentElement.scrollTop;
      
      // Get the total height of the scrollable content
      const documentHeight = document.documentElement.scrollHeight;
      
      // Get the height of the visible window
      const viewportHeight = window.innerHeight;
      
      // The actual distance we can scroll
      const totalScrollableDistance = documentHeight - viewportHeight;
      
      if (totalScrollableDistance > 0) {
        const scrolled = (winScroll / totalScrollableDistance) * 100;
        // Cap it at 100% just in case of elastic scrolling on iOS
        setScrollProgress(Math.min(scrolled, 100));
      }

      ticking = false;
    };

    const onScroll = () => {
      if (!ticking) {
        // Use requestAnimationFrame for smoother, more accurate updates
        window.requestAnimationFrame(calculateProgress);
        ticking = true;
      }
      
      // Shadow logic for luxury effect
      setIsScrolled(window.scrollY > 20);
    };

    // Watch for scroll events
    window.addEventListener('scroll', onScroll);
    
    // Watch for page size changes (Fixes images loading in late)
    const resizeObserver = new ResizeObserver(() => {
      window.requestAnimationFrame(calculateProgress);
    });
    resizeObserver.observe(document.body);

    // Initial calculation
    calculateProgress();

    return () => {
      window.removeEventListener('scroll', onScroll);
      resizeObserver.disconnect();
    };
  }, [pathname]); // Re-calculates when you switch treatment pages

  // 2. Close mobile menu on route change
  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [pathname]);

  // 3. Lock Body Scroll when Mobile Menu is open
  useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => { document.body.style.overflow = 'unset'; };
  }, [isMobileMenuOpen]);

  return (
    <>
      <nav className={`fixed top-0 left-0 w-full z-[100] transition-all duration-500 bg-white/95 backdrop-blur-md ${
        isScrolled ? 'shadow-[0_10px_30px_-10px_rgba(0,0,0,0.08)]' : ''
      }`}>
        
        {/* --- DYNAMIC SCROLL PROGRESS LINE --- */}
        <div 
          className="absolute top-0 left-0 h-[3.5px] bg-brand-red z-[110] origin-left"
          style={{ 
            width: `${scrollProgress}%`,
            transition: 'width 100ms linear' // Very fast linear transition for direct response
          }}
        />

        <div className="container mx-auto px-6 py-2.5 md:py-3 flex justify-between items-center">
          
          {/* --- PREMIUM LOGO --- */}
          <Link to="/" className="relative z-[110] group flex items-center">
            <img 
              src="/logo.png" 
              alt="Advanced GroHair & GloSkin Valliyur" 
              className="transition-transform duration-700 ease-[cubic-bezier(0.25,0.46,0.45,0.94)] object-contain h-11 md:h-14 lg:h-18 group-hover:scale-105"
            />
          </Link>

          {/* --- DESKTOP NAVIGATION --- */}
          <div className="hidden lg:flex items-center gap-8 xl:gap-10 h-full">
            <NavItem to="/" label="Home" active={pathname === "/"} />
            <NavItem to="/about-us" label="About Us" active={pathname === "/about-us"} />

            <div className="group relative flex items-center h-full">
              <button className={`relative py-2 flex items-center gap-1.5 text-[14px] lg:text-[15px] font-bold tracking-wide transition-colors duration-300 ${
                pathname.includes('hair') ? 'text-brand-red' : 'text-brand-dark hover:text-brand-red'
              }`}>
                Hair Treatments
                <svg className="w-3.5 h-3.5 group-hover:rotate-180 transition-transform duration-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M19 9l-7 7-7-7" />
                </svg>
                <span className={`absolute bottom-1 left-0 w-full h-[2px] bg-brand-red origin-left transition-transform duration-300 ease-out ${pathname.includes('hair') ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'}`} />
              </button>
              
              <div className="absolute top-full left-1/2 -translate-x-1/2 opacity-0 invisible translate-y-6 group-hover:opacity-100 group-hover:visible group-hover:translate-y-0 transition-all duration-500 pt-5">
                <SplitPaneDropdown data={hairData} categoryPrefix="hair-treatments-valliyur" />
              </div>
            </div>

            <div className="group relative flex items-center h-full">
              <button className={`relative py-2 flex items-center gap-1.5 text-[14px] lg:text-[15px] font-bold tracking-wide transition-colors duration-300 ${
                pathname.includes('skin') ? 'text-brand-red' : 'text-brand-dark hover:text-brand-red'
              }`}>
                Skin Treatments
                <svg className="w-3.5 h-3.5 group-hover:rotate-180 transition-transform duration-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M19 9l-7 7-7-7" />
                </svg>
                <span className={`absolute bottom-1 left-0 w-full h-[2px] bg-brand-red origin-left transition-transform duration-300 ease-out ${pathname.includes('skin') ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'}`} />
              </button>
              
              <div className="absolute top-full right-0 opacity-0 invisible translate-y-6 group-hover:opacity-100 group-hover:visible group-hover:translate-y-0 transition-all duration-500 pt-5">
                <SplitPaneDropdown data={skinData} categoryPrefix="skin-treatements" />
              </div>
            </div>

            <NavItem to="/contact-us" label="Contact Us" active={pathname === "/contact-us"} />
          </div>

          {/* --- MOBILE TOGGLE BUTTON --- */}
          <button 
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="lg:hidden relative z-[110] w-10 h-10 flex flex-col justify-center items-center gap-1.5 focus:outline-none group"
            aria-label="Toggle Menu"
          >
            <div className={`w-5 h-[2px] transition-all duration-500 ease-in-out ${isMobileMenuOpen ? 'rotate-45 translate-y-2 bg-brand-red' : 'bg-brand-dark group-hover:bg-brand-red'}`} />
            <div className={`w-5 h-[2px] transition-all duration-500 ease-in-out ${isMobileMenuOpen ? 'opacity-0 translate-x-4' : 'bg-brand-dark group-hover:bg-brand-red'}`} />
            <div className={`w-5 h-[2px] transition-all duration-500 ease-in-out ${isMobileMenuOpen ? '-rotate-45 -translate-y-1.5 bg-brand-red' : 'bg-brand-dark group-hover:bg-brand-red'}`} />
          </button>
        </div>
      </nav>

      <MobileDrawer isOpen={isMobileMenuOpen} closeMenu={() => setIsMobileMenuOpen(false)} />
    </>
  );
};

/* =========================================
   SUB-COMPONENTS
========================================= */

const NavItem = ({ to, label, active }) => (
  <Link 
    to={to} 
    className={`relative flex items-center py-2 text-[14px] lg:text-[15px] font-bold tracking-wide transition-colors group ${
      active ? 'text-brand-red' : 'text-brand-dark hover:text-brand-red'
    }`}
  >
    {label}
    <span className={`absolute bottom-1 left-0 w-full h-[2px] bg-brand-red origin-left transition-transform duration-300 ease-out ${
      active ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'
    }`} />
  </Link>
);

const SplitPaneDropdown = ({ data, categoryPrefix }) => {
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <div className="flex w-[480px] xl:w-[550px] shadow-[0_30px_60px_-15px_rgba(0,0,0,0.4)] bg-black/95 backdrop-blur-2xl rounded-xl overflow-hidden border border-white/10">
      <div className="w-[45%] flex flex-col bg-black/40 border-r border-white/5">
        {data.map((cat, idx) => (
          <Link
            key={idx}
            to={`/${cat.category.toLowerCase().replace(/[\s&]+/g, '-').replace(/-+/g, '-')}`} 
            onMouseEnter={() => setActiveIndex(idx)}
            className={`flex justify-between items-center px-5 py-4 text-xs xl:text-sm font-bold uppercase tracking-widest transition-all duration-300 ${
              activeIndex === idx ? 'bg-brand-red text-white' : 'text-gray-400 hover:text-white hover:bg-white/5'
            }`}
          >
            <span className="truncate pr-2">{cat.category}</span>
            <span className={`transition-transform duration-300 ${activeIndex === idx ? 'translate-x-1' : ''}`}>›</span>
          </Link>
        ))}
      </div>

      <div className="w-[55%] flex flex-col max-h-[400px] overflow-y-auto" style={{ scrollbarWidth: 'none' }}>
        {data[activeIndex]?.subData.map((treatment, idx) => (
          <Link 
            key={idx}
            to={`/${categoryPrefix}/${treatment.slug}`} 
            className="block px-6 py-4 text-sm font-medium text-gray-300 border-b border-white/5 hover:bg-white/10 hover:text-white hover:pl-8 transition-all duration-300"
          >
            {treatment.title}
          </Link>
        ))}
      </div>
    </div>
  );
};

const MobileDrawer = ({ isOpen, closeMenu }) => {
  const [openAccordion, setOpenAccordion] = useState(null);
  const toggleAccordion = (menu) => setOpenAccordion(openAccordion === menu ? null : menu);

  return (
    <div className={`fixed inset-0 bg-white z-[105] transition-transform duration-700 ease-[cubic-bezier(0.25,0.46,0.45,0.94)] pt-24 px-8 overflow-y-auto pb-32 ${
      isOpen ? 'translate-x-0' : 'translate-x-full'
    }`}>
      <button 
        onClick={closeMenu}
        className="absolute top-6 right-6 w-10 h-10 flex items-center justify-center bg-brand-red/5 rounded-full text-brand-dark hover:bg-brand-red hover:text-white transition-all duration-300 z-[120]"
      >
        <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M6 18L18 6M6 6l12 12" />
        </svg>
      </button>

      <div className="absolute top-0 right-0 w-64 h-64 bg-brand-red/5 rounded-full blur-3xl -z-10" />

      <div className="flex flex-col gap-6 relative z-10">
        <Link to="/" onClick={closeMenu} className="text-3xl font-serif font-bold text-brand-dark border-b border-gray-100 pb-4 hover:text-brand-red transition-colors">Home</Link>
        <Link to="/about-us" onClick={closeMenu} className="text-3xl font-serif font-bold text-brand-dark border-b border-gray-100 pb-4 hover:text-brand-red transition-colors">About Us</Link>
        
        <div className="border-b border-gray-100 pb-4">
          <button onClick={() => toggleAccordion('hair')} className="flex justify-between items-center w-full text-3xl font-serif font-bold text-brand-dark">
            Hair Treatments
            <svg className={`w-6 h-6 text-brand-red transition-transform duration-500 ${openAccordion === 'hair' ? 'rotate-180' : ''}`} fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M19 9l-7 7-7-7" />
            </svg>
          </button>
          
          <div className={`overflow-hidden transition-all duration-700 ${openAccordion === 'hair' ? 'max-h-[2000px] mt-6 opacity-100' : 'max-h-0 opacity-0'}`}>
            {hairData.map((cat, idx) => (
              <div key={idx} className="mb-8">
                <Link to={`/${cat.category.toLowerCase().replace(/[\s&]+/g, '-').replace(/-+/g, '-')}`} onClick={closeMenu} className="text-brand-red text-[11px] font-bold uppercase tracking-[0.2em] mb-4 block">{cat.category}</Link>
                <ul className="flex flex-col gap-4 pl-4 border-l-2 border-brand-red/20">
                  {cat.subData.map((treatment, i) => (
                    <li key={i}>
                      <Link to={`/hair-treatments-valliyur/${treatment.slug}`} onClick={closeMenu} className="text-gray-500 text-[15px] block hover:text-brand-red transition-all">
                        {treatment.title}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="border-b border-gray-100 pb-4">
          <button onClick={() => toggleAccordion('skin')} className="flex justify-between items-center w-full text-3xl font-serif font-bold text-brand-dark">
            Skin Treatments
            <svg className={`w-6 h-6 text-brand-red transition-transform duration-500 ${openAccordion === 'skin' ? 'rotate-180' : ''}`} fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M19 9l-7 7-7-7" />
            </svg>
          </button>
          
          <div className={`overflow-hidden transition-all duration-700 ${openAccordion === 'skin' ? 'max-h-[2000px] mt-6 opacity-100' : 'max-h-0 opacity-0'}`}>
            {skinData.map((cat, idx) => (
              <div key={idx} className="mb-8">
                <Link to={`/${cat.category.toLowerCase().replace(/[\s&]+/g, '-').replace(/-+/g, '-')}`} onClick={closeMenu} className="text-brand-red text-[11px] font-bold uppercase tracking-[0.2em] mb-4 block">{cat.category}</Link>
                <ul className="flex flex-col gap-4 pl-4 border-l-2 border-brand-red/20">
                  {cat.subData.map((treatment, i) => (
                    <li key={i}>
                      <Link to={`/skin-treatements/${treatment.slug}`} onClick={closeMenu} className="text-gray-500 text-[15px] block hover:text-brand-red transition-all">
                        {treatment.title}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <Link to="/contact-us" onClick={closeMenu} className="text-3xl font-serif font-bold text-brand-dark border-b border-gray-100 pb-4 hover:text-brand-red transition-colors">Contact Us</Link>
      </div>
    </div>
  );
};

export default Navbar;