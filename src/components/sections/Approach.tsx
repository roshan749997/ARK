import { useRef, useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { EASE_EDITORIAL, HairlineDraw, MaskedLineReveal } from '../motion/MotionPrimitives';
import { DoubleBufferedImage } from '../motion/DoubleBufferedImage';
import { MobileChapterIndicator, MobileScrollProgress } from '../motion/MobileMotion';
import { APPROACH_CONTENT } from '../../data/homeContent';
import { gsap, ScrollTrigger, useGSAP } from '../../lib/scrollEngine';

const STEP_IMAGES = [
  '/images/approach-01.webp',
  '/images/approach-02.webp',
  '/images/approach-03.webp',
  '/images/approach-04.webp',
];

export function Approach() {
  const sectionRef = useRef<HTMLElement>(null);
  const progressBarRef = useRef<HTMLDivElement>(null);
  const [{ activeStage, direction }, setStageState] = useState({ activeStage: 0, direction: 1 });
  const reduced = useReducedMotion();

  const updateStage = (nextIdx: number) => {
    setStageState((prev) => {
      if (prev.activeStage === nextIdx) return prev;
      return {
        activeStage: nextIdx,
        direction: nextIdx >= prev.activeStage ? 1 : -1,
      };
    });
  };

  useGSAP(
    () => {
      if (reduced || !sectionRef.current) return;

      // Scroll-driven stage progression on BOTH mobile and desktop
      const stages = sectionRef.current.querySelectorAll('[data-approach-stage]');
      stages.forEach((el, idx) => {
        ScrollTrigger.create({
          trigger: el,
          start: window.innerWidth < 1024 ? 'top 78%' : 'top 62%',
          end: window.innerWidth < 1024 ? 'bottom 45%' : 'bottom 38%',
          onEnter: () => updateStage(idx),
          onEnterBack: () => updateStage(idx),
        });
      });

      const mm = gsap.matchMedia();
      mm.add('(min-width: 1024px)', () => {
        gsap.fromTo(
          progressBarRef.current,
          { scaleY: 0 },
          {
            scaleY: 1,
            ease: 'none',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top 60%',
              end: 'bottom 70%',
              scrub: 0.4,
            },
          }
        );
      });
    },
    { scope: sectionRef, dependencies: [reduced] }
  );

  const currentStep = APPROACH_CONTENT.steps[activeStage] ?? APPROACH_CONTENT.steps[0];

  return (
    <section
      id="approach"
      ref={sectionRef}
      className="relative z-20 -mt-5 lg:mt-0 rounded-t-[24px] lg:rounded-none shadow-[0_-16px_40px_rgba(25,26,26,0.18)] lg:shadow-none py-12 md:py-22 bg-[#191A1A] text-[#FCFBF8]"
    >
      <div className="max-w-[1440px] mx-auto px-[var(--content-gutter)]">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-start">
          {/* Desktop Sticky Visual Storytelling Canvas */}
          <div className="lg:col-span-5 lg:sticky lg:top-28 space-y-5">
            <span className="text-xs uppercase tracking-[0.22em] text-[#C70B3E] font-medium block">
              {APPROACH_CONTENT.eyebrow}
            </span>
            <MaskedLineReveal>
              <h2 className="font-serif text-4xl sm:text-5xl md:text-6xl leading-[1.04] text-[#FCFBF8]">
                {APPROACH_CONTENT.headline}
              </h2>
            </MaskedLineReveal>
            <p className="text-sm sm:text-base md:text-lg text-[#FCFBF8]/70 leading-relaxed max-w-md">
              {APPROACH_CONTENT.description}
            </p>

            {/* Desktop Live Chapter Visual + Stage Counter */}
            <div className="hidden lg:block pt-4 space-y-4">
              <div className="flex items-baseline justify-between">
                <AnimatePresence mode="wait">
                  <motion.span
                    key={currentStep.number}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.3, ease: EASE_EDITORIAL }}
                    className="font-serif text-5xl text-[#C70B3E]"
                  >
                    {currentStep.number}
                  </motion.span>
                </AnimatePresence>
                <span className="text-xs uppercase tracking-[0.2em] text-[#FCFBF8]/60">
                  / {currentStep.tag}
                </span>
              </div>

              <DoubleBufferedImage
                src={STEP_IMAGES[activeStage]}
                alt={currentStep.title}
                direction={direction}
                preloadSrcs={STEP_IMAGES}
                className="aspect-[16/10] rounded-2xl"
              />
            </div>
          </div>

          {/* Mobile Scroll-Driven 4-Chapter Stage + Vertical Chapters */}
          <div className="lg:hidden space-y-2">
            <div className="[@media(min-height:520px)]:sticky [@media(min-height:520px)]:top-[70px] z-20 bg-[#191A1A]/95 backdrop-blur-sm py-2.5 -mx-5 px-5 border-b border-[#FCFBF8]/10 space-y-2">
              <MobileChapterIndicator
                number={currentStep.number}
                tag={currentStep.tag}
                direction={direction}
                tagClassName="text-[#FCFBF8]/70"
              />
              <MobileScrollProgress
                targetRef={sectionRef}
                trackClassName="bg-[#FCFBF8]/15"
                barClassName="bg-[#C70B3E]"
              />
              <DoubleBufferedImage
                src={STEP_IMAGES[activeStage]}
                alt={currentStep.title}
                direction={direction}
                preloadSrcs={STEP_IMAGES}
                className="h-[155px] sm:h-[210px] rounded-xl"
              />
            </div>

            <div className="divide-y divide-[#FCFBF8]/15 border-b border-[#FCFBF8]/15">
              {APPROACH_CONTENT.steps.map((step, idx) => {
                const isActive = idx === activeStage;
                return (
                  <div
                    key={step.number}
                    data-approach-stage={idx}
                    onClick={() => updateStage(idx)}
                    className={`py-5 pl-4 border-l-2 transition-all duration-300 ${
                      isActive
                        ? 'opacity-100 border-[#C70B3E]'
                        : 'opacity-55 border-transparent'
                    }`}
                  >
                    <div className="flex items-center gap-3 mb-2">
                      <span className="font-serif text-2xl text-[#C70B3E]">{step.number}</span>
                      <span className="text-[10px] uppercase tracking-[0.18em] text-[#FCFBF8]/65">
                        / {step.tag}
                      </span>
                    </div>
                    <h3 className="font-serif text-2xl text-[#FCFBF8] mb-2">{step.title}</h3>
                    <p className="text-sm text-[#FCFBF8]/75 leading-relaxed">{step.description}</p>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Desktop Scroll-Controlled Chapters with Scrubbed Progress Rail */}
          <div className="hidden lg:block lg:col-span-7 relative pl-8">
            <div className="absolute left-0 top-0 bottom-0 w-[2px] bg-[#FCFBF8]/10">
              <div
                ref={progressBarRef}
                className="w-full h-full bg-[#C70B3E] origin-top will-change-transform"
              />
            </div>

            <div className="space-y-2">
              {APPROACH_CONTENT.steps.map((step, idx) => {
                const isActive = idx === activeStage;
                return (
                  <div
                    key={step.number}
                    data-approach-stage={idx}
                    className={`py-10 transition-opacity duration-400 ${
                      isActive ? 'opacity-100' : 'opacity-60'
                    }`}
                  >
                    <div className="flex items-center gap-3 mb-3">
                      <span className="font-serif text-3xl text-[#C70B3E]">{step.number}</span>
                      <span className="text-xs uppercase tracking-[0.2em] text-[#FCFBF8]/70 font-medium">
                        / {step.tag}
                      </span>
                    </div>
                    <h3 className="font-serif text-3xl xl:text-4xl text-[#FCFBF8] mb-2.5">
                      {step.title}
                    </h3>
                    <p className="text-base text-[#FCFBF8]/80 leading-relaxed mb-6">
                      {step.description}
                    </p>
                    {idx < APPROACH_CONTENT.steps.length - 1 && (
                      <HairlineDraw className="bg-[#FCFBF8]/15" delay={0.05} />
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
