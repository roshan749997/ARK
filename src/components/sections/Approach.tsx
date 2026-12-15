import { motion, useScroll, useSpring, useReducedMotion } from 'framer-motion';
import { useRef } from 'react';
import { Reveal } from '../motion/Reveal';
import { MaskedTextReveal, StaggerGroup, StaggerItem, HairlineDraw } from '../motion/MotionPrimitives';
import { APPROACH_CONTENT } from '../../data/homeContent';

export function Approach() {
  const listRef = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: listRef,
    offset: ['start 75%', 'end 75%'],
  });
  const scaleY = useSpring(scrollYProgress, { stiffness: 160, damping: 28 });

  return (
    <section id="approach" className="py-20 md:py-32 bg-[#191A1A] text-[#FCFBF8]">
      <div className="max-w-[1440px] mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Sticky Left Column */}
          <div className="lg:col-span-5 lg:sticky lg:top-28 space-y-6">
            <Reveal>
              <span className="text-xs uppercase tracking-[0.22em] text-[#C70B3E] font-medium block mb-4">
                {APPROACH_CONTENT.eyebrow}
              </span>
            </Reveal>
            <MaskedTextReveal>
              <h2 className="font-serif text-4xl sm:text-5xl md:text-6xl leading-[1.04] text-[#FCFBF8]">
                {APPROACH_CONTENT.headline}
              </h2>
            </MaskedTextReveal>
            <Reveal delay={0.1}>
              <p className="text-base md:text-lg text-[#FCFBF8]/70 leading-relaxed max-w-md">
                {APPROACH_CONTENT.description}
              </p>
            </Reveal>
          </div>

          {/* Sequential Steps with Scroll-Linked Vertical Crimson Progress Line */}
          <div ref={listRef} className="lg:col-span-7 relative pl-6 sm:pl-8">
            {/* Background track + active crimson scroll line */}
            <div className="absolute left-0 top-0 bottom-0 w-[2px] bg-[#FCFBF8]/10">
              <motion.div
                style={{ scaleY: reduced ? 1 : scaleY }}
                className="w-full h-full bg-[#C70B3E] origin-top"
              />
            </div>

            <StaggerGroup className="space-y-2">
              {APPROACH_CONTENT.steps.map((step, idx) => (
                <StaggerItem key={step.number} className="py-8 md:py-10 group">
                  <div className="flex items-center gap-3 mb-4">
                    <span className="font-serif text-3xl text-[#C70B3E] transition-transform duration-300 group-hover:translate-x-1">
                      {step.number}
                    </span>
                    <span className="text-xs uppercase tracking-[0.2em] text-[#FCFBF8]/60 font-medium">
                      / {step.tag}
                    </span>
                  </div>
                  <h3 className="font-serif text-2xl md:text-3xl text-[#FCFBF8] mb-3">
                    {step.title}
                  </h3>
                  <p className="text-base text-[#FCFBF8]/75 leading-relaxed mb-8">
                    {step.description}
                  </p>
                  {idx < APPROACH_CONTENT.steps.length - 1 && (
                    <HairlineDraw className="bg-[#FCFBF8]/15" delay={0.05} />
                  )}
                </StaggerItem>
              ))}
            </StaggerGroup>
          </div>
        </div>
      </div>
    </section>
  );
}
