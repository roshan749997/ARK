import { useRef } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { useReducedMotion } from 'framer-motion';
import { MaskedLineReveal } from '../motion/MotionPrimitives';
import { WORK_CONTENT, type CaseStudy } from '../../data/homeContent';
import { gsap, useGSAP } from '../../lib/scrollEngine';

export function SelectedWork({ onSelectCase }: { onSelectCase?: (cs: CaseStudy) => void }) {
  const sectionRef = useRef<HTMLElement>(null);
  const pinWrapRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();

  useGSAP(
    () => {
      if (reduced || !sectionRef.current || !trackRef.current || !pinWrapRef.current) return;
      const mm = gsap.matchMedia();

      // Desktop: Scroll-controlled horizontal portfolio showcase
      mm.add('(min-width: 1024px)', () => {
        const track = trackRef.current!;
        const wrap = pinWrapRef.current!;
        const getDistance = () => Math.max(0, track.scrollWidth - wrap.clientWidth + 48);

        gsap.to(track, {
          x: () => -getDistance(),
          ease: 'none',
          scrollTrigger: {
            trigger: pinWrapRef.current,
            start: 'top 10%',
            end: () => `+=${getDistance()}`,
            pin: true,
            scrub: 0.75,
            invalidateOnRefresh: true,
            anticipatePin: 1,
          },
        });
      });
    },
    { scope: sectionRef, dependencies: [reduced] }
  );

  return (
    <section
      id="work"
      ref={sectionRef}
      className="py-20 md:py-28 bg-[#191A1A] text-[#FCFBF8] overflow-x-clip"
    >
      <div className="max-w-[1440px] mx-auto px-5 sm:px-6 md:px-12 mb-10 md:mb-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end">
          <div className="lg:col-span-7">
            <span className="text-xs uppercase tracking-[0.22em] text-[#C70B3E] font-medium block mb-3">
              {WORK_CONTENT.eyebrow}
            </span>
            <MaskedLineReveal>
              <h2 className="font-serif text-4xl sm:text-5xl md:text-6xl leading-[1.04] text-[#FCFBF8]">
                {WORK_CONTENT.headline}
              </h2>
            </MaskedLineReveal>
          </div>
          <div className="lg:col-span-5">
            <p className="text-sm sm:text-base md:text-lg text-[#FCFBF8]/75 leading-relaxed">
              {WORK_CONTENT.description}
            </p>
          </div>
        </div>
      </div>

      {/* Desktop Pinned Horizontal Track / Mobile Native Snap Swipe */}
      <div ref={pinWrapRef} className="max-w-[1440px] mx-auto px-5 sm:px-6 md:px-12">
        {/* Mobile swipe hint */}
        <div className="flex lg:hidden items-center justify-between text-[11px] uppercase tracking-[0.2em] text-[#FCFBF8]/50 mb-4">
          <span>Selected engagements</span>
          <span>Swipe →</span>
        </div>

        <div
          ref={trackRef}
          className="flex gap-6 lg:gap-12 overflow-x-auto lg:overflow-visible snap-x snap-mandatory -mx-5 px-5 lg:mx-0 lg:px-0 pb-4 lg:pb-0 will-change-transform"
        >
          {WORK_CONTENT.cases.map((item) => (
            <article
              key={item.number}
              className="group w-[84vw] sm:w-[70vw] lg:w-[46vw] lg:max-w-[660px] shrink-0 snap-center"
            >
              <button
                type="button"
                onClick={() => onSelectCase?.(item)}
                className="w-full text-left space-y-5 focus:outline-none"
              >
                <div className="relative aspect-[16/10] rounded-2xl overflow-hidden bg-[#FCFBF8]/5">
                  <img
                    src={item.image}
                    alt={item.client}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#191A1A]/50 via-transparent to-transparent" />
                  <span className="absolute top-4 left-4 font-serif text-3xl text-[#FCFBF8]/90">
                    {item.number}
                  </span>
                  <div className="hidden md:flex absolute bottom-4 right-4 items-center gap-1.5 px-4 py-2 rounded-full bg-[#C70B3E] text-[#FCFBF8] text-xs font-medium opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300">
                    <span>View Case Study</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </div>
                </div>

                <div className="space-y-2">
                  <div className="flex items-center justify-between gap-4">
                    <span className="text-xs uppercase tracking-[0.2em] text-[#C70B3E] font-medium">
                      {item.category}
                    </span>
                    <ArrowUpRight className="w-4 h-4 text-[#FCFBF8]/50 group-hover:text-[#FCFBF8] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </div>
                  <h3 className="font-serif text-3xl md:text-4xl text-[#FCFBF8]">
                    {item.client}
                  </h3>
                  <p className="text-sm md:text-base text-[#FCFBF8]/70 leading-relaxed max-w-xl">
                    {item.description}
                  </p>
                </div>
              </button>
            </article>
          ))}
        </div>

        <div className="mt-10 pt-8 border-t border-[#FCFBF8]/15 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <p className="text-sm text-[#FCFBF8]/60 italic">{WORK_CONTENT.note}</p>
          <a
            href="#contact"
            className="inline-flex items-center gap-2 text-sm font-medium text-[#FCFBF8] hover:text-[#C70B3E] transition-colors shrink-0"
          >
            <span>Discuss a mandate</span>
            <ArrowUpRight className="w-4 h-4" />
          </a>
        </div>
      </div>
    </section>
  );
}
