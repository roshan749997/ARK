import { useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { EASE_EDITORIAL, MaskedLineReveal } from '../motion/MotionPrimitives';
import { DoubleBufferedImage } from '../motion/DoubleBufferedImage';
import { MobileChapterIndicator, MobileScrollProgress } from '../motion/MobileMotion';
import { CHALLENGES_CONTENT } from '../../data/homeContent';
import { gsap, ScrollTrigger, useGSAP } from '../../lib/scrollEngine';

const STAGE_IMAGES = [
  '/images/research-planning.webp',
  '/images/internal-communication.webp',
  '/images/approach-04.webp',
];

export function CommunicationChallenges() {
  const sectionRef = useRef<HTMLElement>(null);
  const [{ activeStage, direction }, setStageState] = useState({ activeStage: 0, direction: 1 });

  const updateStage = (nextIdx: number) => {
    setStageState((prev) => ({
      activeStage: nextIdx,
      direction: nextIdx >= prev.activeStage ? 1 : -1,
    }));
  };

  useGSAP(
    () => {
      if (!sectionRef.current) return;
      const mm = gsap.matchMedia();

      mm.add('(max-width: 1023px)', () => {
        const cards = sectionRef.current?.querySelectorAll('[data-challenge-stage-mobile]');
        cards?.forEach((el, idx) => {
          ScrollTrigger.create({
            trigger: el,
            start: 'top 78%',
            end: 'bottom 45%',
            onEnter: () => updateStage(idx),
            onEnterBack: () => updateStage(idx),
          });
        });
      });

      mm.add('(min-width: 1024px)', () => {
        const cards = sectionRef.current?.querySelectorAll('[data-challenge-stage]');
        cards?.forEach((el, idx) => {
          ScrollTrigger.create({
            trigger: el,
            start: 'top 58%',
            end: 'bottom 42%',
            onEnter: () => updateStage(idx),
            onEnterBack: () => updateStage(idx),
          });
        });
      });
    },
    { scope: sectionRef }
  );

  const currentStage = CHALLENGES_CONTENT.items[activeStage] ?? CHALLENGES_CONTENT.items[0];

  return (
    <section
      id="challenges"
      ref={sectionRef}
      className="relative z-20 -mt-5 lg:mt-0 rounded-t-[24px] lg:rounded-none shadow-[0_-12px_32px_rgba(25,26,26,0.1)] lg:shadow-none py-12 md:py-22 bg-[#EFECE7] lg:bg-[#E9E7E1]/65 border-y border-[#191A1A]/10"
    >
      <div className="max-w-[1440px] mx-auto px-[var(--content-gutter)]">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-14 items-start">
          {/* Left Intro + Desktop Sticky Visual Composition */}
          <div className="lg:col-span-5 lg:sticky lg:top-28 space-y-4 lg:space-y-5">
            <span className="text-xs uppercase tracking-[0.22em] text-[#C70B3E] font-medium block">
              {CHALLENGES_CONTENT.eyebrow}
            </span>
            <MaskedLineReveal>
              <h2 className="font-serif text-4xl sm:text-5xl md:text-6xl leading-[1.04] text-[#191A1A]">
                {CHALLENGES_CONTENT.headline}
              </h2>
            </MaskedLineReveal>
            <p className="text-base md:text-lg text-[#6C6C68] leading-relaxed max-w-md">
              {CHALLENGES_CONTENT.subheadline}
            </p>

            {/* Desktop Stage Visual Preview + Animated Index */}
            <div className="hidden lg:block pt-4 space-y-4">
              <div className="flex items-baseline justify-between">
                <AnimatePresence mode="wait">
                  <motion.span
                    key={currentStage.number}
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -12 }}
                    transition={{ duration: 0.35, ease: EASE_EDITORIAL }}
                    className="font-serif text-6xl text-[#C70B3E] leading-none"
                  >
                    {currentStage.number}
                  </motion.span>
                </AnimatePresence>
                <span className="text-xs uppercase tracking-[0.2em] text-[#6C6C68]">
                  / {currentStage.tag}
                </span>
              </div>

              <DoubleBufferedImage
                src={STAGE_IMAGES[activeStage]}
                alt={currentStage.title}
                direction={direction}
                preloadSrcs={STAGE_IMAGES}
                className="aspect-[16/10] rounded-2xl"
              />
            </div>
          </div>

          {/* Mobile Unified Sticky Visual Stage + Chapters (sticks for ALL 3 chapters) */}
          <div className="lg:hidden space-y-2">
            <div className="[@media(min-height:520px)]:sticky [@media(min-height:520px)]:top-[70px] z-20 bg-[#EFECE7]/95 backdrop-blur-sm py-2.5 -mx-5 px-5 border-b border-[#191A1A]/10 space-y-2">
              <MobileChapterIndicator
                number={currentStage.number}
                tag={currentStage.tag}
                direction={direction}
              />
              <MobileScrollProgress targetRef={sectionRef} />
              <DoubleBufferedImage
                src={STAGE_IMAGES[activeStage]}
                alt={currentStage.title}
                direction={direction}
                preloadSrcs={STAGE_IMAGES}
                className="h-[155px] sm:h-[210px] rounded-xl"
              />
            </div>

            <div className="divide-y divide-[#191A1A]/15 border-b border-[#191A1A]/15">
              {CHALLENGES_CONTENT.items.map((item, idx) => {
                const isActive = idx === activeStage;
                return (
                  <div
                    key={item.number}
                    data-challenge-stage-mobile={idx}
                    onClick={() => updateStage(idx)}
                    className={`py-5 pl-4 border-l-2 transition-all duration-300 ${
                      isActive ? 'opacity-100 border-[#C70B3E]' : 'opacity-65 border-transparent'
                    }`}
                  >
                    <div className="flex items-center gap-3 mb-1.5">
                      <span className="font-serif text-2xl text-[#C70B3E]">{item.number}</span>
                      <span className="text-[10px] uppercase tracking-[0.2em] text-[#6C6C68] font-medium">
                        / {item.tag}
                      </span>
                    </div>
                    <h3 className="font-serif text-2xl text-[#191A1A] leading-snug mb-1.5">
                      {item.title}
                    </h3>
                    <p className="text-sm text-[#6C6C68] leading-relaxed">{item.description}</p>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Desktop Right Scroll Chapters */}
          <div className="hidden lg:block lg:col-span-7 divide-y divide-[#191A1A]/15 border-y border-[#191A1A]/15">
            {CHALLENGES_CONTENT.items.map((item, idx) => {
              const isActive = idx === activeStage;
              return (
                <div
                  key={item.number}
                  data-challenge-stage={idx}
                  className={`py-6 md:py-12 pl-4 lg:pl-6 border-l-2 transition-all duration-300 ${
                    isActive
                      ? 'opacity-100 border-[#C70B3E]'
                      : 'opacity-70 lg:opacity-65 border-transparent'
                  }`}
                >
                  <div className="grid grid-cols-1 sm:grid-cols-12 gap-3 sm:gap-8 items-start">
                    <div className="sm:col-span-4 flex items-center gap-3">
                      <span className="font-serif text-2xl sm:text-3xl text-[#C70B3E]">{item.number}</span>
                      <span className="text-xs uppercase tracking-[0.2em] text-[#6C6C68] font-medium">
                        / {item.tag}
                      </span>
                    </div>
                    <div className="sm:col-span-8 space-y-3">
                      <h3 className="font-serif text-2xl md:text-4xl text-[#191A1A] leading-snug">
                        {item.title}
                      </h3>
                      <p className="text-sm md:text-base text-[#6C6C68] leading-relaxed">
                        {item.description}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
