import React from 'react';

const Button = ({ text, onClick, variant = 'primary', className = '' }) => {
  // Styles based on the target website's premium pattern
  const baseStyles = "relative inline-flex items-center justify-center px-8 py-3.5 text-xs font-bold uppercase tracking-[0.2em] transition-all duration-300 group overflow-hidden rounded-full border-2";
  
  const variants = {
    // Matches the "Book An Appointment" transparent style in the Hero section
    primary: "bg-transparent border-white text-white hover:bg-white hover:text-brand-dark",
    
    // Matches the solid clinical red style used for urgency/calls to action
    solid: "bg-[#D32F2F] border-[#D32F2F] text-white hover:bg-red-800 hover:border-red-800 shadow-lg hover:shadow-red-900/20",
    
    // Clean outline version for secondary actions
    outline: "bg-transparent border-[#D32F2F] text-[#D32F2F] hover:bg-[#D32F2F] hover:text-white"
  };

  return (
    <button 
      onClick={onClick}
      className={`${baseStyles} ${variants[variant]} ${className}`}
    >
      <span className="relative z-10 flex items-center gap-2">
        {text}
        {/* The Premium Arrow seen in the target screenshot */}
        <svg 
          className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1.5" 
          fill="none" 
          stroke="currentColor" 
          viewBox="0 0 24 24"
        >
          <path 
            strokeLinecap="round" 
            strokeLinejoin="round" 
            strokeWidth="2" 
            d="M17 8l4 4m0 0l-4 4m4-4H3" 
          />
        </svg>
      </span>
    </button>
  );
};

export default Button;