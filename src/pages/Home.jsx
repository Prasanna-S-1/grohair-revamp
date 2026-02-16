import React, { useEffect } from 'react';

// --- PREMIUM SECTIONS IMPORTS ---
import Hero from '../sections/Hero/Hero';
import AboutIntro from '../sections/AboutIntro/AboutIntro';
import Solutions from '../sections/Solutions/Solutions';
import Comparison from '../sections/Comparison/Comparison';
import HairComparison from '../sections/Comparison/HairComparison';
import CTA from '../sections/CTA';
import Stats from '../sections/Stats/Stats';
import FAQ from '../sections/FAQ/FAQ';

/**
 * HOME PAGE - VALLIYUR CLINIC MASTER ORCHESTRATOR
 * This file connects all premium sections into a single cinematic flow.
 * Note: Each component manages its own padding, backgrounds, and animations.
 */
const Home = () => {
  
  // Ensure the page always loads at the very top smoothly
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    document.title = "Home | Advanced GroHair & GloSkin Valliyur";
  }, []);

  return (
    <main className="relative bg-white font-sans overflow-hidden">
      
      {/* 1. CINEMATIC ENTRANCE (Minimalist Auto-Slider) */}
      <Hero />

      {/* 2. CLINICAL OVERVIEW (Asymmetrical Masonry Grid) */}
      <AboutIntro />

      {/* 3. DYNAMIC SOLUTIONS GRID (Dark Hover Interactions) */}
      <Solutions />

      {/* 4. SKIN TRANSFORMATION (Slider Right, Text Left) */}
      <Comparison />

      {/* 5. FLOATING BREAK (Muted background, solid red CTA) */}
      <CTA />

      {/* 6. HAIR TRANSFORMATION (Slider Left, Text Right - Creates Z-Pattern) */}
      <HairComparison />

      {/* 7. DATA-DRIVEN TRUST SENSORS (Animated Counters) */}
      <Stats />

      {/* 8. PATIENT KNOWLEDGE BASE (Interactive Accordions) */}
      <FAQ />

    </main>
  );
};

export default Home;