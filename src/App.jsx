import React, { Suspense, lazy, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';

// --- LAYOUT IMPORT ---
// This wraps all pages with the Navbar and Footer
import MainLayout from './layouts/MainLayout';

// --- LAZY LOADED PAGES ---
// This ensures premium performance by only loading pages when requested
const Home = lazy(() => import('./pages/Home'));
const About = lazy(() => import('./pages/About'));
const Contact = lazy(() => import('./pages/Contact'));
const CategoryView = lazy(() => import('./pages/CategoryView'));
const TreatmentDetail = lazy(() => import('./pages/TreatmentDetail'));
const NotFound = lazy(() => import('./pages/NotFound'));

/**
 * GLOBAL SCROLL TO TOP UTILITY
 * Ensures that navigating to a new page always starts at the top smoothly.
 */
const ScrollToTop = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [pathname]);

  return null;
};

/**
 * PREMIUM LOADING FALLBACK
 * Shown briefly while lazy-loaded chunks are being fetched.
 */
const PageLoader = () => (
  <div className="h-screen w-full flex items-center justify-center bg-white">
    <div className="flex flex-col items-center gap-4">
      {/* Premium Red Spinner */}
      <div className="w-12 h-12 border-4 border-gray-100 border-t-brand-red rounded-full animate-spin" />
      <p className="text-brand-dark font-bold text-[10px] uppercase tracking-widest animate-pulse">
        Loading...
      </p>
    </div>
  </div>
);

function App() {
  return (
    <Router>
      <ScrollToTop />
      
      {/* Suspense wraps our lazy-loaded routes to provide the PageLoader fallback */}
      <Suspense fallback={<PageLoader />}>
        <Routes>
          
          {/* MAIN LAYOUT WRAPPER (Includes Navbar & Footer) */}
          <Route path="/" element={<MainLayout />}>
            
            {/* STATIC ROUTES */}
            {/* These must be defined BEFORE dynamic routes to prevent conflicts */}
            <Route index element={<Home />} />
            <Route path="about-us" element={<About />} />
            <Route path="contact-us" element={<Contact />} />

            {/* DYNAMIC ROUTES (The Routing Engine) */}
            
            {/* 1. Category Hub (e.g., /hair-treatments-valliyur or /skin-treatements) */}
            <Route path=":category" element={<CategoryView />} />
            
            {/* 2. Treatment Detail (e.g., /hair-treatments-valliyur/titanium-fue-hair) */}
            <Route path=":category/:id" element={<TreatmentDetail />} />

            {/* 404 FALLBACK */}
            {/* Catches any broken links or mistyped URLs */}
            <Route path="*" element={<NotFound />} />
            
          </Route>
          
        </Routes>
      </Suspense>
    </Router>
  );
}

export default App;