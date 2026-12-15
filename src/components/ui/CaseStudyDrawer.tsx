import { useEffect, useRef } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { ArrowUpRight, X } from 'lucide-react';
import type { CaseStudy } from '../../data/homeContent';
import { EASE_EDITORIAL } from '../motion/MotionPrimitives';

interface CaseStudyDrawerProps {
  caseStudy: CaseStudy | null;
  onClose: () => void;
  onDiscussBrief: (clientName: string) => void;
}

export function CaseStudyDrawer({ caseStudy, onClose, onDiscussBrief }: CaseStudyDrawerProps) {
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const reduced = useReducedMotion();

  useEffect(() => {
    if (!caseStudy) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeBtnRef.current?.focus();

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKey);
    };
  }, [caseStudy, onClose]);

  return (
    <AnimatePresence>
      {caseStudy && (
        <div
          className="fixed inset-0 z-[70] flex justify-end"
          role="dialog"
          aria-modal="true"
          aria-label={`Case study: ${caseStudy.client}`}
        >
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={onClose}
            className="fixed inset-0 bg-[#191A1A]/65 backdrop-blur-sm"
          />

          {/* Drawer Panel */}
          <motion.div
            initial={reduced ? { opacity: 0 } : { x: '100%' }}
            animate={reduced ? { opacity: 1 } : { x: 0 }}
            exit={reduced ? { opacity: 0 } : { x: '100%' }}
            transition={{ duration: 0.42, ease: EASE_EDITORIAL }}
            className="relative z-10 w-full md:max-w-2xl bg-[#FCFBF8] text-[#191A1A] h-full flex flex-col shadow-2xl"
          >
            {/* Header */}
            <div className="px-5 sm:px-8 py-5 border-b border-[#191A1A]/10 flex items-center justify-between gap-4 shrink-0">
              <div className="flex items-center gap-3">
                <span className="font-serif text-xl text-[#C70B3E]">{caseStudy.number}</span>
                <span className="text-[11px] uppercase tracking-[0.2em] text-[#6C6C68] font-medium">
                  {caseStudy.category}
                </span>
              </div>
              <button
                ref={closeBtnRef}
                type="button"
                onClick={onClose}
                aria-label="Close case study"
                className="p-2.5 rounded-full border border-[#191A1A]/15 hover:bg-[#E9E7E1] transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Scrollable Editorial Body */}
            <div className="flex-1 overflow-y-auto px-5 sm:px-8 py-6 space-y-8">
              <div className="space-y-3">
                <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl text-[#191A1A] leading-tight">
                  {caseStudy.client}
                </h2>
                <p className="font-serif text-xl sm:text-2xl text-[#6C6C68] leading-snug">
                  {caseStudy.subtitle}
                </p>
              </div>

              <motion.div
                initial={reduced ? { opacity: 1 } : { opacity: 0, clipPath: 'inset(6% 0% 0% 0%)' }}
                animate={{ opacity: 1, clipPath: 'inset(0% 0% 0% 0%)' }}
                transition={{ duration: 0.65, ease: EASE_EDITORIAL }}
                className="aspect-[16/10] rounded-2xl overflow-hidden bg-[#E9E7E1]"
              >
                <img
                  src={caseStudy.image}
                  alt={caseStudy.client}
                  className="w-full h-full object-cover"
                />
              </motion.div>

              <div className="space-y-6 divide-y divide-[#191A1A]/10">
                <div className="pt-2 space-y-2">
                  <p className="text-xs uppercase tracking-[0.18em] text-[#C70B3E] font-medium">
                    The context
                  </p>
                  <p className="text-sm sm:text-base text-[#191A1A]/85 leading-relaxed">
                    {caseStudy.context}
                  </p>
                </div>

                <div className="pt-6 space-y-2">
                  <p className="text-xs uppercase tracking-[0.18em] text-[#C70B3E] font-medium">
                    Ark's work
                  </p>
                  <p className="text-sm sm:text-base text-[#191A1A]/85 leading-relaxed">
                    {caseStudy.arksWork}
                  </p>
                </div>

                <div className="pt-6 space-y-2">
                  <p className="text-xs uppercase tracking-[0.18em] text-[#C70B3E] font-medium">
                    What the work established
                  </p>
                  <p className="text-sm sm:text-base text-[#191A1A]/85 leading-relaxed">
                    {caseStudy.established}
                  </p>
                </div>

                <div className="pt-6 space-y-3">
                  <p className="text-xs uppercase tracking-[0.18em] text-[#6C6C68] font-medium">
                    Work delivered
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {caseStudy.deliverables.map((d) => (
                      <span
                        key={d}
                        className="px-3.5 py-1.5 rounded-full bg-[#E9E7E1]/70 border border-[#191A1A]/10 text-xs font-medium text-[#191A1A]"
                      >
                        {d}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Footer CTA */}
            <div className="px-5 sm:px-8 py-4 pb-[max(1rem,env(safe-area-inset-bottom))] border-t border-[#191A1A]/10 bg-[#FCFBF8] flex items-center justify-between gap-4 shrink-0">
              <span className="text-xs text-[#6C6C68]">Interested in a similar mandate?</span>
              <button
                type="button"
                onClick={() => onDiscussBrief(caseStudy.client)}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-[#191A1A] text-[#FCFBF8] text-xs sm:text-sm font-medium hover:bg-[#C70B3E] transition-colors"
              >
                <span>Discuss a similar brief</span>
                <ArrowUpRight className="w-4 h-4" />
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
