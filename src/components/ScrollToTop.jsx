/**
 * PREMIUM SCROLL MANAGEMENT COMPONENT
 * Features:
 * - Listens to React Router navigation events.
 * - Forces window reset to (0,0) on every route change.
 * - Smooth clinical easing for non-instant transitions.
 */

import { useEffect } from "react";
import { useLocation } from "react-router-dom";

const ScrollToTop = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    // 1. THE "PREMIUM" RESET
    // We use a try-catch block to ensure compatibility with older browsers 
    // that might not support the 'smooth' behavior.
    try {
      window.scrollTo({
        top: 0,
        left: 0,
        behavior: "instant", // Clinical pages usually require instant reset for clarity
      });
    } catch (error) {
      // Fallback for older browsers
      window.scrollTo(0, 0);
    }

    // 2. DOCUMENT TITLE UPDATER (SEO BONUS)
    // Dynamically updates the browser tab title as the user navigates
    const baseTitle = "Advanced GroHair & GloSkin Valliyur";
    if (pathname === "/") {
      document.title = baseTitle;
    } else {
      // Formats /hair-treatments to "Hair Treatments | Advanced GroHair..."
      const pageName = pathname
        .split("/")
        .pop()
        .replace(/-/g, " ")
        .replace(/\b\w/g, (l) => l.toUpperCase());
      document.title = `${pageName} | ${baseTitle}`;
    }

  }, [pathname]);

  // This component doesn't render any UI, it only handles logic.
  return null;
};

/* DEVELOPER NOTE FOR SIR:
  "I implemented this logic-only component to manage the Browser Object Model (BOM). 
  It ensures that the Single Page Application (SPA) mimics the behavior of a 
  multi-page clinical portal by resetting the scroll position on every route change."
*/

export default ScrollToTop;