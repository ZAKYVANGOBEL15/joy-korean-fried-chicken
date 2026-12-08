import type { PageView } from '../App';

interface FooterProps {
  onNavigate: (page: PageView, sectionId?: string) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  return (
    <footer className="bg-[#1E1A17] text-[#D9D1C3] border-t border-[#F4F1EA]/10 py-10">
      <div className="max-w-7xl mx-auto px-6 lg:px-10 flex flex-col gap-8">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            <span className="font-display text-xl font-semibold tracking-tight text-[#EF4444]">
              JOY
            </span>
            <span className="text-xs text-[#D9D1C3]/65">
              212 Enmore Rd, Sydney
            </span>
          </div>

          <nav aria-label="Footer navigation" className="flex flex-wrap items-center gap-6 text-xs">
            <button
              type="button"
              onClick={() => onNavigate('home', 'beranda')}
              className="hover:text-[#F4F1EA] transition-colors cursor-pointer"
            >
              Home
            </button>
            <button
              type="button"
              onClick={() => onNavigate('menu')}
              className="hover:text-[#F4F1EA] transition-colors cursor-pointer"
            >
              Menu
            </button>
            <button
              type="button"
              onClick={() => onNavigate('home', 'bento')}
              className="hover:text-[#F4F1EA] transition-colors cursor-pointer"
            >
              The Spread
            </button>
            <button
              type="button"
              onClick={() => onNavigate('home', 'inquiry')}
              className="hover:text-[#F4F1EA] transition-colors cursor-pointer"
            >
              Inquiries
            </button>
            <button
              type="button"
              onClick={() => onNavigate('home', 'lokasi')}
              className="hover:text-[#F4F1EA] transition-colors cursor-pointer"
            >
              Visit Us
            </button>
          </nav>

          {/* Social Links with Brand Logos */}
          <div className="flex items-center gap-4">
            <a
              href="https://www.instagram.com/joy.koreanfriedchicken/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram Joy Korean Fried Chicken"
              className="inline-flex items-center gap-2 text-xs text-[#D9D1C3] hover:text-[#EF4444] transition-colors"
            >
              <svg
                viewBox="0 0 24 24"
                className="w-4 h-4 shrink-0"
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
              <span>Instagram</span>
            </a>

            <a
              href="https://www.facebook.com/joykoreanfriedchicken"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Facebook Joy Korean Fried Chicken"
              className="inline-flex items-center gap-2 text-xs text-[#D9D1C3] hover:text-[#EF4444] transition-colors"
            >
              <svg
                viewBox="0 0 24 24"
                className="w-4 h-4 shrink-0"
                fill="currentColor"
                aria-hidden="true"
              >
                <path d="M13.5 22v-8h2.7l.4-3.1h-3.1V8.9c0-.9.3-1.5 1.6-1.5h1.7V4.6c-.3 0-1.3-.1-2.5-.1-2.5 0-4.2 1.5-4.2 4.3v2.1H7.5V14h2.6v8h3.4z" />
              </svg>
              <span>Facebook</span>
            </a>

            <a
              href="https://www.ubereats.com/au/search?q=Joy%20Korean%20Fried%20Chicken%20Enmore"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Uber Eats Joy Korean Fried Chicken"
              className="inline-flex items-center gap-2 text-xs text-[#D9D1C3] hover:text-[#EF4444] transition-colors"
            >
              <svg
                viewBox="0 0 24 24"
                className="w-4 h-4 shrink-0"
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
              <span>Uber Eats</span>
            </a>
          </div>
        </div>

        <div className="pt-6 border-t border-[#F4F1EA]/10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 text-xs text-[#D9D1C3]/55">
          <p>© {new Date().getFullYear()} Joy Korean Fried Chicken</p>
          <p>Enmore NSW 2042 · Australia</p>
        </div>
      </div>
    </footer>
  );
}
