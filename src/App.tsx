/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect, useCallback } from 'react';
import { MotionConfig } from 'motion/react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { HorizontalJoyMarquee } from './components/HorizontalJoyMarquee';
import { BentoShowcaseSection } from './components/BentoShowcaseSection';
import { InquirySection } from './components/InquirySection';
import { VisitSection } from './components/VisitSection';
import { MenuPage } from './components/MenuPage';
import { Footer } from './components/Footer';

export type PageView = 'home' | 'menu';

export default function App() {
  const [activePage, setActivePage] = useState<PageView>(() =>
    typeof window !== 'undefined' && window.location.hash === '#/menu' ? 'menu' : 'home'
  );

  useEffect(() => {
    const onHashChange = () => {
      if (window.location.hash === '#/menu') {
        setActivePage('menu');
        window.scrollTo({ top: 0, behavior: 'smooth' });
      } else {
        setActivePage('home');
      }
    };

    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const handleNavigate = useCallback(
    (page: PageView, sectionId?: string) => {
      if (page === 'menu') {
        setActivePage('menu');
        if (window.location.hash !== '#/menu') {
          window.location.hash = '#/menu';
        }
        window.scrollTo({ top: 0, behavior: 'smooth' });
        return;
      }

      const wasMenu = activePage === 'menu';
      setActivePage('home');

      const nextHash = sectionId && sectionId !== 'beranda' ? `#${sectionId}` : '#beranda';
      if (window.location.hash === '#/menu') {
        window.location.hash = nextHash;
      }

      const scrollTarget = () => {
        if (!sectionId || sectionId === 'beranda') {
          window.scrollTo({ top: 0, behavior: 'smooth' });
          return;
        }
        const el = document.getElementById(sectionId);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      };

      if (wasMenu) {
        setTimeout(scrollTarget, 60);
      } else {
        scrollTarget();
      }
    },
    [activePage]
  );

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen flex flex-col bg-[#F4F1EA] text-[#1E1A17]">
        <Navbar activePage={activePage} onNavigate={handleNavigate} />
        <main className="flex-1">
          {activePage === 'menu' ? (
            <MenuPage
              onBackHome={() => handleNavigate('home', 'beranda')}
              onGoToInquiry={() => handleNavigate('home', 'inquiry')}
            />
          ) : (
            <>
              <HeroSection />
              <HorizontalJoyMarquee />
              <BentoShowcaseSection onOpenMenu={() => handleNavigate('menu')} />
              <InquirySection />
              <VisitSection />
            </>
          )}
        </main>
        <Footer onNavigate={handleNavigate} />
      </div>
    </MotionConfig>
  );
}
