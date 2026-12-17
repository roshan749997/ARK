import { useRef, useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import { EASE_EDITORIAL, HairlineDraw, MaskedLineReveal } from '../motion/MotionPrimitives';
import { APPROACH_CONTENT } from '../../data/homeContent';
import { gsap, ScrollTrigger, useGSAP } from '../../lib/scrollEngine';

const STEP_IMAGES = [
  '/images/approach-01.jpg',
  '/images/approach-02.jpg',
  '/images/approach-03.jpg',
  '/images/approach-04.jpg',
];

export function Approach() {
  const sectionRef = useRef<HTMLElement>(null);
  const progressBarRef = useRef<HTMLDivElement>(null);
  const [activeStage, setActiveStage] = useState(0);
  const [activeMobileStep, setActiveMobileStep] = useState<number>(0);
  const reduced = useReducedMotion();

  useGSAP(
    () => {
      if (reduced || !sectionRef.current) return;
      const mm = gsap.matchMedia();

      mm.add('(min-width: 1024px)', () => {
        const stages = sectionRef.current?.querySelectorAll('[data-approach-stage]');
        stages?.forEach((el, idx) => {
          ScrollTrigger.create({
            trigger: el,
            start: 'top 55%',
            end: 'bottom 45%',
            onEnter: () => setActiveStage(idx),
            onEnterBack: () => setActiveStage(idx),
          });
        });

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
    <section id="approach" ref={sectionRef} className="py-20 md:py-32 bg-[#191A1A] text-[#FCFBF8]">
      <div className="max-w-[1440px] mx-auto px-5 sm:px-6 md:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
          {/* Desktop Sticky Visual Storytelling Canvas */}
          <div className="lg:col-span-5 lg:sticky lg:top-28 space-y-6">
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

              <div className="relative aspect-[16/10] rounded-2xl overflow-hidden bg-[#FCFBF8]/5">
                <AnimatePresence mode="wait">
                  <motion.img
                    key={STEP_IMAGES[activeStage]}
                    src={STEP_IMAGES[activeStage]}
                    alt={currentStep.title}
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

          {/* Mobile Interactive Timeline */}
          <div className="lg:hidden divide-y divide-[#FCFBF8]/15 border-y border-[#FCFBF8]/15">
            {APPROACH_CONTENT.steps.map((step, idx) => {
              const isOpen = activeMobileStep === idx;
              return (
                <div key={step.number} className="py-4">
                  <button
                    type="button"
                    onClick={() => setActiveMobileStep(idx)}
                    aria-expanded={isOpen}
                    className="w-full text-left flex items-center justify-between gap-3 py-1"
                  >
                    <div className="flex items-baseline gap-3">
                      <span className="font-serif text-2xl text-[#C70B3E]">{step.number}</span>
                      <div>
                        <span className="text-[10px] uppercase tracking-[0.18em] text-[#FCFBF8]/55 block">
                          {step.tag}
                        </span>
                        <h3 className="font-serif text-2xl text-[#FCFBF8]">{step.title}</h3>
                      </div>
                    </div>
                    <ChevronDown
                      className={`w-5 h-5 shrink-0 text-[#FCFBF8]/60 transition-transform duration-300 ${
                        isOpen ? 'rotate-180 text-[#C70B3E]' : ''
                      }`}
                    />
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.3, ease: EASE_EDITORIAL }}
                        className="overflow-hidden"
                      >
                        <div className="pt-3 pb-2 pl-9 space-y-3">
                          <div className="aspect-[16/10] rounded-xl overflow-hidden bg-[#FCFBF8]/5">
                            <img
                              src={STEP_IMAGES[idx]}
                              alt={step.title}
                              className="w-full h-full object-cover"
                            />
                          </div>
                          <p className="text-sm text-[#FCFBF8]/75 leading-relaxed">
                            {step.description}
                          </p>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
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
                    className={`py-14 transition-opacity duration-500 ${
                      isActive ? 'opacity-100' : 'opacity-45'
                    }`}
                  >
                    <div className="flex items-center gap-3 mb-4">
                      <span className="font-serif text-3xl text-[#C70B3E]">{step.number}</span>
                      <span className="text-xs uppercase tracking-[0.2em] text-[#FCFBF8]/60 font-medium">
                        / {step.tag}
                      </span>
                    </div>
                    <h3 className="font-serif text-3xl xl:text-4xl text-[#FCFBF8] mb-3">
                      {step.title}
                    </h3>
                    <p className="text-base text-[#FCFBF8]/75 leading-relaxed mb-10">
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
