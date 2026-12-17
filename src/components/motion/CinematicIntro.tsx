import { useEffect, useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { EASE_EDITORIAL } from './MotionPrimitives';

const INTRO_SESSION_KEY = 'ark_intro_seen_v1';

/**
 * Directed 1.1s brand opening choreography:
 * 1. Original ARK logo emerges through a refined mask.
 * 2. Crimson hairline expands across the viewport.
 * 3. Top & bottom editorial panels part outward to unveil the Hero.
 * Skips automatically on repeat visits in the same session and prefers-reduced-motion.
 */
export function CinematicIntro() {
  const reduced = useReducedMotion();
  const [show, setShow] = useState(() => {
    if (typeof window === 'undefined') return false;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return false;
    try {
      return !sessionStorage.getItem(INTRO_SESSION_KEY);
    } catch {
      return true;
    }
  });

  useEffect(() => {
    if (!show || reduced) {
      setShow(false);
      return;
    }
    try {
      sessionStorage.setItem(INTRO_SESSION_KEY, '1');
    } catch {
      // ignore storage restrictions
    }
    const timer = setTimeout(() => setShow(false), 1150);
    return () => clearTimeout(timer);
  }, [show, reduced]);

  return (
    <AnimatePresence>
      {show && (
        <div
          aria-hidden="true"
          className="fixed inset-0 z-[100] pointer-events-none flex flex-col"
        >
          {/* Top split editorial panel */}
          <motion.div
            initial={{ y: '0%' }}
            exit={{ y: '-100%' }}
            transition={{ duration: 0.72, ease: EASE_EDITORIAL }}
            className="flex-1 bg-[#191A1A]"
          />

          {/* Bottom split editorial panel */}
          <motion.div
            initial={{ y: '0%' }}
            exit={{ y: '100%' }}
            transition={{ duration: 0.72, ease: EASE_EDITORIAL }}
            className="flex-1 bg-[#191A1A]"
          />

          {/* Centered Brand Mark + Expanding Crimson Hairline */}
          <motion.div
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35, ease: EASE_EDITORIAL }}
            className="absolute inset-0 flex flex-col items-center justify-center px-6"
          >
            <div className="overflow-hidden mb-5">
              <motion.div
                initial={{ y: '100%', opacity: 0 }}
                animate={{ y: '0%', opacity: 1 }}
                transition={{ duration: 0.55, ease: EASE_EDITORIAL }}
                className="bg-[#FCFBF8] px-4 py-2 rounded-lg"
              >
                <img
                  src="/images/ref_asset_0.webp"
                  alt="Ark, The Communication Company"
                  className="h-9 sm:h-10 w-auto object-contain"
                />
              </motion.div>
            </div>

            <motion.div
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 0.75, delay: 0.15, ease: EASE_EDITORIAL }}
              className="w-40 sm:w-56 h-[1.5px] bg-[#C70B3E] origin-center"
            />
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
