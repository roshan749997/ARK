import { motion } from 'framer-motion';
import { Reveal } from '../motion/Reveal';
import {
  StaggerGroup,
  StaggerItem,
  HairlineDraw,
  AnimatedCounter,
  StaggerWords,
  ScrollScrubScale,
  EASE_EDITORIAL,
} from '../motion/MotionPrimitives';
import { WHY_ARK_CONTENT } from '../../data/homeContent';

export function WhyArk() {
  return (
    <section id="why-ark" className="py-16 md:py-32 bg-[#E9E7E1]/50 border-y border-[#191A1A]/10">
      <div className="max-w-[1440px] mx-auto px-5 sm:px-6 md:px-12 space-y-12 md:space-y-20">
        {/* Principle Banner */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 md:gap-8 items-end pb-10 md:pb-16 border-b border-[#191A1A]/15">
          <div className="lg:col-span-7">
            <Reveal>
              <span className="text-xs uppercase tracking-[0.22em] text-[#C70B3E] font-medium block mb-3">
                The principle behind our work
              </span>
            </Reveal>
            <h2 className="font-serif text-4xl sm:text-5xl md:text-6xl leading-[1.04] text-[#191A1A]">
              <StaggerWords text={WHY_ARK_CONTENT.principle} />
            </h2>
          </div>
          <div className="lg:col-span-5">
            <Reveal delay={0.1}>
              <p className="text-base sm:text-lg md:text-xl text-[#6C6C68] leading-relaxed">
                {WHY_ARK_CONTENT.principleSub}
              </p>
            </Reveal>
          </div>
        </div>

        {/* Approved Source Statistics — Dalgona-inspired High-Contrast Editorial Strip */}
        <ScrollScrubScale>
          <StaggerGroup className="grid grid-cols-2 lg:grid-cols-4 gap-px bg-[#191A1A]/15 rounded-2xl overflow-hidden border border-[#191A1A]/15">
          {WHY_ARK_CONTENT.stats.map((stat, idx) => {
            const isDark = idx > 0;
            return (
              <StaggerItem
                key={stat.label}
                className={`p-6 sm:p-8 space-y-3 ${
                  isDark ? 'bg-[#191A1A] text-[#FCFBF8]' : 'bg-[#FCFBF8] text-[#191A1A]'
                }`}
              >
                <p className="font-serif text-4xl sm:text-5xl md:text-6xl">
                  <AnimatedCounter value={stat.value} />
                </p>
                <p
                  className={`text-xs sm:text-sm leading-snug ${
                    isDark ? 'text-[#FCFBF8]/70' : 'text-[#6C6C68]'
                  }`}
                >
                  {stat.label}
                </p>
              </StaggerItem>
            );
          })}
          </StaggerGroup>
        </ScrollScrubScale>

        {/* Differentiators */}
        <div className="space-y-6 md:space-y-10 pt-2 md:pt-8">
          <div className="flex items-end justify-between gap-4">
            <Reveal>
              <span className="text-xs uppercase tracking-[0.2em] text-[#6C6C68] font-medium block mb-2">
                {WHY_ARK_CONTENT.eyebrow}
              </span>
              <h3 className="font-serif text-3xl md:text-4xl text-[#191A1A]">
                {WHY_ARK_CONTENT.headline}
              </h3>
            </Reveal>
            <span className="md:hidden text-[11px] uppercase tracking-[0.18em] text-[#6C6C68] shrink-0">
              Swipe →
            </span>
          </div>

          {/* Mobile horizontal snap deck */}
          <div className="flex md:hidden overflow-x-auto snap-x snap-mandatory gap-4 -mx-5 px-5 pb-2">
            {WHY_ARK_CONTENT.differentiators.map((diff, idx) => (
              <motion.div
                key={diff.title}
                initial={{ opacity: 0, scale: 0.94, y: 18 }}
                whileInView={{ opacity: 1, scale: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5, delay: idx * 0.06, ease: EASE_EDITORIAL }}
                className="w-[80vw] shrink-0 snap-center p-6 rounded-2xl bg-[#FCFBF8] border border-[#191A1A]/10 space-y-2.5"
              >
                <span className="text-[#C70B3E] text-lg font-serif block">✳</span>
                <h4 className="font-serif text-2xl text-[#191A1A]">{diff.title}</h4>
                <p className="text-sm text-[#6C6C68] leading-relaxed">{diff.description}</p>
              </motion.div>
            ))}
          </div>

          {/* Desktop 2-column grid */}
          <StaggerGroup className="hidden md:grid grid-cols-2 gap-x-12 gap-y-10">
            {WHY_ARK_CONTENT.differentiators.map((diff, idx) => (
              <StaggerItem key={diff.title} className="space-y-3">
                <HairlineDraw delay={idx * 0.05} />
                <div className="pt-5 space-y-3 group">
                  <motion.span
                    initial={{ rotate: -60, scale: 0.7 }}
                    whileInView={{ rotate: 0, scale: 1 }}
                    viewport={{ once: false, amount: 0.2 }}
                    whileHover={{ rotate: 90, scale: 1.25 }}
                    transition={{ type: 'spring', stiffness: 220, damping: 16 }}
                    className="text-[#C70B3E] text-xl font-serif inline-block"
                  >
                    ✳
                  </motion.span>
                  <h4 className="font-serif text-2xl text-[#191A1A]">{diff.title}</h4>
                  <p className="text-base text-[#6C6C68] leading-relaxed">{diff.description}</p>
                </div>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </div>
      </div>
    </section>
  );
}
