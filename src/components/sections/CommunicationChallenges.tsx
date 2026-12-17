import { useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { EASE_EDITORIAL, MaskedLineReveal } from '../motion/MotionPrimitives';
import { CHALLENGES_CONTENT } from '../../data/homeContent';
import { ScrollTrigger, useGSAP } from '../../lib/scrollEngine';

const STAGE_IMAGES = [
  '/images/research-planning.jpg',
  '/images/internal-communication.jpg',
  '/images/approach-04.jpg',
];

export function CommunicationChallenges() {
  const sectionRef = useRef<HTMLElement>(null);
  const [activeStage, setActiveStage] = useState(0);

  useGSAP(
    () => {
      const mm = gsapMatch();
      function gsapMatch() {
        const cards = sectionRef.current?.querySelectorAll('[data-challenge-stage]');
        cards?.forEach((el, idx) => {
          ScrollTrigger.create({
            trigger: el,
            start: 'top 55%',
            end: 'bottom 45%',
            onEnter: () => setActiveStage(idx),
            onEnterBack: () => setActiveStage(idx),
          });
        });
      }
      void mm;
    },
    { scope: sectionRef }
  );

  const currentStage = CHALLENGES_CONTENT.items[activeStage] ?? CHALLENGES_CONTENT.items[0];

  return (
    <section
      id="challenges"
      ref={sectionRef}
      className="py-20 md:py-32 bg-[#E9E7E1]/60 border-y border-[#191A1A]/10"
    >
      <div className="max-w-[1440px] mx-auto px-5 sm:px-6 md:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
          {/* Desktop Sticky Visual Composition */}
          <div className="lg:col-span-5 lg:sticky lg:top-28 space-y-6">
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

              <div className="relative aspect-[16/10] rounded-2xl overflow-hidden bg-[#E9E7E1]">
                <AnimatePresence mode="wait">
                  <motion.img
                    key={STAGE_IMAGES[activeStage]}
                    src={STAGE_IMAGES[activeStage]}
                    alt={currentStage.title}
                    initial={{ opacity: 0, clipPath: 'inset(0 0 12% 0)', scale: 1.05 }}
                    animate={{ opacity: 1, clipPath: 'inset(0 0 0% 0)', scale: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.55, ease: EASE_EDITORIAL }}
                    className="w-full h-full object-cover"
                  />
                </AnimatePresence>
              </div>
            </div>
          </div>

          {/* Right Scroll Chapters (Desktop progressive emphasis + Mobile natural vertical chapters) */}
          <div className="lg:col-span-7 divide-y divide-[#191A1A]/15 border-y border-[#191A1A]/15">
            {CHALLENGES_CONTENT.items.map((item, idx) => {
              const isActive = idx === activeStage;
              return (
                <div
                  key={item.number}
                  data-challenge-stage={idx}
                  className={`py-10 md:py-16 transition-opacity duration-500 ${
                    isActive ? 'lg:opacity-100' : 'lg:opacity-45'
                  }`}
                >
                  <div className="grid grid-cols-1 sm:grid-cols-12 gap-4 sm:gap-8 items-start">
                    <div className="sm:col-span-4 flex items-center gap-3">
                      <span className="font-serif text-3xl text-[#C70B3E]">{item.number}</span>
                      <span className="text-xs uppercase tracking-[0.2em] text-[#6C6C68] font-medium">
                        / {item.tag}
                      </span>
                    </div>
                    <div className="sm:col-span-8 space-y-4">
                      <div className="lg:hidden aspect-[16/10] rounded-xl overflow-hidden bg-[#E9E7E1]">
                        <img
                          src={STAGE_IMAGES[idx]}
                          alt={item.title}
                          loading="lazy"
                          decoding="async"
                          className="w-full h-full object-cover"
                        />
                      </div>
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
