import { useRef, useState } from 'react';
import { motion, AnimatePresence, LayoutGroup } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { EASE_EDITORIAL, MaskedLineReveal } from '../motion/MotionPrimitives';
import { INDUSTRIES_CONTENT } from '../../data/homeContent';

export function Industries() {
  const [expanded, setExpanded] = useState(false);
  const [hoveredIdx, setHoveredIdx] = useState(0);
  const prevIdxRef = useRef(0);

  const direction = hoveredIdx >= prevIdxRef.current ? 1 : -1;
  const selectSector = (idx: number) => {
    prevIdxRef.current = hoveredIdx;
    setHoveredIdx(idx);
  };

  const visibleSectors = expanded
    ? INDUSTRIES_CONTENT.sectors
    : INDUSTRIES_CONTENT.sectors.slice(0, 5);

  const activeSector = INDUSTRIES_CONTENT.sectors[hoveredIdx] ?? INDUSTRIES_CONTENT.sectors[0];

  return (
    <section id="industries" className="py-20 md:py-32 bg-[#FCFBF8]">
      <div className="max-w-[1440px] mx-auto px-5 sm:px-6 md:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Sticky Editorial Intro + Direction-Aware Live Sector Preview */}
          <div className="lg:col-span-5 lg:sticky lg:top-28 space-y-8">
            <div className="space-y-5">
              <span className="text-xs uppercase tracking-[0.22em] text-[#C70B3E] font-medium block">
                {INDUSTRIES_CONTENT.eyebrow}
              </span>
              <MaskedLineReveal>
                <h2 className="font-serif text-4xl sm:text-5xl md:text-[3.4rem] leading-[1.04] text-[#191A1A]">
                  {INDUSTRIES_CONTENT.headline}
                </h2>
              </MaskedLineReveal>
              <p className="text-base md:text-lg text-[#6C6C68] leading-relaxed">
                {INDUSTRIES_CONTENT.description}
              </p>
              <span className="inline-block px-4 py-1.5 rounded-full bg-[#E9E7E1] text-xs font-medium text-[#191A1A]/80">
                {INDUSTRIES_CONTENT.badge}
              </span>
            </div>

            <div>
              <AnimatePresence mode="wait" custom={direction}>
                <motion.div
                  key={activeSector.name}
                  custom={direction}
                  initial={{
                    opacity: 0,
                    clipPath:
                      direction > 0 ? 'inset(10% 0% 0% 0%)' : 'inset(0% 0% 10% 0%)',
                  }}
                  animate={{ opacity: 1, clipPath: 'inset(0% 0% 0% 0%)' }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.42, ease: EASE_EDITORIAL }}
                  className="relative aspect-[16/10] rounded-2xl overflow-hidden bg-[#E9E7E1]"
                >
                  <motion.img
                    initial={{ scale: 1.06 }}
                    animate={{ scale: 1 }}
                    transition={{ duration: 0.6, ease: EASE_EDITORIAL }}
                    src={activeSector.image}
                    alt={activeSector.name}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#191A1A]/65 via-transparent to-transparent" />
                  <p className="absolute bottom-4 left-5 right-5 text-xs uppercase tracking-[0.18em] text-[#FCFBF8]/95 font-medium">
                    {activeSector.name}
                  </p>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>

          {/* Right Interactive Sector List */}
          <div className="lg:col-span-7">
            <LayoutGroup id="industries-selector">
              <div className="divide-y divide-[#191A1A]/15 border-y border-[#191A1A]/15">
                {visibleSectors.map((sector, idx) => {
                  const isSelected = idx === hoveredIdx;
                  return (
                    <div key={sector.name} className="relative py-5 md:py-6 group">
                      {isSelected && (
                        <motion.div
                          layoutId="industry-active-bar"
                          transition={{ duration: 0.35, ease: EASE_EDITORIAL }}
                          className="absolute left-0 top-3 bottom-3 w-[3px] rounded-full bg-[#C70B3E]"
                        />
                      )}
                      <button
                        type="button"
                        onMouseEnter={() => selectSector(idx)}
                        onFocus={() => selectSector(idx)}
                        onClick={() => selectSector(idx)}
                        className="w-full text-left pl-4 flex items-start justify-between gap-4 transition-transform duration-300 group-hover:translate-x-1"
                      >
                        <div className="space-y-1.5">
                          <h3
                            className={`font-serif text-2xl md:text-3xl transition-colors ${
                              isSelected
                                ? 'text-[#C70B3E]'
                                : 'text-[#191A1A] group-hover:text-[#C70B3E]'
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
                      </button>
                    </div>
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
