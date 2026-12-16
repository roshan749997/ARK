import { motion } from 'framer-motion';
import { Reveal } from '../motion/Reveal';
import {
  MaskedTextReveal,
  StaggerGroup,
  StaggerItem,
  HairlineDraw,
  EASE_EDITORIAL,
} from '../motion/MotionPrimitives';
import { CHALLENGES_CONTENT } from '../../data/homeContent';

export function CommunicationChallenges() {
  return (
    <section id="challenges" className="py-16 md:py-28 bg-[#E9E7E1]/55 border-y border-[#191A1A]/10">
      <div className="max-w-[1440px] mx-auto px-5 sm:px-6 md:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-16 items-start">
          {/* Left Sticky Editorial Header */}
          <div className="lg:col-span-5 lg:sticky lg:top-28 space-y-4 md:space-y-6">
            <Reveal>
              <span className="text-xs uppercase tracking-[0.22em] text-[#C70B3E] font-medium block mb-3">
                {CHALLENGES_CONTENT.eyebrow}
              </span>
            </Reveal>
            <MaskedTextReveal>
              <h2 className="font-serif text-4xl sm:text-5xl md:text-6xl leading-[1.04] text-[#191A1A]">
                {CHALLENGES_CONTENT.headline}
              </h2>
            </MaskedTextReveal>
            <Reveal delay={0.12}>
              <p className="text-base md:text-lg text-[#6C6C68] leading-relaxed max-w-md">
                {CHALLENGES_CONTENT.subheadline}
              </p>
            </Reveal>
          </div>

          {/* Mobile Horizontal Snap-Scroll Deck */}
          <div className="lg:hidden space-y-3">
            <div className="flex items-center justify-between text-[11px] uppercase tracking-[0.2em] text-[#6C6C68]">
              <span>Three pillars</span>
              <span>Swipe →</span>
            </div>
            <div className="flex overflow-x-auto snap-x snap-mandatory gap-4 -mx-5 px-5 pb-2">
              {CHALLENGES_CONTENT.items.map((item, idx) => (
                <motion.div
                  key={item.number}
                  initial={{ opacity: 0, scale: 0.94, y: 20 }}
                  whileInView={{ opacity: 1, scale: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.55, delay: idx * 0.08, ease: EASE_EDITORIAL }}
                  whileTap={{ scale: 0.98 }}
                  className="w-[82vw] shrink-0 snap-center p-6 rounded-2xl bg-[#FCFBF8] border border-[#191A1A]/10 space-y-3"
                >
                  <div className="flex items-center gap-2.5">
                    <motion.span
                      initial={{ scale: 0.7, opacity: 0 }}
                      whileInView={{ scale: 1, opacity: 1 }}
                      viewport={{ once: false, amount: 0.2 }}
                      transition={{ type: 'spring', stiffness: 240, damping: 16 }}
                      className="font-serif text-2xl text-[#C70B3E] inline-block"
                    >
                      {item.number}
                    </motion.span>
                    <span className="text-[11px] uppercase tracking-[0.18em] text-[#6C6C68] font-medium">
                      / {item.tag}
                    </span>
                  </div>
                  <h3 className="font-serif text-2xl text-[#191A1A] leading-snug">{item.title}</h3>
                  <p className="text-sm text-[#6C6C68] leading-relaxed">{item.description}</p>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Desktop Staggered Editorial Sequence */}
          <div className="hidden lg:block lg:col-span-7">
            <HairlineDraw />
            <StaggerGroup>
              {CHALLENGES_CONTENT.items.map((item) => (
                <StaggerItem key={item.number} className="py-10 md:py-12 group">
                  <div className="grid grid-cols-12 gap-8 items-start pb-10">
                    <div className="col-span-4 flex items-center gap-3">
                      <span className="font-serif text-3xl text-[#C70B3E] transition-transform duration-300 group-hover:translate-x-1">
                        {item.number}
                      </span>
                      <span className="text-xs uppercase tracking-[0.2em] text-[#6C6C68] font-medium">
                        / {item.tag}
                      </span>
                    </div>
                    <div className="col-span-8 space-y-3">
                      <h3 className="font-serif text-2xl md:text-3xl text-[#191A1A] leading-snug">
                        {item.title}
                      </h3>
                      <p className="text-base text-[#6C6C68] leading-relaxed">{item.description}</p>
                    </div>
                  </div>
                  <HairlineDraw />
                </StaggerItem>
              ))}
            </StaggerGroup>
          </div>
        </div>
      </div>
    </section>
  );
}
