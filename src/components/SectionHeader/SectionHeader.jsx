import React from 'react';

const SectionHeader = ({ title, subtitle, align = 'left' }) => {
  // Logic for text alignment based on the original site's layout
  const alignmentClass = align === 'center' ? 'text-center items-center' : 'text-left items-start';

  return (
    <div className={`flex flex-col mb-12 group ${alignmentClass}`}>
      
      {/* EXACT SUBTITLE TEXT (e.g., "About Us") */}
      {subtitle && (
        <span className="text-[#D32F2F] font-bold uppercase tracking-[0.3em] text-[10px] md:text-xs mb-3 transition-all duration-500 group-hover:tracking-[0.4em]">
          {subtitle}
        </span>
      )}

      {/* EXACT TITLE TEXT (e.g., "At Advanced Hair & Skin – Valliyur.") */}
      <h2 className="text-2xl md:text-4xl font-serif font-bold text-brand-dark leading-tight max-w-3xl">
        {title}
      </h2>

      {/* PREMIUM ACCENT LINE */}
      {/* This line animates from left to right when the section comes into view */}
      <div className="mt-6 relative w-20 h-[3px] bg-gray-100 overflow-hidden rounded-full">
        <div className="absolute top-0 left-0 h-full w-full bg-[#D32F2F] -translate-x-full transition-transform duration-700 ease-out group-hover:translate-x-0"></div>
      </div>
      
    </div>
  );
};

export default SectionHeader;