/**
 * MAIN ENTRY POINT - ADVANCED GROHAIR & GLOSKIN VALLIYUR
 * Version: 2.2.0 (Ultra-Premium Production Build)
 * Features:
 * - Native Performance Monitoring (Zero external dependencies).
 * - Cinematic Global Error Boundary.
 * - Branded Developer Console Badge.
 * - Buttery-smooth Splash Screen fade-out.
 */

import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import './index.css';

/* -------------------------------------------------------------------------- */
/* 1. CINEMATIC GLOBAL ERROR BOUNDARY                                         */
/* -------------------------------------------------------------------------- */
class GlobalErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true };
  }

  componentDidCatch(error, errorInfo) {
    console.group('%c CLINICAL SYSTEM ERROR ', 'background: #D32F2F; color: #fff; font-weight: bold; padding: 4px;');
    console.error('Error Details:', error);
    console.error('Component Stack:', errorInfo.componentStack);
    console.groupEnd();
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="h-screen w-screen flex flex-col items-center justify-center bg-[#f8f9fa] text-center p-10 font-sans">
          <div className="max-w-lg flex flex-col items-center">
            <span className="h-[2px] w-12 bg-brand-red mb-6" />
            <h1 className="text-4xl md:text-5xl font-serif font-bold text-brand-dark mb-4 leading-tight">
              System Optimization <br /> <span className="italic text-brand-red">in Progress.</span>
            </h1>
            <p className="text-gray-500 mb-10 text-sm leading-relaxed">
              We are currently refreshing the clinical dashboard to ensure optimal performance. Please reload the platform to continue.
            </p>
            <button 
              onClick={() => window.location.reload()}
              className="bg-brand-red text-white font-bold text-xs uppercase tracking-widest px-10 py-4 rounded-full shadow-xl hover:shadow-brand-red/30 hover:bg-brand-dark hover:-translate-y-1 transition-all duration-300"
            >
              Reload Platform
            </button>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}

/* -------------------------------------------------------------------------- */
/* 2. INTERNAL PERFORMANCE MONITOR                                            */
/* -------------------------------------------------------------------------- */
const monitorClinicalPerformance = () => {
  if (typeof window !== 'undefined' && 'PerformanceObserver' in window) {
    try {
      // Track Largest Contentful Paint (LCP)
      const lcpObserver = new PerformanceObserver((entryList) => {
        const entries = entryList.getEntries();
        const lastEntry = entries[entries.length - 1];
        console.log(`%c ⚡ [LCP]: ${lastEntry.startTime.toFixed(2)}ms `, 'color: #D32F2F; font-weight: bold;');
      });
      lcpObserver.observe({ type: 'largest-contentful-paint', buffered: true });

      // Track Layout Shifts (CLS)
      const clsObserver = new PerformanceObserver((entryList) => {
        for (const entry of entryList.getEntries()) {
          if (!entry.hadRecentInput) {
            console.log(`%c 📐 [CLS]: ${entry.value.toFixed(4)} `, 'color: #1a1a1a; font-weight: bold;');
          }
        }
      });
      clsObserver.observe({ type: 'layout-shift', buffered: true });
    } catch (e) {
      // Silently fail if browser doesn't support specific observer types
      console.warn("Performance monitoring partially supported.");
    }
  }
};

/* -------------------------------------------------------------------------- */
/* 3. SPLASH SCREEN TRANSITION                                                */
/* -------------------------------------------------------------------------- */
const handleSplashFade = () => {
  const hideLoader = () => {
    const loader = document.getElementById('initial-loader');
    if (loader) {
      // Start fade out
      loader.style.opacity = '0';
      loader.style.transition = 'opacity 0.8s cubic-bezier(0.4, 0, 0.2, 1)';
      
      // Remove from DOM completely after fade
      setTimeout(() => {
        loader.style.display = 'none';
        loader.remove(); // Completely clear it from the DOM tree for performance
      }, 800); 
    }
  };

  // Ensure fonts and images are fully painted before dropping the splash screen
  if (document.readyState === 'complete') {
    // Add a tiny delay to ensure React has mounted the initial frame
    setTimeout(hideLoader, 100);
  } else {
    window.addEventListener('load', () => setTimeout(hideLoader, 100));
  }
};

/* -------------------------------------------------------------------------- */
/* 4. INITIALIZATION                                                          */
/* -------------------------------------------------------------------------- */
const init = () => {
  // Branded Console Welcome for other developers/inspectors
  console.log(
    '%c ADVANCED GROHAIR & GLOSKIN %c VALLIYUR 2.0 ',
    'background: #D32F2F; color: #fff; padding: 6px 12px; font-weight: bold; font-family: serif; border-radius: 4px 0 0 4px;',
    'background: #1a1a1a; color: #fff; padding: 6px 12px; font-weight: bold; border-radius: 0 4px 4px 0;'
  );

  const rootElement = document.getElementById('root');
  if (!rootElement) throw new Error("Failed to find the root element.");

  const root = ReactDOM.createRoot(rootElement);
  
  root.render(
    <React.StrictMode>
      <GlobalErrorBoundary>
        <App />
      </GlobalErrorBoundary>
    </React.StrictMode>
  );

  // Initialize background tasks
  monitorClinicalPerformance();
  handleSplashFade();
};

init();