import { useEffect, useRef } from 'react';

const JOY_WORDS = ['JOY', '•', 'KOREAN FRIED CHICKEN', '•', '212 ENMORE RD', '•', 'SYDNEY', '•'];

export function HorizontalJoyMarquee() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    let animationFrameId: number;
    let scrollPos = 0;
    const speed = 1.2; // pixels per frame

    const step = () => {
      scrollPos += speed;
      const firstSetWidth = el.scrollWidth / 2;
      if (scrollPos >= firstSetWidth) {
        scrollPos -= firstSetWidth;
      }
      el.style.transform = `translate3d(-${scrollPos}px, 0, 0)`;
      animationFrameId = requestAnimationFrame(step);
    };

    animationFrameId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(animationFrameId);
  }, []);

  return (
    <div
      aria-hidden="true"
      className="w-full bg-[#C81E1E] text-white py-3.5 sm:py-4 overflow-hidden select-none pointer-events-none border-y border-[#1E1A17]/15 relative z-20 shadow-sm"
    >
      <div ref={containerRef} className="flex items-center whitespace-nowrap will-change-transform">
        {/* Render 4 duplicates to guarantee seamless infinite wrapping without any gap */}
        {[0, 1, 2, 3].map((setIdx) => (
          <div key={`marquee-set-${setIdx}`} className="flex items-center shrink-0">
            {JOY_WORDS.map((word, idx) => (
              <span
                key={`word-${setIdx}-${idx}`}
                className={`font-display font-bold uppercase tracking-[0.18em] text-sm sm:text-base md:text-lg px-4 sm:px-6 ${
                  word === '•' ? 'text-white/60 text-xs' : 'text-white'
                }`}
              >
                {word}
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
