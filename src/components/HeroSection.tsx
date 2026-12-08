import { useState, useEffect } from 'react';
import { ArrowDown, ChevronLeft, ChevronRight } from 'lucide-react';
import { IMAGES } from '../data/joyData';
import { ResilientImage } from './ResilientImage';

interface HeroSlide {
  id: string;
  src: string;
  alt: string;
  fallbackTitle: string;
  caption: string;
  kicker: string;
  headlineStart: string;
  headlineAccent: string;
}

const HERO_SLIDES: HeroSlide[] = [
  {
    id: 'enmore-room',
    src: IMAGES.room,
    alt: 'Inside Joy Korean Fried Chicken dining room at 212 Enmore Road, Sydney',
    fallbackTitle: 'Joy Enmore Road',
    caption: '212 Enmore Rd Dining Room',
    kicker: '212 Enmore Rd, Sydney · Marinated 3 days, triple-fried to order',
    headlineStart: 'Triple-Fried Crunch,',
    headlineAccent: 'Enmore’s Own.',
  },
  {
    id: 'joy-chippendale-night',
    src: IMAGES.chippendaleNight,
    alt: 'Warm night view outside Joy Korean Fried Chicken corner storefront',
    fallbackTitle: 'Joy Storefront at Night',
    caption: 'Chippendale Night Storefront',
    kicker: 'Chippendale → 212 Enmore Rd · Real chicken, light shatter-crisp crust',
    headlineStart: 'Eat chicken,',
    headlineAccent: 'not the batter',
  },
];

const SLIDE_INTERVAL_MS = 3500;

