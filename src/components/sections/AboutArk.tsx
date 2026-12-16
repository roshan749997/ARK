import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import { Reveal } from '../motion/Reveal';
import { MaskedTextReveal, ParallaxFrame, ScrollScrubScale, ScrollTilt3D, EASE_EDITORIAL } from '../motion/MotionPrimitives';
import { ABOUT_CONTENT } from '../../data/homeContent';

export function AboutArk() {
  const [openFounder, setOpenFounder] = useState<number | null>(null);
  const [showPerspective, setShowPerspective] = useState(false);

  return (
    <section id="about" className="py-16 md:py-32">
      <div className="max-w-[1440px] mx-auto px-5 sm:px-6 md:px-12 space-y-16 md:space-y-24">
        {/* Magazine-Style Asymmetric Spread */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-16 items-center">
          <div className="lg:col-span-6 space-y-6 md:space-y-8">
            <Reveal>
              <span className="text-xs uppercase tracking-[0.22em] text-[#C70B3E] font-medium block mb-3">
                {ABOUT_CONTENT.eyebrow}
              </span>
            </Reveal>
            <MaskedTextReveal>
              <h2 className="font-serif text-4xl sm:text-5xl md:text-6xl leading-[1.04] text-[#191A1A]">
                {ABOUT_CONTENT.headline}
              </h2>
            </MaskedTextReveal>

            <Reveal delay={0.1}>
              <p className="text-base sm:text-lg md:text-xl text-[#191A1A]/85 leading-relaxed">
                {ABOUT_CONTENT.lead}
              </p>
            </Reveal>

            {/* Mobile collapsible perspective toggle */}
            <div className="lg:hidden pt-4 border-t border-[#191A1A]/15">
              <button
                type="button"
                onClick={() => setShowPerspective(!showPerspective)}
                className="w-full flex items-center justify-between text-left py-2"
              >
                <span className="font-serif text-2xl text-[#191A1A]">
                  {ABOUT_CONTENT.perspectiveHeadline}
                </span>
                <ChevronDown
                  className={`w-5 h-5 shrink-0 text-[#C70B3E] transition-transform duration-300 ${
                    showPerspective ? 'rotate-180' : ''
                  }`}
                />
              </button>
              <AnimatePresence>
                {showPerspective && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    transition={{ duration: 0.3, ease: EASE_EDITORIAL }}
                    className="overflow-hidden"
                  >
                    <p className="pt-2 pb-3 text-sm text-[#6C6C68] leading-relaxed">
                      {ABOUT_CONTENT.perspectiveBody}
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Desktop always-visible perspective */}
            <Reveal delay={0.15} className="hidden lg:block pt-6 border-t border-[#191A1A]/15 space-y-4">
              <p className="text-xs uppercase tracking-[0.2em] text-[#6C6C68] font-medium">
                {ABOUT_CONTENT.perspectiveTitle}
              </p>
              <h3 className="font-serif text-2xl md:text-3xl text-[#191A1A]">
                {ABOUT_CONTENT.perspectiveHeadline}
              </h3>
              <p className="text-base text-[#6C6C68] leading-relaxed">
                {ABOUT_CONTENT.perspectiveBody}
              </p>
            </Reveal>
          </div>

          <div className="lg:col-span-6 space-y-5 md:space-y-6">
            <ScrollTilt3D>
              <ParallaxFrame
                src="/images/about-documentary.jpg"
                alt="Ark strategists reviewing editorial layouts and communication strategy"
                className="aspect-[16/10] md:aspect-[4/3] rounded-2xl"
              />
            </ScrollTilt3D>
            <ScrollScrubScale className="pt-4 md:pt-6 border-t border-[#191A1A]/15">
              <p className="text-xs uppercase tracking-[0.2em] text-[#C70B3E] font-medium mb-2">
                {ABOUT_CONTENT.ambitionTitle}
              </p>
              <p className="font-serif text-xl md:text-2xl text-[#191A1A]/90 leading-snug">
                {ABOUT_CONTENT.ambitionBody}
              </p>
            </ScrollScrubScale>
          </div>
        </div>

        {/* Founders — Compact Tap-to-Expand on Mobile, Full Editorial Columns on Desktop */}
        <div className="pt-12 md:pt-16 border-t border-[#191A1A]/15">
          <div className="mb-8 md:mb-12">
            <Reveal>
              <span className="text-xs uppercase tracking-[0.22em] text-[#6C6C68] font-medium block mb-2">
                Leadership
              </span>
            </Reveal>
            <MaskedTextReveal>
              <h3 className="font-serif text-3xl md:text-5xl text-[#191A1A]">
                Experience behind the advice.
              </h3>
            </MaskedTextReveal>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-12 lg:gap-16">
            {ABOUT_CONTENT.founders.map((founder, idx) => {
              const isOpen = openFounder === idx;
              return (
                <motion.div
                  key={founder.name}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: false, amount: 0.15 }}
                  transition={{ type: 'spring', stiffness: 120, damping: 20, delay: idx * 0.1 }}
                  whileHover={{ y: -4 }}
                  className="pt-6 md:pt-8 border-t border-[#191A1A]/15 space-y-3 transition-colors hover:border-[#C70B3E]"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-xs uppercase tracking-[0.2em] text-[#C70B3E] font-medium">
                      {founder.number} · {founder.role}
                    </span>
                    <a
                      href={`mailto:${founder.email}`}
                      className="text-xs text-[#6C6C68] hover:text-[#191A1A] transition-colors underline underline-offset-4 decoration-[#191A1A]/20"
                    >
                      {founder.email}
                    </a>
                  </div>
                  <h4 className="font-serif text-3xl md:text-4xl text-[#191A1A]">{founder.name}</h4>
                  <p className="text-sm font-medium text-[#191A1A]/85">{founder.focus}</p>

                  {/* Mobile toggle for bio */}
                  <div className="md:hidden">
                    <button
                      type="button"
                      onClick={() => setOpenFounder(isOpen ? null : idx)}
                      className="text-xs font-medium text-[#C70B3E] inline-flex items-center gap-1"
                    >
                      <span>{isOpen ? 'Hide background' : 'Read background'}</span>
                      <ChevronDown
                        className={`w-3.5 h-3.5 transition-transform ${isOpen ? 'rotate-180' : ''}`}
                      />
                    </button>
                    <AnimatePresence>
                      {isOpen && (
                        <motion.p
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: 'auto' }}
                          exit={{ opacity: 0, height: 0 }}
                          transition={{ duration: 0.3, ease: EASE_EDITORIAL }}
                          className="overflow-hidden pt-2 text-sm text-[#6C6C68] leading-relaxed"
                        >
                          {founder.summary}
                        </motion.p>
                      )}
                    </AnimatePresence>
                  </div>

                  {/* Desktop always visible */}
                  <p className="hidden md:block text-sm md:text-base text-[#6C6C68] leading-relaxed">
                    {founder.summary}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
