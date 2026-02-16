import React from 'react';
import { Link } from 'react-router-dom';

/**
 * FOOTER COMPONENT - ULTRA PREMIUM BUILD
 * Features:
 * - Routing Fix: All treatment links now correctly point to their Category Hub views.
 * - Logo Visibility Fix: Logo is now pure white using premium CSS filters.
 * - 5-Column Editorial Grid: Separates the Logo from the links for perfect vertical alignment.
 * - Cinematic Dark Mesh background with deep red/gold glowing orbs.
 * - Tactile micro-interactions on all navigation links and contact details.
 */
const Footer = () => {
  const currentYear = new Date().getFullYear();

  // ROUTING FIX: Links now perfectly match the slugified category names for CategoryView
  const footerLinks = {
    hair: [
      { name: "Restoration Plan", link: "/restoration-plan" },
      { name: "Retention Plan", link: "/retention-plan" },
      { name: "Non-Invasive Treatment", link: "/non-invasive-treatment" },
      { name: "Super Specialty", link: "/super-specialty" },
      { name: "Cosmetic Hair Replacement", link: "/cosmetic-hair-replacement" }
    ],
    skin: [
      { name: "Skin Brightening & Pigmentation", link: "/skin-brightening-pigmentation" },
      { name: "Permanent Hair Reduction", link: "/permanent-hair-reduction" },
      { name: "Ageless / Anti-Aging", link: "/ageless" },
      { name: "Dry & Dull Skin", link: "/dry-dull-skin" },
      { name: "IV Therapy", link: "/iv-therapy" }
    ],
    quick: [
      { name: "Home", link: "/" },
      { name: "About Us", link: "/about-us" },
      { name: "Hair Treatments", link: "/hair-treatments-valliyur" },
      { name: "Skin Treatments", link: "/skin-treatements" },
      { name: "Contact Us", link: "/contact-us" }
    ]
  };

  return (
    <footer className="bg-[#0a0a0a] text-white pt-24 md:pt-32 pb-10 overflow-hidden relative z-30 border-t border-white/5">
      
      {/* --- CINEMATIC BACKGROUND DECORATION --- */}
      <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-10 mix-blend-overlay pointer-events-none" />
      <div className="absolute top-0 left-0 w-[600px] h-[600px] bg-brand-red/10 rounded-full blur-[150px] -translate-y-1/2 -translate-x-1/4 pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-[#c5a059]/5 rounded-full blur-[120px] translate-y-1/2 translate-x-1/4 pointer-events-none" />

      <div className="container mx-auto px-6 relative z-10">

        {/* --- MAIN EDITORIAL GRID (12-column layout for perfect proportions) --- */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 lg:gap-8 mb-24 items-start">
          
          {/* COLUMN 1: DEDICATED BRAND & LOGO SECTION (Spans 4 columns) */}
          <div className="lg:col-span-4 xl:col-span-3 animate-reveal-up pr-0 lg:pr-8">
            
            {/* LOGO FIX: Enhanced size with Pure White Filter */}
            <Link 
              to="/" 
              className="inline-flex items-center mb-8 group transition-all duration-500 hover:-translate-y-1"
            >
              <img 
                src="/logo.png" 
                alt="Advanced GroHair & GloSkin Clinic Valliyur" 
                // SIZE INCREASE: Bumped from h-14 to h-16/h-24 for a more authoritative brand presence
                className="h-16 md:h-20 lg:h-24 object-contain filter brightness-0 invert opacity-90 group-hover:opacity-100 transition-all duration-700 ease-in-out group-hover:scale-105" 
              />
            </Link>

            <p className="text-gray-400 text-sm leading-relaxed mb-8">
              Experience the pinnacle of clinical aesthetic care. USFDA-approved hair and skin treatments tailored for perfection and delivered with precision.
            </p>
            
            {/* SOCIAL ICONS */}
            <div className="flex gap-3">
              <SocialIcon href="https://facebook.com" icon={
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z" /></svg>
              } />
              <SocialIcon href="https://instagram.com" icon={
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M12.315 2c2.43 0 2.784.013 3.808.06 1.064.049 1.791.218 2.427.465a4.902 4.902 0 011.772 1.153 4.902 4.902 0 011.153 1.772c.247.636.416 1.363.465 2.427.048 1.067.06 1.407.06 4.123v.08c0 2.643-.012 2.987-.06 4.043-.049 1.064-.218 1.791-.465 2.427a4.902 4.902 0 01-1.153 1.772 4.902 4.902 0 01-1.772 1.153c-.636.247-1.363.416-2.427.465-1.067.048-1.407.06-4.123.06h-.08c-2.643 0-2.987-.012-4.043-.06-1.064-.049-1.791-.218-2.427-.465a4.902 4.902 0 01-1.772-1.153 4.902 4.902 0 01-1.153-1.772c-.247-.636-.416-1.363-.465-2.427-.047-1.024-.06-1.379-.06-3.808v-.63c0-2.43.013-2.784.06-3.808.049-1.064.218-1.791.465-2.427a4.902 4.902 0 011.153-1.772A4.902 4.902 0 015.45 2.525c.636-.247 1.363-.416 2.427-.465C8.901 2.013 9.256 2 11.685 2h.63zm-.081 1.802h-.468c-2.456 0-2.784.011-3.807.058-.975.045-1.504.207-1.857.344-.467.182-.8.398-1.15.748-.35.35-.566.683-.748 1.15-.137.353-.3.882-.344 1.857-.047 1.023-.058 1.351-.058 3.807v.468c0 2.456.011 2.784.058 3.807.045.975.207 1.504.344 1.857.182.466.399.8.748 1.15.35.35.683.566 1.15.748.353.137.882.3 1.857.344 1.054.048 1.37.058 4.041.058h.08c2.597 0 2.917-.01 3.96-.058.976-.045 1.505-.207 1.858-.344.466-.182.8-.398 1.15-.748.35-.35.566-.683.748-1.15.137-.353.3-.882.344-1.857.048-1.055.058-1.37.058-4.041v-.08c0-2.597-.01-2.917-.058-3.96-.045-.976-.207-1.505-.344-1.858a3.097 3.097 0 00-.748-1.15 3.098 3.098 0 00-1.15-.748c-.353-.137-.882-.3-1.857-.344-1.023-.047-1.351-.058-3.807-.058zM12 6.865a5.135 5.135 0 110 10.27 5.135 5.135 0 010-10.27zm0 1.802a3.333 3.333 0 100 6.666 3.333 3.333 0 000-6.666zm5.338-3.205a1.2 1.2 0 110 2.4 1.2 1.2 0 010-2.4z" /></svg>
              } />
            </div>
          </div>

          {/* COLUMN 2: HAIR TREATMENTS (Spans 2 columns) */}
          <div className="lg:col-span-2 animate-reveal-up [animation-delay:150ms]">
            <h4 className="text-lg font-serif font-bold mb-6 text-white tracking-wide">
              Hair Treatments
            </h4>
            <ul className="space-y-4">
              {footerLinks.hair.map((item, idx) => (
                <li key={idx}>
                  <Link 
                    to={item.link} 
                    className="text-gray-400 text-sm hover:text-white transition-all duration-300 flex items-center gap-3 group"
                  >
                    <span className="w-0 h-[1px] bg-brand-red transition-all duration-300 ease-out group-hover:w-4" />
                    <span className="transform transition-transform duration-300 group-hover:translate-x-1">{item.name}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* COLUMN 3: SKIN TREATMENTS (Spans 2 columns) */}
          <div className="lg:col-span-2 animate-reveal-up [animation-delay:300ms]">
            <h4 className="text-lg font-serif font-bold mb-6 text-white tracking-wide">
              Skin Treatments
            </h4>
            <ul className="space-y-4">
              {footerLinks.skin.map((item, idx) => (
                <li key={idx}>
                  <Link 
                    to={item.link} 
                    className="text-gray-400 text-sm hover:text-white transition-all duration-300 flex items-center gap-3 group"
                  >
                    <span className="w-0 h-[1px] bg-brand-red transition-all duration-300 ease-out group-hover:w-4" />
                    <span className="transform transition-transform duration-300 group-hover:translate-x-1">{item.name}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* COLUMN 4: QUICK LINKS (Spans 2 columns) */}
          <div className="lg:col-span-2 animate-reveal-up [animation-delay:450ms]">
            <h4 className="text-lg font-serif font-bold mb-6 text-white tracking-wide">
              Quick Links
            </h4>
            <ul className="space-y-4">
              {footerLinks.quick.map((item, idx) => (
                <li key={idx}>
                  <Link 
                    to={item.link} 
                    className="text-gray-400 text-sm hover:text-white transition-all duration-300 flex items-center gap-3 group"
                  >
                    <span className="w-0 h-[1px] bg-brand-red transition-all duration-300 ease-out group-hover:w-4" />
                    <span className="transform transition-transform duration-300 group-hover:translate-x-1">{item.name}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* COLUMN 5: CONTACT INFO (Spans 2 columns) */}
          <div className="lg:col-span-4 xl:col-span-3 animate-reveal-up [animation-delay:600ms]">
            <h4 className="text-lg font-serif font-bold mb-6 text-white tracking-wide">
              Clinic Contact
            </h4>
            <div className="space-y-6">
              
              {/* PHONE */}
              <a href="tel:+919786856789" className="flex items-start gap-4 group">
                <div className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center text-brand-red group-hover:bg-brand-red group-hover:text-white transition-colors duration-300 flex-shrink-0">
                  <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" /></svg>
                </div>
                <div className="pt-1.5">
                  <p className="text-gray-400 text-sm group-hover:text-white transition-colors duration-300">+91 9786856789</p>
                </div>
              </a>
              
              {/* EMAIL */}
              <a href="mailto:grohairgloskinvalliyur@gmail.com" className="flex items-start gap-4 group">
                <div className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center text-brand-red group-hover:bg-brand-red group-hover:text-white transition-colors duration-300 flex-shrink-0">
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg>
                </div>
                <div className="pt-1.5 overflow-hidden">
                  <p className="text-gray-400 text-sm group-hover:text-white transition-colors duration-300 truncate">grohairgloskinvalliyur@gmail.com</p>
                </div>
              </a>

              {/* ADDRESS */}
              <div className="flex items-start gap-4 group">
                <div className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center text-brand-red group-hover:bg-brand-red group-hover:text-white transition-colors duration-300 flex-shrink-0">
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
                </div>
                <div className="pt-1.5">
                  <p className="text-gray-400 text-sm leading-relaxed group-hover:text-white transition-colors duration-300">
                    273A/1, Ground Floor, Radhapuram Rd, <br />
                    Vadakku Valliyoor, Valliyoor, <br />
                    Tirunelveli, TN 627117
                  </p>
                </div>
              </div>

            </div>
          </div>
        </div>

        {/* --- BOTTOM BAR --- */}
        <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-6 text-center md:text-left animate-reveal-up [animation-delay:750ms]">
          <p className="text-gray-500 text-xs md:text-sm">
            Copyright © {currentYear} All Rights Reserved Advanced Grohair & Gloskin - Valliyur.
          </p>
          <p className="text-[10px] text-gray-600 uppercase tracking-[0.2em]">
            Designed for Clinical Excellence
          </p>
        </div>
      </div>
    </footer>
  );
};

/**
 * SOCIAL ICON COMPONENT - Glassmorphic
 */
const SocialIcon = ({ href, icon }) => (
  <a 
    href={href} 
    target="_blank"
    rel="noreferrer"
    className="w-10 h-10 rounded-full border border-white/10 bg-white/5 flex items-center justify-center text-white
               hover:bg-brand-red hover:border-brand-red hover:shadow-[0_0_15px_rgba(211,47,47,0.5)] transition-all duration-300 transform hover:-translate-y-1"
  >
    {icon}
  </a>
);

export default Footer;