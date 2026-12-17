import {
  motion,
  useScroll,
  useSpring,
  useMotionValue,
  useReducedMotion,
  useInView,
  animate,
} from 'framer-motion';
import { useEffect, useRef, useState, type ReactNode, type MouseEvent } from 'react';

export const EASE_EDITORIAL = [0.22, 1, 0.36, 1] as const;

interface MaskedLineProps {
  children: ReactNode;
  delay?: number;
  className?: string;
}

/**
 * Editorial masked upward line reveal. Clean cubic-bezier, no bounce.
 */
export function MaskedLineReveal({ children, delay = 0, className = '' }: MaskedLineProps) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.08 });
  const reduced = useReducedMotion();

  return (
    <div ref={ref} className={`overflow-hidden ${className}`}>
      <motion.div
        initial={reduced ? { opacity: 1, y: 0 } : { opacity: 0, y: '100%' }}
        animate={inView || reduced ? { opacity: 1, y: 0 } : { opacity: 0, y: '100%' }}
        transition={{ duration: 0.85, delay, ease: EASE_EDITORIAL }}
      >
        {children}
      </motion.div>
    </div>
  );
}

interface EditorialImageMaskProps {
  src: string;
  alt: string;
  className?: string;
  aspectClass?: string;
  priority?: boolean;
  delay?: number;
}

/**
 * Controlled clip-path + gentle settle scale for editorial photography.
 */
export function EditorialImageMask({
  src,
  alt,
  className = '',
  aspectClass = 'aspect-[16/10]',
  priority = false,
  delay = 0.08,
}: EditorialImageMaskProps) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.1 });
  const reduced = useReducedMotion();

  return (
    <motion.div
      ref={ref}
      initial={reduced ? { opacity: 1 } : { opacity: 0, clipPath: 'inset(10% 0% 0% 0%)' }}
      animate={inView || reduced ? { opacity: 1, clipPath: 'inset(0% 0% 0% 0%)' } : undefined}
      transition={{ duration: 0.95, delay, ease: EASE_EDITORIAL }}
      className={`relative overflow-hidden bg-[#E9E7E1] ${aspectClass} ${className}`}
    >
      <motion.img
        src={src}
        alt={alt}
        loading={priority ? 'eager' : 'lazy'}
        decoding="async"
        initial={reduced ? { scale: 1 } : { scale: 1.07 }}
        animate={inView || reduced ? { scale: 1 } : { scale: 1.07 }}
        transition={{ duration: 1.15, delay, ease: EASE_EDITORIAL }}
        className="w-full h-full object-cover"
      />
    </motion.div>
  );
}

/**
 * Left-to-right editorial hairline divider.
 */
export function HairlineDraw({
  className = 'bg-[#191A1A]/15',
  delay = 0,
}: {
  className?: string;
  delay?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.1 });
  const reduced = useReducedMotion();

  return (
    <div ref={ref} className="w-full overflow-hidden">
      <motion.div
        initial={reduced ? { scaleX: 1 } : { scaleX: 0 }}
        animate={inView || reduced ? { scaleX: 1 } : { scaleX: 0 }}
        transition={{ duration: 0.85, delay, ease: EASE_EDITORIAL }}
        className={`h-px w-full origin-left ${className}`}
      />
    </div>
  );
}

/**
 * Subtle desktop magnetic pull for primary CTAs.
 */
export function MagneticWrap({
  children,
  className = '',
  strength = 0.18,
}: {
  children: ReactNode;
  className?: string;
  strength?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 260, damping: 24 });
  const springY = useSpring(y, { stiffness: 260, damping: 24 });

  const handleMove = (e: MouseEvent<HTMLDivElement>) => {
    if (reduced || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    x.set((e.clientX - (rect.left + rect.width / 2)) * strength);
    y.set((e.clientY - (rect.top + rect.height / 2)) * strength);
  };

  const handleLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      whileTap={reduced ? undefined : { scale: 0.98 }}
      style={{ x: springX, y: springY }}
      className={`inline-block ${className}`}
    >
      {children}
    </motion.div>
  );
}

/**
 * Subtle top-of-viewport reading progress indicator.
 */
export function ScrollProgressIndicator() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 200, damping: 32, restDelta: 0.001 });
  return (
    <motion.div
      style={{ scaleX }}
      className="fixed top-0 left-0 right-0 h-[2px] bg-[#C70B3E] origin-left z-[60] pointer-events-none"
    />
  );
}

/**
 * Clean editorial number counter.
 */
export function AnimatedCounter({ value }: { value: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.15 });
  const reduced = useReducedMotion();
  const numeric = parseInt(value.replace(/\D/g, ''), 10) || 0;
  const hasPlus = value.includes('+');
  const [display, setDisplay] = useState(reduced ? numeric : 0);

  useEffect(() => {
    if (!inView || reduced) {
      setDisplay(numeric);
      return;
    }
    const controls = animate(0, numeric, {
      duration: 0.9,
      ease: EASE_EDITORIAL,
      onUpdate: (latest) => setDisplay(Math.round(latest)),
    });
    return () => controls.stop();
  }, [inView, numeric, reduced]);

  return (
    <span ref={ref}>
      {display}
      {hasPlus && <span className="text-[#C70B3E]">+</span>}
    </span>
  );
}
