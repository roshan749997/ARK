import { motion, useScroll, useTransform, useReducedMotion } from 'framer-motion';
import { useRef } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { Reveal } from '../motion/Reveal';
import { ClipImageReveal, MaskedTextReveal, ScrollScrubScale } from '../motion/MotionPrimitives';
import { WORK_CONTENT, type CaseStudy } from '../../data/homeContent';

export function SelectedWork({ onSelectCase }: { onSelectCase?: (cs: CaseStudy) => void }) {
  const gridRef = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: gridRef,
    offset: ['start end', 'end start'],
  });
  const evenColY = useTransform(scrollYProgress, [0, 1], reduced ? [0, 0] : [28, -28]);
  const oddColY = useTransform(scrollYProgress, [0, 1], reduced ? [0, 0] : [-12, 16]);
  return (
    <section id="work" className="py-20 md:py-32 bg-[#191A1A] text-[#FCFBF8]">
      <div className="max-w-[1440px] mx-auto px-6 md:px-12 space-y-16">
        {/* Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
          <div className="lg:col-span-7">
            <Reveal>
              <span className="text-xs uppercase tracking-[0.22em] text-[#C70B3E] font-medium block mb-4">
                {WORK_CONTENT.eyebrow}
              </span>
            </Reveal>
            <MaskedTextReveal>
              <h2 className="font-serif text-4xl sm:text-5xl md:text-6xl leading-[1.04] text-[#FCFBF8]">
                {WORK_CONTENT.headline}
              </h2>
            </MaskedTextReveal>
          </div>
          <div className="lg:col-span-5">
            <Reveal delay={0.1}>
              <p className="text-base md:text-lg text-[#FCFBF8]/75 leading-relaxed">
                {WORK_CONTENT.description}
              </p>
            </Reveal>
          </div>
        </div>

        {/* Mobile swipe hint */}
        <div className="flex md:hidden items-center justify-between text-[11px] uppercase tracking-[0.2em] text-[#FCFBF8]/50">
          <span>Selected engagements</span>
          <span>Swipe →</span>
        </div>

        {/* Editorial Case Studies: Horizontal snap-scroll on mobile, 2-col asymmetric parallax grid on desktop */}
        <div
          ref={gridRef}
          className="flex md:grid md:grid-cols-2 gap-5 md:gap-10 lg:gap-14 overflow-x-auto md:overflow-visible snap-x snap-mandatory -mx-6 px-6 md:mx-0 md:px-0 pb-4 md:pb-0"
        >
          {WORK_CONTENT.cases.map((item, idx) => (
            <motion.div
              key={item.number}
              style={{ y: idx % 2 === 1 ? evenColY : oddColY }}
              initial={{ opacity: 0, y: 40, scale: 0.95 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: false, amount: 0.12 }}
              transition={{ type: 'spring', stiffness: 110, damping: 18, delay: idx * 0.08 }}
              whileHover={{ y: -8 }}
              whileTap={{ scale: 0.98 }}
              className="group space-y-4 md:space-y-5 w-[82vw] sm:w-[70vw] md:w-auto shrink-0 snap-center will-change-transform"
            >
              <button
                type="button"
                onClick={() => onSelectCase?.(item)}
                className="w-full text-left space-y-4 md:space-y-5 focus:outline-none"
              >
                <ScrollScrubScale>
                  <div className="relative rounded-2xl overflow-hidden">
                    <ClipImageReveal
                      src={item.image}
                      alt={item.client}
                      aspectClass="aspect-[16/10]"
                      delay={idx * 0.06}
                      className="rounded-2xl transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                    />
                    <div className="absolute top-4 left-4 px-3 py-1 rounded-full bg-[#191A1A]/75 backdrop-blur-sm text-xs font-medium text-[#FCFBF8]">
                      {item.number}
                    </div>
                    <div className="hidden md:flex absolute bottom-4 right-4 items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#C70B3E] text-[#FCFBF8] text-xs font-medium opacity-0 translate-y-3 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300">
                      <span>View Case Study</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </div>
                  </div>
                </ScrollScrubScale>

                <div className="space-y-2 pt-1">
                  <div className="flex items-center justify-between gap-4">
                    <span className="text-xs uppercase tracking-[0.2em] text-[#C70B3E] font-medium">
                      {item.category}
                    </span>
                    <ArrowUpRight className="w-4 h-4 text-[#FCFBF8]/50 group-hover:text-[#FCFBF8] transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </div>
                  <h3 className="font-serif text-3xl text-[#FCFBF8] group-hover:text-[#FCFBF8]/90">
                    {item.client}
                  </h3>
                  <p className="text-sm md:text-base text-[#FCFBF8]/70 leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </button>
            </motion.div>
          ))}
        </div>

        <Reveal className="pt-8 border-t border-[#FCFBF8]/15 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <p className="text-sm text-[#FCFBF8]/60 italic">{WORK_CONTENT.note}</p>
          <a
            href="#contact"
            className="inline-flex items-center gap-2 text-sm font-medium text-[#FCFBF8] hover:text-[#C70B3E] transition-colors shrink-0"
          >
            <span>Discuss a mandate</span>
            <ArrowUpRight className="w-4 h-4" />
          </a>
        </Reveal>
      </div>
    </section>
  );
}
