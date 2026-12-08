import { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowUpRight, ArrowRight } from 'lucide-react';
import { IMAGES, MENU_DISHES, MenuDish } from '../data/joyData';
import { ResilientImage } from './ResilientImage';
import { DishDetailModal } from './DishDetailModal';

interface BentoShowcaseSectionProps {
  onOpenMenu?: () => void;
}

export function BentoShowcaseSection({ onOpenMenu }: BentoShowcaseSectionProps) {
  const [inspectedDish, setInspectedDish] = useState<MenuDish | null>(null);

  const openMenuDishById = (id: string) => {
    const found = MENU_DISHES.find((d) => d.id === id);
    if (found) setInspectedDish(found);
  };

  return (
    <section id="bento" className="bg-[#F4F1EA] py-8 lg:py-12">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        {/* Compact section title */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-wrap items-baseline justify-between gap-4 mb-5"
        >
          <div className="flex flex-wrap items-baseline gap-x-4 gap-y-1">
            <h2 className="font-display text-2xl lg:text-3xl text-[#1E1A17] tracking-tight">
              Fresh From the Fryer
            </h2>
            <span className="font-mono text-xs text-[#6B6258]">
              Tap any photo for counter prices &amp; details
            </span>
          </div>

          {onOpenMenu && (
            <button
              type="button"
              onClick={onOpenMenu}
              className="inline-flex items-center gap-1.5 text-xs font-medium text-[#C81E1E] hover:text-[#991B1B] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span>See Full Counter Menu</span>
              <ArrowRight className="w-3.5 h-3.5 shrink-0" />
            </button>
          )}
        </motion.div>
      </div>

      {/* Full-Width Edge-to-Edge 12-Column Bento Grid (gap-0, all interactive detail cards live here) */}
      <div className="w-full grid grid-cols-1 md:grid-cols-6 lg:grid-cols-12 gap-0 overflow-hidden border-y border-[#1E1A17]/15 bg-[#EAE5DC]">
          {/* BENTO 1: Signature Bottled Sauces Photo (7 cols) */}
          <motion.button
            type="button"
            aria-label="Details for Signature House-Made Sauces"
            onClick={() => openMenuDishById('signature-sauces')}
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="md:col-span-6 lg:col-span-7 h-[280px] sm:h-[360px] lg:h-[400px] overflow-hidden bg-[#1E1A17] relative group cursor-pointer focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-[#C81E1E]"
          >
            <ResilientImage
              src={IMAGES.sauces}
              alt="Five bottles of Joy house-made sauces"
              fallbackTitle="Signature House-Made Sauces"
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.04]"
            />
            <div className="absolute inset-0 bg-[#1E1A17]/0 group-hover:bg-[#1E1A17]/45 transition-colors duration-300 flex items-end p-5">
              <div className="opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-200 flex items-center justify-between w-full text-white text-left">
                <div>
                  <p className="font-display text-xl leading-tight">House-Made Sauces</p>
                  <p className="text-xs text-white/80">5 Enmore Kitchen Flavours</p>
                </div>
                <ArrowUpRight className="w-4 h-4 shrink-0" />
              </div>
            </div>
          </motion.button>

          {/* BENTO 2: Modern Crimson Red Craft Trio Tile (5 cols) */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.5, delay: 0.06, ease: [0.16, 1, 0.3, 1] }}
            className="md:col-span-6 lg:col-span-5 min-h-[260px] lg:h-[400px] bg-[#C81E1E] text-white lg:border-l lg:border-[#1E1A17]/10 p-6 sm:p-8 lg:p-10 flex flex-col justify-between gap-6"
          >
            <div className="flex items-center justify-between gap-2 text-xs text-white/80">
              <span>How We Cook</span>
              <span>Chippendale → Enmore</span>
            </div>

            <div>
              <p className="font-display text-2xl sm:text-3xl leading-snug text-white">
                Marinated for days, triple-fried for that shatter-crisp crunch.
              </p>
            </div>

            <div className="grid grid-cols-3 gap-3 sm:gap-4 pt-4 border-t border-white/20">
              <div>
                <p className="font-display text-xl sm:text-2xl lg:text-3xl tabular-nums">3 Days</p>
                <p className="text-[11px] text-white/85 mt-1 leading-snug">In-House Marinade</p>
              </div>
              <div>
                <p className="font-display text-xl sm:text-2xl lg:text-3xl tabular-nums">3x</p>
                <p className="text-[11px] text-white/85 mt-1 leading-snug">Triple-Fried</p>
              </div>
              <div>
                <p className="font-display text-xl sm:text-2xl lg:text-3xl tabular-nums">05</p>
                <p className="text-[11px] text-white/85 mt-1 leading-snug">House Sauces</p>
              </div>
            </div>
          </motion.div>

          {/* BENTO 3: Boneless Chicken — Maple Chilli Glaze (4 cols) */}
          <motion.button
            type="button"
            aria-label="Details for Boneless Chicken Maple Chilli"
            onClick={() => openMenuDishById('boneless-original')}
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="md:col-span-2 lg:col-span-4 h-[280px] sm:h-[320px] relative overflow-hidden group cursor-pointer focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-[#C81E1E]"
          >
            <ResilientImage
              src={IMAGES.bonelessGlaze}
              alt="Boneless Chicken glazed in Maple Chilli with Szechuan peppercorns"
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.05]"
            />
            <div className="absolute inset-0 bg-[#1E1A17]/0 group-hover:bg-[#1E1A17]/45 transition-colors duration-300 flex items-end p-5">
              <div className="opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-200 flex items-center justify-between w-full text-white text-left">
                <div>
                  <p className="font-display text-lg leading-tight">Boneless Maple Chilli</p>
                  <p className="text-[11px] text-white/80">220g (5–6 pcs) · From $16.50 AUD</p>
                </div>
                <ArrowUpRight className="w-4 h-4 shrink-0" />
              </div>
            </div>
          </motion.button>

          {/* BENTO 4: Joy × The Grifter Brewing Co. Combo (4 cols) */}
          <motion.button
            type="button"
            aria-label="Details for Joy Fried Chicken and The Grifter Brewing Co. pairing"
            onClick={() => openMenuDishById('grifter-beer-combo')}
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, delay: 0.05, ease: [0.16, 1, 0.3, 1] }}
            className="md:col-span-2 lg:col-span-4 h-[280px] sm:h-[320px] relative overflow-hidden group cursor-pointer focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-[#C81E1E]"
          >
            <ResilientImage
              src={IMAGES.grifterBeerCombo}
              alt="The Grifter Brewing Co. Pale Ale and Serpent's Kiss cans paired with Joy Korean Fried Chicken trays"
              fallbackTitle="Joy × The Grifter"
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.05]"
            />
            <div className="absolute inset-0 bg-[#1E1A17]/0 group-hover:bg-[#1E1A17]/45 transition-colors duration-300 flex items-end p-5">
              <div className="opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-200 flex items-center justify-between w-full text-white text-left">
                <div>
                  <p className="font-display text-lg leading-tight">Joy × The Grifter</p>
                  <p className="text-[11px] text-white/80">Chilled Craft Tins &amp; Fried Chicken</p>
                </div>
                <ArrowUpRight className="w-4 h-4 shrink-0" />
              </div>
            </div>
          </motion.button>

          {/* BENTO 5: Kook Soon Dang Draft Makgeolli (4 cols) */}
          <motion.button
            type="button"
            aria-label="Details for Kook Soon Dang Draft Makgeolli 750ml"
            onClick={() => openMenuDishById('makgeolli-pairing')}
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="md:col-span-2 lg:col-span-4 h-[280px] sm:h-[320px] relative overflow-hidden group cursor-pointer focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-[#C81E1E]"
          >
            <ResilientImage
              src={IMAGES.makgeolli}
              alt="Kook Soon Dang Draft Makgeolli 750ml bottles"
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.05]"
            />
            <div className="absolute inset-0 bg-[#1E1A17]/0 group-hover:bg-[#1E1A17]/45 transition-colors duration-300 flex items-end p-5">
              <div className="opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-200 flex items-center justify-between w-full text-white text-left">
                <div>
                  <p className="font-display text-lg leading-tight">Draft Makgeolli (750ml)</p>
                  <p className="text-[11px] text-white/80">Chilled Korean Rice Wine</p>
                </div>
                <ArrowUpRight className="w-4 h-4 shrink-0" />
              </div>
            </div>
          </motion.button>

          {/* BENTO 6: Crispy Crust Boneless & Sharing Packs (6 cols on lg, 3 on md) */}
          <motion.button
            type="button"
            aria-label="Details for Crispy Crust Boneless and Sharing Packs"
            onClick={() => openMenuDishById('family-party-pack')}
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, delay: 0.04, ease: [0.16, 1, 0.3, 1] }}
            className="md:col-span-3 lg:col-span-6 h-[280px] sm:h-[320px] relative overflow-hidden group cursor-pointer focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-[#C81E1E]"
          >
            <ResilientImage
              src={IMAGES.crispyBox}
              alt="Crispy Crust Boneless chicken with golden chips, house slaw, and pickled radish"
              fallbackTitle="Crispy Crust Boneless"
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.04]"
            />
            <div className="absolute inset-0 bg-[#1E1A17]/0 group-hover:bg-[#1E1A17]/45 transition-colors duration-300 flex items-end p-5">
              <div className="opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-200 flex items-center justify-between w-full text-white text-left">
                <div>
                  <p className="font-display text-lg leading-tight">Crispy Crust Boneless</p>
                  <p className="text-[11px] text-white/80">#1 Favourite · $16.50 AUD</p>
                </div>
                <ArrowUpRight className="w-4 h-4 shrink-0" />
              </div>
            </div>
          </motion.button>

          {/* BENTO 7: Sweet & Spicy Bone-In Photo (6 cols on lg, 3 on md) */}
          <motion.button
            type="button"
            aria-label="Details for Sweet and Spicy Bone-In Chicken"
            onClick={() => openMenuDishById('summer-sunday')}
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="md:col-span-3 lg:col-span-6 h-[280px] sm:h-[320px] relative overflow-hidden group cursor-pointer focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-[#C81E1E]"
          >
            <ResilientImage
              src={IMAGES.sweetSpicyBoneIn}
              alt="Sweet and Spicy Bone-In Korean Fried Chicken with sesame seeds"
              fallbackTitle="Sweet & Spicy Bone-In"
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.05]"
            />
            <div className="absolute inset-0 bg-[#1E1A17]/0 group-hover:bg-[#1E1A17]/45 transition-colors duration-300 flex items-end p-5">
              <div className="opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-200 flex items-center justify-between w-full text-white text-left">
                <div>
                  <p className="font-display text-lg leading-tight">Sweet &amp; Spicy Bone-In</p>
                  <p className="text-[11px] text-white/80">Best Seller · $6.50 / pc</p>
                </div>
                <ArrowUpRight className="w-4 h-4 shrink-0" />
              </div>
            </div>
          </motion.button>
      </div>

      <DishDetailModal dish={inspectedDish} onClose={() => setInspectedDish(null)} />
    </section>
  );
}
