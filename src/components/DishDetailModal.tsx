import { useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X } from 'lucide-react';
import { MenuDish } from '../data/joyData';
import { ResilientImage } from './ResilientImage';

interface DishDetailModalProps {
  dish: MenuDish | null;
  onClose: () => void;
}

export function DishDetailModal({ dish, onClose }: DishDetailModalProps) {
  useEffect(() => {
    if (!dish) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [dish, onClose]);

  return (
    <AnimatePresence>
      {dish && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={onClose}
          className="fixed inset-0 z-50 bg-[#1E1A17]/65 backdrop-blur-xs flex items-end sm:items-center justify-center p-0 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="dish-detail-modal-title"
        >
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.98 }}
            transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full sm:max-w-xl lg:max-w-4xl max-h-[92dvh] sm:max-h-[88dvh] lg:h-[min(660px,82dvh)] bg-[#F4F1EA] text-[#1E1A17] rounded-t-2xl sm:rounded-2xl border border-[#1E1A17]/15 shadow-2xl flex flex-col lg:flex-row overflow-hidden"
          >
            {/* Always-accessible 44x44 touch close button */}
            <button
              type="button"
              onClick={onClose}
              aria-label="Close details"
              className="absolute top-3 right-3 sm:top-4 sm:right-4 z-20 w-11 h-11 rounded-full bg-[#F4F1EA]/92 backdrop-blur-xs border border-[#1E1A17]/15 flex items-center justify-center text-[#1E1A17] hover:bg-[#C81E1E] hover:text-white transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-[#C81E1E]"
            >
              <X className="w-4 h-4" />
            </button>

            {/* Responsive Image Column (top banner on mobile/tablet, full-height left panel on desktop) */}
            <div className="h-52 sm:h-64 lg:h-full lg:w-[44%] shrink-0 bg-[#EAE5DC] overflow-hidden border-b lg:border-b-0 lg:border-r border-[#1E1A17]/10">
              <ResilientImage
                src={dish.image}
                alt={dish.name}
                className="w-full h-full object-cover"
              />
            </div>

            {/* Independently Scrollable Content Column */}
            <div className="flex-1 min-h-0 lg:h-full overflow-y-auto overscroll-contain p-5 sm:p-7 lg:p-8 lg:pr-14 space-y-5">
              <div className="pr-10 lg:pr-0">
                <p className="text-xs font-medium text-[#C81E1E] mb-1.5">
                  {dish.categoryLabel}
                </p>
                <h3
                  id="dish-detail-modal-title"
                  className="font-display text-xl sm:text-2xl lg:text-3xl text-[#1E1A17] tracking-tight leading-snug"
                >
                  {dish.name}
                </h3>
                {dish.subtitle && (
                  <p className="mt-1.5 text-xs text-[#6B6258] leading-relaxed">
                    {dish.subtitle}
                  </p>
                )}
              </div>

              <p className="text-sm sm:text-base leading-relaxed text-[#1E1A17]/85">
                {dish.description}
              </p>

              {/* In-store price breakdown */}
              {(dish.priceNote || (dish.prices && dish.prices.length > 0)) && (
                <div className="pt-4 border-t border-[#1E1A17]/10 space-y-3">
                  {dish.priceNote && (
                    <p className="text-xs font-medium text-[#6B6258]">{dish.priceNote}</p>
                  )}
                  {dish.prices && dish.prices.length > 0 && (
                    <div className="divide-y divide-[#1E1A17]/8 bg-[#EAE5DC]/65 rounded-xl border border-[#1E1A17]/10 px-3.5 sm:px-4">
                      {dish.prices.map((row) => (
                        <div
                          key={row.label}
                          className="py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-1 sm:gap-4"
                        >
                          <span className="text-xs sm:text-sm font-medium text-[#1E1A17]">
                            {row.label}
                          </span>
                          <div className="flex flex-wrap items-baseline gap-x-2 gap-y-0.5 shrink-0">
                            <span className="font-mono text-sm font-medium text-[#C81E1E] tabular-nums">
                              {row.price}
                            </span>
                            {row.comparison && (
                              <span className="text-[11px] text-[#6B6258] tabular-nums">
                                ({row.comparison})
                              </span>
                            )}
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )}

              {/* Package contents or 5 sauce variants */}
              {dish.subItems && dish.subItems.length > 0 && (
                <div className="pt-4 border-t border-[#1E1A17]/10 space-y-3 pb-2">
                  {dish.subItemsHeading && (
                    <p className="text-xs font-medium text-[#6B6258]">
                      {dish.subItemsHeading}
                    </p>
                  )}
                  <div className="space-y-2.5">
                    {dish.subItems.map((item) => (
                      <div
                        key={item.title}
                        className="p-3.5 rounded-xl bg-[#EAE5DC]/65 border border-[#1E1A17]/10"
                      >
                        <p className="text-xs sm:text-sm font-semibold text-[#1E1A17]">
                          {item.title}
                        </p>
                        <p className="mt-1 text-xs sm:text-sm leading-relaxed text-[#6B6258]">
                          {item.detail}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