export function HeroSection() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [progressActive, setProgressActive] = useState(false);

  useEffect(() => {
    setProgressActive(false);
    let rafId2 = 0;
    const rafId1 = window.requestAnimationFrame(() => {
      rafId2 = window.requestAnimationFrame(() => {
        setProgressActive(true);
      });
    });

    const timer = window.setTimeout(() => {
      setCurrentIndex((prev) => (prev + 1) % HERO_SLIDES.length);
    }, SLIDE_INTERVAL_MS);

    return () => {
      window.cancelAnimationFrame(rafId1);
      window.cancelAnimationFrame(rafId2);
      window.clearTimeout(timer);
    };
  }, [currentIndex]);

  const goToPrev = () => {
    setCurrentIndex((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length);
  };

  const goToNext = () => {
    setCurrentIndex((prev) => (prev + 1) % HERO_SLIDES.length);
  };

  const scrollToBento = () => {
    const el = document.getElementById('bento');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const activeSlide = HERO_SLIDES[currentIndex];

  return (
    <section
      id="beranda"
      aria-label="Joy Korean Fried Chicken showcase"
      className="relative w-full h-[calc(100svh-4rem)] min-h-[520px] max-h-[880px] bg-[#1E1A17] overflow-hidden"
    >
      {/* Full-bleed horizontal sliding track */}
      <div
        className={`flex w-full h-full transition-transform duration-700 ease-out will-change-transform ${
          currentIndex === 0 ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        {HERO_SLIDES.map((slide) => (
          <div key={slide.id} className="w-full h-full shrink-0 relative">
            <ResilientImage
              src={slide.src}
              alt={slide.alt}
              fallbackTitle={slide.fallbackTitle}
              className="w-full h-full object-cover"
            />
          </div>
        ))}
      </div>

      {/* Measured contrast scrims for WCAG AA legibility across both photos */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-t from-[#1E1A17]/88 via-[#1E1A17]/35 to-[#1E1A17]/25 pointer-events-none"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-r from-[#1E1A17]/65 via-[#1E1A17]/20 to-transparent pointer-events-none"
      />

      {/* Foreground Hero Content Overlay */}
      <div className="absolute inset-0 z-10 max-w-7xl mx-auto px-6 lg:px-10 py-10 lg:py-14 flex flex-col justify-end pointer-events-none">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 pointer-events-auto">
          <div key={activeSlide.id} className="max-w-3xl transition-opacity duration-500">
            <p className="text-xs sm:text-sm font-medium text-[#F4F1EA]/85 mb-3 tracking-wide">
              {activeSlide.kicker}
            </p>

            <h1
              className="font-display font-normal text-[#F4F1EA] tracking-tight leading-[1.03] text-balance"
              style={{ fontSize: 'clamp(2.5rem, 5.2vw, 4.75rem)' }}
            >
              {activeSlide.headlineStart}{' '}
              <span className="text-[#F87171]">{activeSlide.headlineAccent}</span>
            </h1>

            <div className="mt-6 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={scrollToBento}
                className="inline-flex items-center gap-2 min-h-[44px] px-6 py-3 text-xs font-medium bg-[#C81E1E] text-white rounded-md hover:bg-[#991B1B] transition-colors duration-200 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                <span>See the Spread</span>
                <ArrowDown className="w-3.5 h-3.5 shrink-0" />
              </button>

              <div className="flex items-center gap-3 bg-[#1E1A17]/60 backdrop-blur-md border border-[#F4F1EA]/20 px-4 py-2 rounded-md">
                <a
                  href="https://www.instagram.com/joy.koreanfriedchicken/"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Instagram Joy Korean Fried Chicken"
                  className="text-[#F4F1EA] hover:text-[#EF4444] transition-colors p-1"
                >
                  <svg
                    viewBox="0 0 24 24"
                    className="w-4 h-4"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
                  </svg>
                </a>

                <span className="w-px h-3.5 bg-[#F4F1EA]/25" aria-hidden="true" />

                <a
                  href="https://www.facebook.com/joykoreanfriedchicken"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Facebook Joy Korean Fried Chicken"
                  className="text-[#F4F1EA] hover:text-[#EF4444] transition-colors p-1"
                >
                  <svg
                    viewBox="0 0 24 24"
                    className="w-4 h-4"
                    fill="currentColor"
                    aria-hidden="true"
                  >
                    <path d="M13.5 22v-8h2.7l.4-3.1h-3.1V8.9c0-.9.3-1.5 1.6-1.5h1.7V4.6c-.3 0-1.3-.1-2.5-.1-2.5 0-4.2 1.5-4.2 4.3v2.1H7.5V14h2.6v8h3.4z" />
                  </svg>
                </a>

                <span className="w-px h-3.5 bg-[#F4F1EA]/25" aria-hidden="true" />

                <a
                  href="https://www.ubereats.com/au/search?q=Joy%20Korean%20Fried%20Chicken%20Enmore"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Uber Eats Joy Korean Fried Chicken"
                  className="text-[#F4F1EA] hover:text-[#EF4444] transition-colors p-1"
                >
                  <svg
                    viewBox="0 0 24 24"
                    className="w-4 h-4"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                    <path d="M8.5 7v4.5a2 2 0 0 0 4 0V7" />
                    <path d="M10.5 7v10" />
                    <path d="M15.5 7v10" />
                    <path d="M15.5 7c1.4 0 2 1.2 2 2.8s-.6 2.7-2 2.7" />
                  </svg>
                </a>
              </div>
            </div>
          </div>

          {/* Modern Slide Controls & Live Progress Bars */}
          <div className="flex items-center justify-between lg:justify-end gap-5 shrink-0 pt-2 lg:pt-0">
            <div className="flex items-center gap-3">
              <span className="font-mono text-xs text-[#F4F1EA]/80 tabular-nums">
                0{currentIndex + 1} / 0{HERO_SLIDES.length}
              </span>

              <div
                role="tablist"
                aria-label="Choose hero slide"
                className="flex items-center gap-2"
              >
                {HERO_SLIDES.map((slide, idx) => {
                  const isActive = idx === currentIndex;
                  return (
                    <button
                      key={slide.id}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      aria-label={`View slide ${idx + 1}: ${slide.caption}`}
                      onClick={() => setCurrentIndex(idx)}
                      className="py-2 cursor-pointer group focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
                    >
                      <span
                        className={`relative block h-[3px] rounded-full overflow-hidden transition-all duration-300 ${
                          isActive
                            ? 'w-12 bg-[#F4F1EA]/30'
                            : 'w-6 bg-[#F4F1EA]/30 group-hover:bg-[#F4F1EA]/65'
                        }`}
                      >
                        {isActive && (
                          <span
                            className={`absolute inset-0 bg-[#EF4444] origin-left transition-transform ease-linear duration-[3500ms] ${
                              progressActive ? 'scale-x-100' : 'scale-x-0'
                            }`}
                          />
                        )}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={goToPrev}
                aria-label="Previous hero slide"
                className="w-11 h-11 rounded-md border border-[#F4F1EA]/25 bg-[#1E1A17]/45 backdrop-blur-sm text-[#F4F1EA] hover:bg-[#C81E1E] hover:border-[#C81E1E] transition-colors inline-flex items-center justify-center cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={goToNext}
                aria-label="Next hero slide"
                className="w-11 h-11 rounded-md border border-[#F4F1EA]/25 bg-[#1E1A17]/45 backdrop-blur-sm text-[#F4F1EA] hover:bg-[#C81E1E] hover:border-[#C81E1E] transition-colors inline-flex items-center justify-center cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
