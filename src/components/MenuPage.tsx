import { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { FULL_MENU_CATEGORIES, FullMenuCategory } from '../data/joyData';

interface MenuPageProps {
  onBackHome: () => void;
  onGoToInquiry: () => void;
}

const FILTER_TABS = [
  { id: 'all', label: 'All Menu' },
  { id: 'chicken', label: 'Chicken (Bone-In)' },
  { id: 'burger', label: 'Burger' },
  { id: 'boneless', label: 'Boneless' },
  { id: 'joy-box', label: 'Joy Box' },
  { id: 'something-else', label: 'Sides & Sauces' },
  { id: 'thirsty', label: 'Drinks' },
];

export function MenuPage({ onBackHome, onGoToInquiry }: MenuPageProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');

  const visibleCategories: FullMenuCategory[] =
    selectedCategory === 'all'
      ? FULL_MENU_CATEGORIES
      : FULL_MENU_CATEGORIES.filter((cat) => cat.id === selectedCategory);

  return (
    <section className="bg-[#F4F1EA] pt-10 pb-16 lg:pt-14 lg:pb-20">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        {/* Top Bar & Page Title */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8 lg:mb-10">
          <div>
            <button
              type="button"
              onClick={onBackHome}
              className="inline-flex items-center gap-2 text-xs font-medium text-[#6B6258] hover:text-[#C81E1E] transition-colors mb-4 cursor-pointer"
            >
              <ArrowLeft className="w-3.5 h-3.5 shrink-0" />
              <span>Back to Home</span>
            </button>

            <h1
              className="font-display font-normal text-[#1E1A17] tracking-tight leading-[1.05] text-balance"
              style={{ fontSize: 'clamp(2.25rem, 4vw, 3.6rem)' }}
            >
              In-Store <span className="text-[#C81E1E]">Counter Menu</span>
            </h1>

            <p className="mt-3 text-sm text-[#6B6258] max-w-2xl leading-relaxed">
              212 Enmore Rd · Marinated for 3 days in-house and triple-fried fresh to
              order. All prices listed in AUD for dine-in and counter takeaway.
            </p>
          </div>

          <button
            type="button"
            onClick={onGoToInquiry}
            className="inline-flex items-center justify-center gap-2 min-h-[44px] px-5 py-2.5 text-xs font-medium bg-[#C81E1E] text-white rounded-md hover:bg-[#991B1B] transition-colors whitespace-nowrap shrink-0 self-start lg:self-end cursor-pointer"
          >
            <span>Group &amp; Catering Inquiry</span>
            <ArrowRight className="w-3.5 h-3.5 shrink-0" />
          </button>
        </div>

        {/* Interactive Category Filter Controls */}
        <div
          role="tablist"
          aria-label="Filter menu categories"
          className="flex flex-wrap items-center gap-1.5 p-1.5 bg-[#EAE5DC] border border-[#1E1A17]/12 rounded-xl mb-8"
        >
          {FILTER_TABS.map((tab) => {
            const isActive = selectedCategory === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setSelectedCategory(tab.id)}
                className={`px-3.5 py-2 text-xs font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  isActive
                    ? 'bg-[#1E1A17] text-[#F4F1EA]'
                    : 'text-[#6B6258] hover:text-[#1E1A17] hover:bg-[#F4F1EA]/60'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Menu Category Cards Grid */}
        <div
          className={`grid gap-6 ${
            visibleCategories.length === 1
              ? 'grid-cols-1 max-w-3xl'
              : 'grid-cols-1 lg:grid-cols-2'
          }`}
        >
          {visibleCategories.map((category, idx) => (
            <motion.article
              key={category.id}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35, delay: idx * 0.04, ease: [0.16, 1, 0.3, 1] }}
              className="rounded-2xl overflow-hidden border border-[#1E1A17]/15 bg-[#EAE5DC] flex flex-col justify-between"
            >
              <div>
                {/* Category Header Band */}
                <div className="bg-[#1E1A17] text-[#F4F1EA] p-6 sm:p-7">
                  <div className="flex items-baseline justify-between gap-4">
                    <div className="flex items-baseline gap-2.5">
                      <span className="font-mono text-xs text-[#F28B82] tabular-nums">
                        {category.index}.
                      </span>
                      <h2 className="font-display text-2xl text-[#F4F1EA] tracking-tight">
                        {category.title}
                      </h2>
                    </div>

                    {category.subtitle && (
                      <span className="text-xs text-[#D9D1C3]/75 whitespace-nowrap">
                        {category.subtitle}
                      </span>
                    )}
                    {category.unitLabel && (
                      <span className="font-mono text-xs text-[#D9D1C3]/75 whitespace-nowrap">
                        {category.unitLabel}
                      </span>
                    )}
                  </div>

                  {category.description && (
                    <p className="mt-2.5 text-sm text-[#D9D1C3] leading-relaxed">
                      {category.description}
                    </p>
                  )}

                  {category.addOn && (
                    <p className="mt-3 pt-3 border-t border-[#F4F1EA]/12 text-xs text-[#F28B82] font-medium">
                      Add-on · {category.addOn}
                    </p>
                  )}
                </div>

                {/* Price List Groups */}
                <div className="p-6 sm:p-7 space-y-6">
                  {category.groups.map((group, groupIdx) => (
                    <div key={group.groupTitle ?? `group-${groupIdx}`}>
                      {group.groupTitle && (
                        <h3 className="font-mono text-xs font-medium text-[#6B6258] pb-2 mb-1 border-b border-[#1E1A17]/15">
                          {group.groupTitle}
                        </h3>
                      )}

                      <ul className="divide-y divide-[#1E1A17]/10">
                        {group.items.map((item) => (
                          <li
                            key={item.name}
                            className="py-3 first:pt-1 last:pb-1 flex items-baseline justify-between gap-4"
                          >
                            <div className="min-w-0">
                              <div className="flex flex-wrap items-baseline gap-x-2">
                                <span className="text-sm font-medium text-[#1E1A17]">
                                  {item.name}
                                </span>
                                {item.dietary && (
                                  <span className="text-xs font-medium text-[#5C6346]">
                                    {item.dietary}
                                  </span>
                                )}
                              </div>
                              {item.note && (
                                <p className="text-xs text-[#6B6258] mt-0.5 leading-snug">
                                  {item.note}
                                </p>
                              )}
                            </div>

                            <span className="font-mono text-sm font-medium text-[#1E1A17] tabular-nums whitespace-nowrap shrink-0">
                              {item.price}
                            </span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>

              {category.footnote && (
                <div className="px-6 sm:px-7 py-4 bg-[#F4F1EA]/70 border-t border-[#1E1A17]/10 text-xs text-[#6B6258]">
                  {category.footnote}
                </div>
              )}
            </motion.article>
          ))}
        </div>

        {/* Bottom Group Order Callout */}
        <div className="mt-10 rounded-2xl border border-[#1E1A17]/15 bg-[#EAE5DC] p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-5">
          <div>
            <h2 className="font-display text-xl sm:text-2xl text-[#1E1A17]">
              Ordering for a crew or planning a party?
            </h2>
            <p className="mt-1 text-sm text-[#6B6258]">
              Send us an inquiry for Party Packs, Catering (up to 120 guests), or bulk sauces.
            </p>
          </div>

          <button
            type="button"
            onClick={onGoToInquiry}
            className="inline-flex items-center justify-center gap-2 min-h-[44px] px-5 py-2.5 text-xs font-medium bg-[#1E1A17] text-[#F4F1EA] rounded-md hover:bg-[#C81E1E] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <span>Send Catering Inquiry</span>
            <ArrowRight className="w-3.5 h-3.5 shrink-0" />
          </button>
        </div>
      </div>
    </section>
  );
}
