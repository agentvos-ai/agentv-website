import React, { useState, useEffect, useRef } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { ThinStrip } from './ThinStrip';
import { Navbar } from './Navbar';
import { MobileNav } from './MobileNav';
import { Footer } from './Footer';
import { MobileConversionDock } from './MobileConversionDock';
import { ConsentBanner } from '../ui/ConsentBanner';
import { initializePrivacyControls } from '../../analytics/consent';

export const Layout: React.FC = () => {
  const [openForPath, setOpenForPath] = useState<string | null>(null);
  const location = useLocation();
  const prevPathnameRef = useRef(location.pathname);
  const prevHashRef = useRef(location.hash);
  const isMobileMenuOpen = openForPath === location.pathname;

  useEffect(() => {
    initializePrivacyControls();
  }, []);

  useEffect(() => {
    const pathnameChanged = prevPathnameRef.current !== location.pathname;
    prevPathnameRef.current = location.pathname;
    prevHashRef.current = location.hash;

    if (!location.hash) {
      if (pathnameChanged) {
        window.scrollTo(0, 0);
      }
      return;
    }

    const targetId = location.hash.slice(1);
    let attempts = 0;
    const scrollToTarget = () => {
      const el = document.getElementById(targetId);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        return;
      }
      if (attempts < 15) {
        attempts += 1;
        setTimeout(scrollToTarget, 80);
      }
    };
    scrollToTarget();
  }, [location.pathname, location.hash]);

  return (
    <div className="min-h-screen bg-white text-ink-primary flex flex-col font-sans selection:bg-brand-emerald/20 selection:text-ink-primary">
      <ThinStrip />
      <Navbar
        onMobileMenuToggle={() =>
          setOpenForPath((prev) => (prev === location.pathname ? null : location.pathname))
        }
        isMobileMenuOpen={isMobileMenuOpen}
      />
      <MobileNav
        isOpen={isMobileMenuOpen}
        onClose={() => setOpenForPath(null)}
        currentPath={location.pathname}
      />
      <main className="flex-grow">
        <Outlet />
      </main>
      <Footer />
      <MobileConversionDock />
      <ConsentBanner />
    </div>
  );
};

export default Layout;
