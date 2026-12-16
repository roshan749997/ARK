import { useState } from 'react';
import { motion, AnimatePresence, LayoutGroup } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { Reveal } from '../motion/Reveal';
import { MaskedTextReveal, EASE_EDITORIAL } from '../motion/MotionPrimitives';
import { INDUSTRIES_CONTENT } from '../../data/homeContent';

export function Industries() {
  const [expanded, setExpanded] = useState(false);
  const [hoveredIdx, setHoveredIdx] = useState(0);

  const visibleSectors = expanded
    ? INDUSTRIES_CONTENT.sectors
    : INDUSTRIES_CONTENT.sectors.slice(0, 5);

  const activeSector = INDUSTRIES_CONTENT.sectors[hoveredIdx] ?? INDUSTRIES_CONTENT.sectors[0];

  return (
    <section id="industries" className="py-20 md:py-32">
      <div className="max-w-[1440px] mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Sticky Editorial Intro + Live Sector Preview */}
          <div className="lg:col-span-5 lg:sticky lg:top-28 space-y-8">
            <div className="space-y-5">
              <Reveal>
                <span className="text-xs uppercase tracking-[0.22em] text-[#C70B3E] font-medium block mb-4">
                  {INDUSTRIES_CONTENT.eyebrow}
                </span>
              </Reveal>
              <MaskedTextReveal>
                <h2 className="font-serif text-4xl sm:text-5xl md:text-[3.4rem] leading-[1.04] text-[#191A1A]">
                  {INDUSTRIES_CONTENT.headline}
                </h2>
              </MaskedTextReveal>
              <Reveal delay={0.1}>
                <p className="text-base md:text-lg text-[#6C6C68] leading-relaxed">
                  {INDUSTRIES_CONTENT.description}
                </p>
              </Reveal>
              <Reveal delay={0.15}>
                <span className="inline-block px-4 py-1.5 rounded-full bg-[#E9E7E1] text-xs font-medium text-[#191A1A]/80">
                  {INDUSTRIES_CONTENT.badge}
                </span>
              </Reveal>
            </div>

            {/* Live Sector Visual Preview (Desktop sticky + Mobile featured card) */}
            <div>
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeSector.name}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.35, ease: EASE_EDITORIAL }}
                  className="relative aspect-[16/10] rounded-2xl overflow-hidden bg-[#E9E7E1]"
                >
                  <motion.img
                    initial={{ scale: 1.06 }}
                    animate={{ scale: 1 }}
                    transition={{ duration: 0.55, ease: EASE_EDITORIAL }}
                    src={activeSector.image}
                    alt={activeSector.name}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#191A1A]/60 via-transparent to-transparent" />
                  <p className="absolute bottom-4 left-5 right-5 text-xs uppercase tracking-[0.18em] text-[#FCFBF8]/95 font-medium">
                    {activeSector.name}
                  </p>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>

          {/* Right Interactive Sector List with LayoutGroup Active Indicator */}
          <div className="lg:col-span-7">
            <LayoutGroup id="industries-selector">
              <div className="divide-y divide-[#191A1A]/15 border-y border-[#191A1A]/15">
                {visibleSectors.map((sector, idx) => {
                  const isSelected = idx === hoveredIdx;
                  return (
                    <Reveal key={sector.name} delay={idx * 0.04} className="relative py-4 md:py-6 group">
                      {isSelected && (
                        <motion.div
                          layoutId="industry-active-bar"
                          transition={{ type: 'spring', stiffness: 320, damping: 32 }}
                          className="absolute left-0 top-3 bottom-3 w-[3px] rounded-full bg-[#C70B3E]"
                        />
                      )}
                      <motion.button
                        type="button"
                        onMouseEnter={() => setHoveredIdx(idx)}
                        onFocus={() => setHoveredIdx(idx)}
                        onClick={() => setHoveredIdx(idx)}
                        whileHover={{ x: 6 }}
                        whileTap={{ scale: 0.99 }}
                        transition={{ type: 'spring', stiffness: 320, damping: 28 }}
                        className="w-full text-left pl-4 flex items-start justify-between gap-4"
                      >
                      <div className="space-y-1.5">
                        <h3
                          className={`font-serif text-2xl md:text-3xl transition-colors ${
                            isSelected ? 'text-[#C70B3E]' : 'text-[#191A1A] group-hover:text-[#C70B3E]'
                          }`}
                        >
                          {sector.name}
                        </h3>
                        <p
                          className={`text-sm md:text-base text-[#6C6C68] leading-relaxed ${
                            isSelected ? 'block' : 'hidden md:block'
                          }`}
                        >
                          {sector.question}
                        </p>
                      </div>
                      <ArrowUpRight
                        className={`w-5 h-5 shrink-0 transition-transform duration-300 mt-1 ${
                          isSelected
                            ? 'text-[#C70B3E] translate-x-0.5 -translate-y-0.5'
                            : 'text-[#6C6C68] group-hover:text-[#C70B3E]'
                        }`}
                      />
                    </motion.button>
                  </Reveal>
                );
              })}
              </div>
            </LayoutGroup>

            <div className="mt-8">
              <button
                type="button"
                onClick={() => setExpanded(!expanded)}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full border border-[#191A1A]/20 text-sm font-medium text-[#191A1A] hover:border-[#191A1A] transition-colors"
              >
                <span>{expanded ? 'Show fewer sectors' : 'View all industries'}</span>
                <ArrowUpRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
