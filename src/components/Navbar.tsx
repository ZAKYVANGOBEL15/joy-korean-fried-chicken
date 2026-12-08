import { useState, useEffect } from 'react';
import { motion, useScroll, useSpring, AnimatePresence } from 'motion/react';
import { Menu, X } from 'lucide-react';
import { IMAGES } from '../data/joyData';
import type { PageView } from '../App';

interface NavbarProps {
  activePage: PageView;
  onNavigate: (page: PageView, sectionId?: string) => void;
}

const NAV_LINKS: Array<{ id: string; label: string; page: PageView }> = [
  { id: 'beranda', label: 'Home', page: 'home' },
  { id: 'bento', label: 'The Spread', page: 'home' },
  { id: 'inquiry', label: 'Inquiries', page: 'home' },
  { id: 'lokasi', label: 'Visit Us', page: 'home' },
];

export function Navbar({ activePage, onNavigate }: NavbarProps) {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  const [activeSection, setActiveSection] = useState<string>('beranda');
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    if (activePage === 'menu') {
      setActiveSection('menu');
      return;
    }

    const sectionIds = ['beranda', 'bento', 'inquiry', 'lokasi'];
    const handleScroll = () => {
      const scrollMarker = window.scrollY + 180;
      for (let i = sectionIds.length - 1; i >= 0; i--) {
        const el = document.getElementById(sectionIds[i]);
        if (el && el.offsetTop <= scrollMarker) {
          setActiveSection(sectionIds[i]);
          break;
        }
      }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, [activePage]);

  const handleLinkClick = (page: PageView, id: string) => {
    setMobileOpen(false);
    onNavigate(page, page === 'home' ? id : undefined);
  };

  return (
    <header className="sticky top-0 z-40 bg-[#F4F1EA]/92 backdrop-blur-md border-b border-[#1E1A17]/10">
      <div className="max-w-7xl mx-auto px-6 lg:px-10 h-16 flex items-center justify-between gap-8">
        <a
          href="#beranda"
          onClick={(e) => {
            e.preventDefault();
            handleLinkClick('home', 'beranda');
          }}
          className="inline-flex items-center gap-3 font-display text-2xl font-semibold tracking-tight text-[#C81E1E] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C81E1E]"
        >
          <span className="w-10 h-10 rounded-full overflow-hidden border border-[#1E1A17]/12 bg-white shrink-0">
            <img
              src={IMAGES.logo}
              alt="Joy Korean Fried Chicken Logo"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover scale-[1.06]"
            />
          </span>
          <span>JOY</span>
        </a>

        <nav
          aria-label="Main navigation"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-[#6B6258]"
        >
          {NAV_LINKS.map((link) => {
            const isActive =
              activePage === 'menu'
                ? link.id === 'menu'
                : activeSection === link.id;
            return (
              <a
                key={link.id}
                href={link.page === 'menu' ? '#/menu' : `#${link.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleLinkClick(link.page, link.id);
                }}
                className={`relative py-1 whitespace-nowrap shrink-0 transition-colors duration-200 hover:text-[#1E1A17] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C81E1E] ${
                  isActive ? 'text-[#1E1A17]' : ''
                }`}
              >
                {link.label}
                <span
                  aria-hidden="true"
                  className={`absolute left-0 right-0 bottom-0 h-[2px] bg-[#C81E1E] origin-left transition-transform duration-200 ${
                    isActive ? 'scale-x-100' : 'scale-x-0'
                  }`}
                />
              </a>
            );
          })}
        </nav>

        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => handleLinkClick('menu', 'menu')}
            className="hidden md:inline-flex items-center justify-center px-4 py-2 text-xs font-medium bg-[#C81E1E] text-white rounded-md hover:bg-[#991B1B] transition-colors duration-200 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C81E1E]"
          >
            Menu
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileOpen}
            className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-md text-[#1E1A17] hover:bg-[#EAE5DC] transition-colors cursor-pointer"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      <motion.div
        style={{ scaleX }}
        className="h-[2.5px] bg-[#C81E1E] origin-left"
        aria-hidden="true"
      />

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
            className="md:hidden bg-[#F4F1EA] border-b border-[#1E1A17]/10 px-6 py-5"
          >
            <nav className="flex flex-col gap-3">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.id}
                  href={`#${link.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    handleLinkClick(link.page, link.id);
                  }}
                  className="py-2 text-base font-medium text-[#1E1A17] border-b border-[#1E1A17]/8"
                >
                  {link.label}
                </a>
              ))}
              <button
                type="button"
                onClick={() => handleLinkClick('menu', 'menu')}
                className="mt-2 w-full min-h-[44px] px-4 py-2.5 text-sm font-medium bg-[#C81E1E] text-white rounded-md hover:bg-[#991B1B] transition-colors cursor-pointer"
              >
                Menu
              </button>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
