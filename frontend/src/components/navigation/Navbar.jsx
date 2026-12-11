import React, { Suspense, lazy, useState, useEffect } from 'react';
import UtilityNavbar from './UtilityNavbar';
import MainNavbar from './MainNavbar';

const MobileNavigation = lazy(() => import('./MobileNavigation'));

export default function Navbar({ currentPath = window.location.pathname || '/' }) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 38) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();

    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      {/* 1. Top Utility Navbar: scrolls away naturally with page */}
      <UtilityNavbar />

      {/* 2. Main Navbar: direct child of page flex container, sticks at top-0 */}
      <div className="sticky top-0 z-40 w-full">
        <MainNavbar
          currentPath={currentPath}
          isScrolled={isScrolled}
          onMobileMenuOpen={() => setMobileMenuOpen(true)}
        />
      </div>

      {/* 3. Mobile Navigation Drawer (loaded only when opened) */}
      {mobileMenuOpen && (
        <Suspense fallback={null}>
          <MobileNavigation
            isOpen={mobileMenuOpen}
            onClose={() => setMobileMenuOpen(false)}
          />
        </Suspense>
      )}
    </>
  );
}
