import { useState } from 'react';
import { motion } from 'motion/react';
import { MapPin, Check, Copy } from 'lucide-react';
import { OPENING_HOURS } from '../data/joyData';

const FULL_ADDRESS = '212 Enmore Road, Enmore NSW 2042, Sydney';

export function VisitSection() {
  const jsDay = new Date().getDay();
  const initialIndex = jsDay === 0 ? 6 : jsDay - 1;
  const [selectedDayIdx, setSelectedDayIdx] = useState<number>(initialIndex);
  const [copied, setCopied] = useState(false);

  const selectedDay = OPENING_HOURS[selectedDayIdx];

  const handleCopyAddress = async () => {
    try {
      await navigator.clipboard.writeText(FULL_ADDRESS);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    }
  };

  return (
    <section id="lokasi" className="bg-[#F4F1EA] py-8 lg:py-12">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-0 rounded-2xl overflow-hidden border border-[#1E1A17]/15">
          {/* Bento Tile: Address */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 bg-[#EAE5DC] p-6 sm:p-8 flex flex-col justify-between gap-6"
          >
            <div>
              <p className="text-xs font-medium text-[#6B6258] mb-2">Drop By &amp; Say Hi</p>
              <h2 className="font-display text-2xl sm:text-3xl text-[#1E1A17] tracking-tight">
                212 Enmore Road, Sydney
              </h2>
            </div>

            <div className="flex items-center justify-between gap-4 pt-4 border-t border-[#1E1A17]/10">
              <div className="flex items-center gap-2 text-xs text-[#6B6258]">
                <MapPin className="w-4 h-4 text-[#C81E1E] shrink-0" />
                <span>Enmore NSW 2042</span>
              </div>

              <button
                type="button"
                onClick={handleCopyAddress}
                className="inline-flex items-center gap-2 px-4 py-2 text-xs font-medium bg-[#1E1A17] text-[#F4F1EA] rounded-md hover:bg-[#C81E1E] transition-colors cursor-pointer whitespace-nowrap shrink-0"
              >
                {copied ? (
                  <>
                    <Check className="w-3.5 h-3.5" />
                    <span>Copied!</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" />
                    <span>Copy Address</span>
                  </>
                )}
              </button>
            </div>
          </motion.div>

          {/* Bento Tile: Compact Hours */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.45, delay: 0.06, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7 bg-[#1E1A17] text-[#F4F1EA] p-6 sm:p-8 flex flex-col justify-between gap-6"
          >
            <div className="flex flex-wrap items-baseline justify-between gap-3">
              <div>
                <p className="text-xs text-[#D9D1C3]/70 mb-1">Opening Hours</p>
                <h3 className="font-display text-2xl text-[#F4F1EA]">
                  {selectedDay.day} · {selectedDay.hours}
                </h3>
              </div>
              <span className="font-mono text-xs text-[#F28B82]">
                {selectedDay.serviceNote}
              </span>
            </div>

            <div
              role="tablist"
              aria-label="Select day of the week"
              className="grid grid-cols-7 gap-1 sm:gap-1.5"
            >
              {OPENING_HOURS.map((item, idx) => {
                const isSelected = idx === selectedDayIdx;
                return (
                  <button
                    key={item.day}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => setSelectedDayIdx(idx)}
                    className={`py-2.5 text-[11px] sm:text-xs font-medium rounded-md transition-colors cursor-pointer ${
                      isSelected
                        ? 'bg-[#C81E1E] text-white'
                        : 'bg-[#2A2420] text-[#D9D1C3] hover:text-[#F4F1EA]'
                    }`}
                  >
                    {item.short}
                  </button>
                );
              })}
            </div>
          </motion.div>

          {/* Bento Tile: Embedded Google Maps */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-12 border-t border-[#1E1A17]/15 bg-[#EAE5DC] h-[300px] sm:h-[360px] lg:h-[400px]"
          >
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3311.618616359845!2d151.16875047570986!3d-33.89947487321499!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x6b12b1fb4a93e385%3A0xde7e14ca3e3f5431!2sJoy%20Korean%20Fried%20Chicken!5e0!3m2!1sid!2sid!4v1796732471928!5m2!1sid!2sid"
              title="Joy Korean Fried Chicken on Google Maps"
              className="w-full h-full border-0 block"
              allowFullScreen
              loading="lazy"
              referrerPolicy="strict-origin-when-cross-origin"
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
