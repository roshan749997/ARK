import { useRef, useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import { EASE_EDITORIAL, EditorialImageMask, HairlineDraw, MaskedLineReveal } from '../motion/MotionPrimitives';
import { MobileSectionReveal } from '../motion/MobileMotion';
import { ABOUT_CONTENT } from '../../data/homeContent';
import { gsap, useGSAP } from '../../lib/scrollEngine';

export function AboutArk() {
  const sectionRef = useRef<HTMLElement>(null);
  const photoParallaxRef = useRef<HTMLDivElement>(null);
  const ambitionParallaxRef = useRef<HTMLDivElement>(null);
  const [openFounder, setOpenFounder] = useState<number | null>(null);
  const [showPerspective, setShowPerspective] = useState(false);
  const reduced = useReducedMotion();

  useGSAP(
    () => {
      if (reduced || !sectionRef.current) return;
      const mm = gsap.matchMedia();

      mm.add('(min-width: 1024px)', () => {
        gsap.fromTo(
          photoParallaxRef.current,
          { y: -22 },
          {
            y: 22,
            ease: 'none',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top bottom',
              end: 'bottom top',
              scrub: 0.6,
            },
          }
        );

        gsap.fromTo(
          ambitionParallaxRef.current,
          { y: 18 },
          {
            y: -18,
            ease: 'none',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top bottom',
              end: 'bottom top',
              scrub: 0.6,
            },
          }
        );
      });

      mm.add('(max-width: 1023px)', () => {
        gsap.fromTo(
          photoParallaxRef.current,
          { y: -12, scale: 0.98 },
          {
            y: 12,
            scale: 1.01,
            ease: 'none',
            scrollTrigger: {
              trigger: photoParallaxRef.current,
              start: 'top 90%',
              end: 'bottom 20%',
              scrub: 0.5,
            },
          }
        );

        gsap.fromTo(
          ambitionParallaxRef.current,
          { y: 14, opacity: 0.85 },
          {
            y: -8,
            opacity: 1,
            ease: 'none',
            scrollTrigger: {
              trigger: ambitionParallaxRef.current,
              start: 'top 92%',
              end: 'bottom 40%',
              scrub: 0.5,
            },
          }
        );
      });
    },
    { scope: sectionRef, dependencies: [reduced] }
  );

  return (
    <section
      id="about"
      ref={sectionRef}
      className="relative z-20 -mt-5 lg:mt-0 rounded-t-[24px] lg:rounded-none shadow-[0_-12px_32px_rgba(25,26,26,0.06)] lg:shadow-none py-12 md:py-22 bg-[#FCFBF8]"
    >
      <div className="max-w-[1440px] mx-auto px-[var(--content-gutter)] space-y-10 md:space-y-18">
        {/* Magazine-Style Asymmetric Spread with Foreground/Background Depth */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-16 items-center">
          <div className="lg:col-span-6 space-y-6 md:space-y-8">
            <span className="text-xs uppercase tracking-[0.22em] text-[#C70B3E] font-medium block">
              {ABOUT_CONTENT.eyebrow}
            </span>
            <MaskedLineReveal>
              <h2 className="font-serif text-4xl sm:text-5xl md:text-6xl leading-[1.04] text-[#191A1A]">
                {ABOUT_CONTENT.headline}
              </h2>
            </MaskedLineReveal>

            <p className="text-base sm:text-lg md:text-xl text-[#191A1A]/85 leading-relaxed">
              {ABOUT_CONTENT.lead}
            </p>

            {/* Mobile collapsible perspective */}
            <MobileSectionReveal className="lg:hidden pt-4 border-t border-[#191A1A]/15">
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
            </MobileSectionReveal>

            {/* Desktop always-visible perspective */}
            <div className="hidden lg:block pt-6 border-t border-[#191A1A]/15 space-y-4">
              <p className="text-xs uppercase tracking-[0.2em] text-[#6C6C68] font-medium">
                {ABOUT_CONTENT.perspectiveTitle}
              </p>
              <h3 className="font-serif text-2xl md:text-3xl text-[#191A1A]">
                {ABOUT_CONTENT.perspectiveHeadline}
              </h3>
              <p className="text-base text-[#6C6C68] leading-relaxed">
                {ABOUT_CONTENT.perspectiveBody}
              </p>
            </div>
          </div>

          <div className="lg:col-span-6 space-y-6">
            <div ref={photoParallaxRef} className="will-change-transform">
              <EditorialImageMask
                src="/images/about-documentary.webp"
                alt="Ark strategists reviewing editorial layouts and communication strategy"
                aspectClass="aspect-[16/10] md:aspect-[4/3]"
                className="rounded-2xl"
              />
            </div>

            <div
              ref={ambitionParallaxRef}
              className="pt-5 md:pt-6 border-t border-[#191A1A]/15 will-change-transform"
            >
              <p className="text-xs uppercase tracking-[0.2em] text-[#C70B3E] font-medium mb-2">
                {ABOUT_CONTENT.ambitionTitle}
              </p>
              <p className="font-serif text-xl md:text-2xl text-[#191A1A]/90 leading-snug">
                {ABOUT_CONTENT.ambitionBody}
              </p>
            </div>
          </div>
        </div>

        {/* Founders */}
        <div className="pt-8 md:pt-14 space-y-6">
          <HairlineDraw />
          <div className="mb-6 md:mb-10">
            <span className="text-xs uppercase tracking-[0.22em] text-[#6C6C68] font-medium block mb-2">
              Leadership
            </span>
            <MaskedLineReveal>
              <h3 className="font-serif text-3xl md:text-5xl text-[#191A1A]">
                Experience behind the advice.
              </h3>
            </MaskedLineReveal>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-12 lg:gap-16">
            {ABOUT_CONTENT.founders.map((founder, idx) => {
              const isOpen = openFounder === idx;
              return (
                <div
                  key={founder.name}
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

                  {/* Mobile toggle */}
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
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
