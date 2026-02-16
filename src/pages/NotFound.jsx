/**
 * NOT FOUND (404) PAGE - ADVANCED GROHAIR & GLOSKIN VALLIYUR
 * Features:
 * - Interactive 3D "404" glitch animation.
 * - Clinical recovery logic (Auto-redirect suggestions).
 * - Premium blurred background glassmorphism.
 * - Staggered entrance for clinical branding elements.
 */

import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';

const NotFound = () => {
  const navigate = useNavigate();
  const [countdown, setCountdown] = useState(15);

  // 1. PREMIUM AUTO-RECOVERY LOGIC
  // Automatically sends the user back to Home if they are lost for 15 seconds
  useEffect(() => {
    const timer = setInterval(() => {
      setCountdown((prev) => {
        if (prev <= 1) {
          clearInterval(timer);
          navigate('/');
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [navigate]);

  return (
    <div className="min-h-screen bg-brand-dark flex items-center justify-center relative overflow-hidden">
      
      {/* --- BACKGROUND AESTHETICS --- */}
      {/* Moving red clinical pulse in the background */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-brand-red/5 rounded-full blur-[120px] animate-pulse" />
      <div className="absolute top-0 left-0 w-full h-full opacity-20 pointer-events-none bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')]" />

      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          
          {/* --- THE 404 VISUAL --- */}
          <div className="relative mb-12 animate-reveal-up">
            <h1 className="text-[150px] md:text-[250px] font-serif font-black text-white/5 leading-none select-none">
              404
            </h1>
            {/* The Floating Overlay Title */}
            <div className="absolute inset-0 flex items-center justify-center">
              <h2 className="text-4xl md:text-6xl font-serif font-bold text-white tracking-tight">
                Page <span className="text-brand-red italic">Not Found</span>
              </h2>
            </div>
            {/* Clinical "Scan" line moving across the error */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-1 h-full bg-gradient-to-b from-transparent via-brand-red to-transparent opacity-50 animate-float" />
          </div>

          {/* --- DIAGNOSTIC MESSAGE --- */}
          <div className="animate-reveal-up [animation-delay:200ms]">
            <p className="text-brand-red font-bold uppercase tracking-[0.4em] text-xs mb-6">
              Diagnostic Error: Path Invalid
            </p>
            <p className="text-gray-400 text-lg md:text-xl mb-12 max-w-2xl mx-auto leading-relaxed">
              It seems the treatment path you are looking for has been moved or updated. 
              Don't worry—your transformation journey is still on track.
            </p>
          </div>

          {/* --- RECOVERY ACTIONS --- */}
          <div className="grid md:grid-cols-3 gap-6 mb-16 animate-reveal-up [animation-delay:400ms]">
            <RecoveryCard 
              icon="🏠" 
              title="Return Home" 
              desc="Start from the clinic main entrance"
              link="/"
            />
            <RecoveryCard 
              icon="💇‍♂️" 
              title="Hair Care" 
              desc="Explore our hair restoration plans"
              link="/hair-treatments"
            />
            <RecoveryCard 
              icon="✨" 
              title="Skin Glow" 
              desc="Discover our skin rejuvenation services"
              link="/skin-treatments"
            />
          </div>

          {/* --- AUTO-REDIRECT FOOTER --- */}
          <div className="animate-reveal-up [animation-delay:600ms]">
            <div className="inline-flex flex-col items-center">
              <p className="text-[10px] text-gray-500 uppercase tracking-[0.3em] mb-4">
                Automatic redirection to homepage in
              </p>
              <div className="w-12 h-12 rounded-full border-2 border-brand-red flex items-center justify-center">
                <span className="text-white font-bold">{countdown}</span>
              </div>
            </div>
          </div>

          {/* --- LOGO WATERMARK --- */}
          <div className="mt-20 opacity-20 hover:opacity-100 transition-opacity duration-700">
            <Link to="/">
              <img src="/logo.png" alt="Valliyur Clinic" className="h-10 mx-auto grayscale" />
            </Link>
          </div>

        </div>
      </div>

      {/* --- CUSTOM CSS ANIMATIONS --- */}
      <style jsx>{`
        @keyframes float {
          0%, 100% { transform: translate(-50%, -20%); opacity: 0.2; }
          50% { transform: translate(-50%, 20%); opacity: 0.8; }
        }
      `}</style>

    </div>
  );
};

/**
 * RECOVERY CARD SUB-COMPONENT
 */
const RecoveryCard = ({ icon, title, desc, link }) => (
  <Link 
    to={link}
    className="bg-white/5 border border-white/10 p-8 rounded-sm group hover:bg-brand-red transition-all duration-500 text-left"
  >
    <div className="text-3xl mb-4 group-hover:scale-110 transition-transform duration-500">{icon}</div>
    <h3 className="text-white font-bold mb-2 uppercase tracking-widest text-xs">{title}</h3>
    <p className="text-gray-500 text-[10px] leading-relaxed group-hover:text-white/80 transition-colors">
      {desc}
    </p>
  </Link>
);

export default NotFound;