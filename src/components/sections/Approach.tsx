import { motion, AnimatePresence, useScroll, useSpring, useReducedMotion } from 'framer-motion';
import { useRef, useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { Reveal } from '../motion/Reveal';
import {
  MaskedTextReveal,
  StaggerGroup,
  StaggerItem,
  HairlineDraw,
  EASE_EDITORIAL,
} from '../motion/MotionPrimitives';
import { APPROACH_CONTENT } from '../../data/homeContent';

export function Approach() {
  const listRef = useRef<HTMLDivElement>(null);
  const [activeMobileStep, setActiveMobileStep] = useState<number>(0);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: listRef,
    offset: ['start 75%', 'end 75%'],
  });
  const scaleY = useSpring(scrollYProgress, { stiffness: 160, damping: 28 });

  return (
    <section id="approach" className="py-16 md:py-32 bg-[#191A1A] text-[#FCFBF8]">
      <div className="max-w-[1440px] mx-auto px-5 sm:px-6 md:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
          {/* Sticky Left Column */}
          <div className="lg:col-span-5 lg:sticky lg:top-28 space-y-4 md:space-y-6">
            <Reveal>
              <span className="text-xs uppercase tracking-[0.22em] text-[#C70B3E] font-medium block mb-3">
                {APPROACH_CONTENT.eyebrow}
              </span>
            </Reveal>
            <MaskedTextReveal>
              <h2 className="font-serif text-4xl sm:text-5xl md:text-6xl leading-[1.04] text-[#FCFBF8]">
                {APPROACH_CONTENT.headline}
              </h2>
            </MaskedTextReveal>
            <Reveal delay={0.1}>
              <p className="text-sm sm:text-base md:text-lg text-[#FCFBF8]/70 leading-relaxed max-w-md">
                {APPROACH_CONTENT.description}
              </p>
            </Reveal>
          </div>

          {/* Mobile Interactive Tap-to-Expand Steps */}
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
                        <p className="pt-3 pb-2 pl-9 text-sm text-[#FCFBF8]/75 leading-relaxed">
                          {step.description}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>

          {/* Desktop Sequential Steps with Scroll-Linked Vertical Crimson Progress Line */}
          <div ref={listRef} className="hidden lg:block lg:col-span-7 relative pl-8">
            <div className="absolute left-0 top-0 bottom-0 w-[2px] bg-[#FCFBF8]/10">
              <motion.div
                style={{ scaleY: reduced ? 1 : scaleY }}
                className="w-full h-full bg-[#C70B3E] origin-top"
              />
            </div>

            <StaggerGroup className="space-y-2">
              {APPROACH_CONTENT.steps.map((step, idx) => {
                const stepImages = [
                  '/images/approach-01.jpg',
                  '/images/approach-02.jpg',
                  '/images/approach-03.jpg',
                  '/images/approach-04.jpg',
                ];
                return (
                  <StaggerItem key={step.number} className="py-10 group">
                    <div className="flex items-center gap-3 mb-4">
                      <motion.span
                        initial={{ scale: 0.75, opacity: 0 }}
                        whileInView={{ scale: 1, opacity: 1 }}
                        viewport={{ once: false, amount: 0.2 }}
                        transition={{ type: 'spring', stiffness: 240, damping: 16 }}
                        className="font-serif text-3xl text-[#C70B3E] inline-block transition-transform duration-300 group-hover:translate-x-1"
                      >
                        {step.number}
                      </motion.span>
                      <span className="text-xs uppercase tracking-[0.2em] text-[#FCFBF8]/60 font-medium">
                        / {step.tag}
                      </span>
                    </div>
                    <div className="grid grid-cols-12 gap-6 items-start mb-8">
                      <div className="col-span-4 aspect-[4/3] rounded-xl overflow-hidden bg-[#FCFBF8]/5">
                        <img
                          src={stepImages[idx]}
                          alt={step.title}
                          loading="lazy"
                          decoding="async"
                          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                        />
                      </div>
                      <div className="col-span-8 space-y-2">
                        <h3 className="font-serif text-3xl text-[#FCFBF8]">{step.title}</h3>
                        <p className="text-base text-[#FCFBF8]/75 leading-relaxed">
                          {step.description}
                        </p>
                      </div>
                    </div>
                    {idx < APPROACH_CONTENT.steps.length - 1 && (
                      <HairlineDraw className="bg-[#FCFBF8]/15" delay={0.05} />
                    )}
                  </StaggerItem>
                );
              })}
            </StaggerGroup>
          </div>
        </div>
      </div>
    </section>
  );
}
