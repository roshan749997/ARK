import { useRef, useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { EASE_EDITORIAL, MaskedLineReveal } from '../motion/MotionPrimitives';
import { DoubleBufferedImage } from '../motion/DoubleBufferedImage';
import { WORK_CONTENT, type CaseStudy } from '../../data/homeContent';
import { gsap, useGSAP } from '../../lib/scrollEngine';

const WORK_IMAGES = WORK_CONTENT.cases.map((c) => c.image);

export function SelectedWork({ onSelectCase }: { onSelectCase?: (cs: CaseStudy) => void }) {
  const sectionRef = useRef<HTMLElement>(null);
  const pinWrapRef = useRef<HTMLDivElement>(null);
  const progressLineRef = useRef<HTMLDivElement>(null);
  const touchStartXRef = useRef<number | null>(null);
  const [{ activeProject, direction }, setProjectState] = useState({
    activeProject: 0,
    direction: 1,
  });
  const reduced = useReducedMotion();

  const selectProject = (nextIdx: number) => {
    setProjectState((prev) => {
      if (prev.activeProject === nextIdx) return prev;
      return {
        activeProject: nextIdx,
        direction: nextIdx > prev.activeProject ? 1 : -1,
      };
    });
  };

  useGSAP(
    () => {
      if (reduced || !sectionRef.current || !pinWrapRef.current) return;
      const mm = gsap.matchMedia();

      // Desktop: Choreographed project-focused pinned stage (height-aware)
      mm.add('(min-width: 1024px) and (min-height: 680px)', () => {
        const total = WORK_CONTENT.cases.length;
        gsap.to(
          {},
          {
            scrollTrigger: {
              trigger: pinWrapRef.current,
              start: 'top 84px',
              end: () => `+=${Math.round(window.innerHeight * 2.1)}`,
              pin: true,
              scrub: 0.45,
              invalidateOnRefresh: true,
              anticipatePin: 1,
              onUpdate: (self) => {
                const idx = Math.min(total - 1, Math.floor(self.progress * total * 0.999));
                selectProject(idx);
                if (progressLineRef.current) {
                  progressLineRef.current.style.transform = `scaleX(${Math.max(0.08, self.progress)})`;
                }
              },
            },
          }
        );
      });
    },
    { scope: sectionRef, dependencies: [reduced] }
  );

  const activeItem = WORK_CONTENT.cases[activeProject] ?? WORK_CONTENT.cases[0];

  return (
    <section
      id="work"
      ref={sectionRef}
      className="relative z-20 -mt-5 lg:mt-0 rounded-t-[24px] lg:rounded-none shadow-[0_-16px_40px_rgba(25,26,26,0.18)] lg:shadow-none py-12 md:py-20 bg-[#191A1A] text-[#FCFBF8] overflow-x-clip"
    >
      {/* Desktop Pinned Editorial Stage */}
      <div
        ref={pinWrapRef}
        className="max-w-[1440px] mx-auto px-[var(--content-gutter)] lg:h-[calc(100dvh-96px)] lg:min-h-[540px] flex flex-col justify-between gap-6"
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
                  style={{ transform: 'scaleX(0.25)' }}
                  className="w-full h-full bg-[#C70B3E] origin-left transition-transform duration-200"
                />
              </div>
              <div className="flex items-center gap-1.5">
                {WORK_CONTENT.cases.map((c, idx) => (
                  <button
                    key={c.number}
                    type="button"
                    onClick={() => selectProject(idx)}
                    aria-label={`Preview ${c.client}`}
                    className={`text-[10px] font-mono px-1.5 py-0.5 rounded transition-colors ${
                      idx === activeProject
                        ? 'bg-[#C70B3E] text-[#FCFBF8]'
                        : 'text-[#FCFBF8]/45 hover:text-[#FCFBF8]'
                    }`}
                  >
                    {c.number}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Desktop Choreographed Stage (~60% Visual / ~40% Supporting Content) */}
        <div className="hidden lg:grid lg:grid-cols-12 gap-10 xl:gap-12 items-center flex-1 min-h-0">
          <div className="lg:col-span-7 relative h-full max-h-[520px] rounded-2xl overflow-hidden bg-[#FCFBF8]/5 group">
            <button
              type="button"
              onClick={() => onSelectCase?.(activeItem)}
              aria-label={`Open case study for ${activeItem.client}`}
              className="relative w-full h-full block text-left focus:outline-none"
            >
              <DoubleBufferedImage
                src={activeItem.image}
                alt={activeItem.client}
                direction={direction}
                preloadSrcs={WORK_IMAGES}
                className="w-full h-full"
                imgClassName="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
              />
              <div className="absolute inset-0 z-20 bg-gradient-to-t from-[#191A1A]/60 via-transparent to-transparent pointer-events-none" />
              <span className="absolute top-5 left-5 z-20 font-serif text-4xl text-[#FCFBF8]/95 pointer-events-none">
                {activeItem.number}
              </span>
            </button>
          </div>

          <div className="lg:col-span-5 overflow-hidden">
            <AnimatePresence mode="wait" custom={direction}>
              <motion.div
                key={activeItem.number}
                initial={
                  reduced
                    ? { opacity: 1 }
                    : {
                        opacity: 0,
                        y: direction > 0 ? 16 : -16,
                      }
                }
                animate={{ opacity: 1, y: 0 }}
                exit={
                  reduced
                    ? { opacity: 0 }
                    : { opacity: 0, y: direction > 0 ? -12 : 12 }
                }
                transition={{ duration: 0.28, ease: EASE_EDITORIAL }}
                className="space-y-4"
              >
                <span className="text-xs uppercase tracking-[0.2em] text-[#C70B3E] font-medium block">
                  {activeItem.category}
                </span>
                <h3 className="font-serif text-4xl xl:text-5xl text-[#FCFBF8] leading-[1.08]">
                  {activeItem.client}
                </h3>
                <p className="text-base text-[#FCFBF8]/78 leading-relaxed max-w-lg">
                  {activeItem.description}
                </p>
                <button
                  type="button"
                  onClick={() => onSelectCase?.(activeItem)}
                  className="inline-flex items-center gap-2 pt-3 text-xs uppercase tracking-[0.18em] text-[#FCFBF8] hover:text-[#C70B3E] transition-colors group"
                >
                  <span>View Case Study</span>
                  <ArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </button>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        {/* Mobile Interactive Stage + Swipe Gesture + Project Index */}
        <div
          className="lg:hidden space-y-4"
          onTouchStart={(e) => {
            touchStartXRef.current = e.touches[0]?.clientX ?? null;
          }}
          onTouchEnd={(e) => {
            if (touchStartXRef.current === null) return;
            const endX = e.changedTouches[0]?.clientX ?? touchStartXRef.current;
            const dx = endX - touchStartXRef.current;
            touchStartXRef.current = null;
            if (Math.abs(dx) < 36) return;
            if (dx < 0 && activeProject < WORK_CONTENT.cases.length - 1) {
              selectProject(activeProject + 1);
            } else if (dx > 0 && activeProject > 0) {
              selectProject(activeProject - 1);
            }
          }}
        >
          <div className="flex items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <span className="text-xs font-mono text-[#FCFBF8]/90">
                0{activeProject + 1} / 0{WORK_CONTENT.cases.length}
              </span>
              <span className="text-[10px] uppercase tracking-[0.18em] text-[#FCFBF8]/45">
                · Swipe or tap
              </span>
            </div>
            <div className="flex items-center gap-1.5">
              {WORK_CONTENT.cases.map((c, idx) => (
                <button
                  key={c.number}
                  type="button"
                  onClick={() => selectProject(idx)}
                  aria-label={`Mobile preview ${c.client}`}
                  className={`text-[11px] font-mono px-2 py-1 rounded transition-colors ${
                    idx === activeProject
                      ? 'bg-[#C70B3E] text-[#FCFBF8]'
                      : 'bg-[#FCFBF8]/10 text-[#FCFBF8]/60'
                  }`}
                >
                  {c.number}
                </button>
              ))}
            </div>
          </div>

          <div className="w-full h-[2px] bg-[#FCFBF8]/15 overflow-hidden">
            <motion.div
              animate={{ scaleX: (activeProject + 1) / WORK_CONTENT.cases.length }}
              transition={{ duration: 0.35, ease: EASE_EDITORIAL }}
              className="w-full h-full bg-[#C70B3E] origin-left"
            />
          </div>

          <div className="relative aspect-[16/10] rounded-2xl overflow-hidden bg-[#FCFBF8]/5">
            <button
              type="button"
              onClick={() => onSelectCase?.(activeItem)}
              aria-label={`Open mobile case study for ${activeItem.client}`}
              className="relative w-full h-full block text-left focus:outline-none"
            >
              <DoubleBufferedImage
                src={activeItem.image}
                alt={activeItem.client}
                direction={direction}
                preloadSrcs={WORK_IMAGES}
                className="w-full h-full"
              />
              <div className="absolute inset-0 z-20 bg-gradient-to-t from-[#191A1A]/60 via-transparent to-transparent pointer-events-none" />
              <span className="absolute top-3.5 left-4 z-20 font-serif text-3xl text-[#FCFBF8]/95 pointer-events-none">
                {activeItem.number}
              </span>
            </button>
          </div>

          <div className="overflow-hidden min-h-[168px]">
            <AnimatePresence mode="wait" custom={direction}>
              <motion.div
                key={`mobile-${activeItem.number}`}
                initial={reduced ? { opacity: 1 } : { opacity: 0, y: direction > 0 ? 14 : -14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reduced ? { opacity: 0 } : { opacity: 0, y: direction > 0 ? -10 : 10 }}
                transition={{ duration: 0.25, ease: EASE_EDITORIAL }}
                className="space-y-2.5"
              >
                <span className="text-[11px] uppercase tracking-[0.2em] text-[#C70B3E] font-medium block">
                  {activeItem.category}
                </span>
                <h3 className="font-serif text-3xl text-[#FCFBF8] leading-tight">
                  {activeItem.client}
                </h3>
                <p className="text-sm text-[#FCFBF8]/75 leading-relaxed">
                  {activeItem.description}
                </p>
                <button
                  type="button"
                  onClick={() => onSelectCase?.(activeItem)}
                  className="inline-flex items-center gap-2 pt-1.5 text-xs uppercase tracking-[0.18em] text-[#FCFBF8] active:text-[#C70B3E]"
                >
                  <span>View Case Study</span>
                  <ArrowUpRight className="w-4 h-4" />
                </button>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
