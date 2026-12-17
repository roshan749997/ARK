import { useRef, useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { useReducedMotion } from 'framer-motion';
import { MaskedLineReveal } from '../motion/MotionPrimitives';
import { WORK_CONTENT, type CaseStudy } from '../../data/homeContent';
import { gsap, useGSAP } from '../../lib/scrollEngine';

export function SelectedWork({ onSelectCase }: { onSelectCase?: (cs: CaseStudy) => void }) {
  const sectionRef = useRef<HTMLElement>(null);
  const pinWrapRef = useRef<HTMLDivElement>(null);
  const viewportBoxRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const progressLineRef = useRef<HTMLDivElement>(null);
  const [activeProject, setActiveProject] = useState(0);
  const reduced = useReducedMotion();

  useGSAP(
    () => {
      if (reduced || !sectionRef.current || !trackRef.current || !pinWrapRef.current || !viewportBoxRef.current) return;
      const mm = gsap.matchMedia();

      // Desktop: Pinned horizontal showcase — each slide matches viewportBoxRef width so zero text is ever clipped
      mm.add('(min-width: 1024px) and (min-height: 680px)', () => {
        const track = trackRef.current!;
        const box = viewportBoxRef.current!;
        const totalCards = WORK_CONTENT.cases.length;

        const syncCardWidths = () => {
          const w = box.clientWidth;
          track.querySelectorAll<HTMLElement>('[data-work-slide]').forEach((el) => {
            el.style.width = `${w}px`;
          });
        };
        syncCardWidths();

        const getDistance = () => {
          syncCardWidths();
          return Math.max(0, track.scrollWidth - box.clientWidth);
        };

        gsap.to(track, {
          x: () => -getDistance(),
          ease: 'none',
          scrollTrigger: {
            trigger: pinWrapRef.current,
            start: 'top 76px',
            end: () => `+=${getDistance()}`,
            pin: true,
            scrub: 0.7,
            invalidateOnRefresh: true,
            anticipatePin: 1,
            onRefresh: syncCardWidths,
            onUpdate: (self) => {
              const idx = Math.min(totalCards - 1, Math.round(self.progress * (totalCards - 1)));
              setActiveProject(idx);
              if (progressLineRef.current) {
                progressLineRef.current.style.transform = `scaleX(${Math.max(0.06, self.progress)})`;
              }
            },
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
      className="py-16 md:py-24 bg-[#191A1A] text-[#FCFBF8] overflow-x-clip"
    >
      {/* Pinned Viewport Container on Desktop */}
      <div
        ref={pinWrapRef}
        className="max-w-[1440px] mx-auto px-[var(--content-gutter)] lg:min-h-[calc(100dvh-84px)] flex flex-col justify-between gap-6"
      >
        {/* Top Editorial Header + Project Progress Rail */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-end">
          <div className="lg:col-span-6">
            <span className="text-xs uppercase tracking-[0.22em] text-[#C70B3E] font-medium block mb-2">
              {WORK_CONTENT.eyebrow}
            </span>
            <MaskedLineReveal>
              <h2 className="font-serif text-4xl sm:text-5xl leading-[1.04] text-[#FCFBF8]">
                {WORK_CONTENT.headline}
              </h2>
            </MaskedLineReveal>
          </div>
          <div className="lg:col-span-6 flex flex-col lg:items-end gap-3">
            <p className="text-sm md:text-base text-[#FCFBF8]/70 leading-relaxed max-w-md lg:text-right">
              {WORK_CONTENT.description}
            </p>
            <div className="hidden lg:flex items-center gap-4 w-full max-w-xs">
              <span className="text-xs font-mono text-[#FCFBF8]/90 shrink-0">
                0{activeProject + 1} / 0{WORK_CONTENT.cases.length}
              </span>
              <div className="flex-1 h-[2px] bg-[#FCFBF8]/15 overflow-hidden">
                <div
                  ref={progressLineRef}
                  style={{ transform: 'scaleX(0.05)' }}
                  className="w-full h-full bg-[#C70B3E] origin-left"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Mobile swipe hint */}
        <div className="flex lg:hidden items-center justify-between text-[11px] uppercase tracking-[0.2em] text-[#FCFBF8]/50">
          <span>Selected engagements</span>
          <span>Swipe →</span>
        </div>

        {/* Horizontal Track: One Dominant Unclipped Project per Viewport Step */}
        <div
          ref={viewportBoxRef}
          className="overflow-x-auto lg:overflow-hidden -mx-5 px-5 lg:mx-0 lg:px-0"
        >
          <div
            ref={trackRef}
            className="flex gap-6 lg:gap-0 snap-x snap-mandatory lg:snap-none pb-2 lg:pb-0 w-max will-change-transform"
          >
            {WORK_CONTENT.cases.map((item) => (
              <article
                key={item.number}
                data-work-slide
                className="group w-[86vw] sm:w-[74vw] lg:w-full lg:pr-4 shrink-0 snap-center"
              >
                <button
                  type="button"
                  onClick={() => onSelectCase?.(item)}
                  className="w-full text-left grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-8 items-center focus:outline-none"
                >
                  <div className="lg:col-span-7 relative aspect-[16/10] rounded-2xl overflow-hidden bg-[#FCFBF8]/5">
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
                  </div>

                  <div className="lg:col-span-5 space-y-3">
                    <span className="text-xs uppercase tracking-[0.2em] text-[#C70B3E] font-medium block">
                      {item.category}
                    </span>
                    <h3 className="font-serif text-3xl md:text-4xl text-[#FCFBF8] leading-tight">
                      {item.client}
                    </h3>
                    <p className="text-sm md:text-base text-[#FCFBF8]/75 leading-relaxed">
                      {item.description}
                    </p>
                    <span className="inline-flex items-center gap-2 pt-2 text-xs uppercase tracking-[0.18em] text-[#FCFBF8] group-hover:text-[#C70B3E] transition-colors">
                      <span>View Case Study</span>
                      <ArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </span>
                  </div>
                </button>
              </article>
            ))}
          </div>
        </div>

        {/* Bottom Discretion Note */}
        <div className="pt-5 border-t border-[#FCFBF8]/15 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
          <p className="text-xs sm:text-sm text-[#FCFBF8]/60 italic">{WORK_CONTENT.note}</p>
          <a
            href="#contact"
            className="inline-flex items-center gap-2 text-xs sm:text-sm font-medium text-[#FCFBF8] hover:text-[#C70B3E] transition-colors shrink-0"
          >
            <span>Discuss a mandate</span>
            <ArrowUpRight className="w-4 h-4" />
          </a>
        </div>
      </div>
    </section>
  );
}
