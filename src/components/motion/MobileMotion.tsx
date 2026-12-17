import { useRef, type ReactNode } from 'react';
import {
  AnimatePresence,
  motion,
  useInView,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from 'framer-motion';
import { EASE_EDITORIAL } from './MotionPrimitives';

/**
 * Scroll-linked editorial image reveal for mobile & tablet viewports.
 * Smoothly expands clip-path and settles scale as the image enters the viewport.
 */
export function MobileImageReveal({
  src,
  alt,
  className = '',
  imgClassName = 'object-cover',
  aspectClass = 'aspect-[16/10]',
}: {
  src: string;
  alt: string;
  className?: string;
  imgClassName?: string;
  aspectClass?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const inView = useInView(ref, { once: true, amount: 0.15 });
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });
  const imgY = useTransform(scrollYProgress, [0, 1], reduced ? [0, 0] : [-12, 12]);

  return (
    <motion.div
      ref={ref}
      initial={reduced ? { opacity: 1 } : { opacity: 0, clipPath: 'inset(12% 0% 0% 0%)' }}
      animate={inView || reduced ? { opacity: 1, clipPath: 'inset(0% 0% 0% 0%)' } : undefined}
      transition={{ duration: 0.75, ease: EASE_EDITORIAL }}
      className={`relative overflow-hidden bg-[#E9E7E1] ${aspectClass} ${className}`}
    >
      <motion.img
        src={src}
        alt={alt}
        loading="lazy"
        decoding="async"
        style={{ y: imgY, scale: 1.06 }}
        className={`w-full h-full will-change-transform ${imgClassName}`}
      />
    </motion.div>
  );
}

/**
 * Scroll-linked horizontal crimson progress bar for mobile scroll chapters.
 */
export function MobileScrollProgress({
  targetRef,
  trackClassName = 'bg-[#191A1A]/15',
  barClassName = 'bg-[#C70B3E]',
}: {
  targetRef: React.RefObject<HTMLElement | null>;
  trackClassName?: string;
  barClassName?: string;
}) {
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: targetRef,
    offset: ['start 80%', 'end 30%'],
  });
  const scaleX = useSpring(scrollYProgress, { stiffness: 180, damping: 28, restDelta: 0.001 });

  return (
    <div className={`w-full h-[2px] overflow-hidden ${trackClassName}`}>
      <motion.div
        style={{ scaleX: reduced ? 1 : scaleX }}
        className={`w-full h-full origin-left ${barClassName}`}
      />
    </div>
  );
}

/**
 * Direction-aware animated chapter number + label for mobile storytelling.
 */
export function MobileChapterIndicator({
  number,
  tag,
  direction = 1,
  numberClassName = 'text-[#C70B3E]',
  tagClassName = 'text-[#6C6C68]',
}: {
  number: string;
  tag: string;
  direction?: number;
  numberClassName?: string;
  tagClassName?: string;
}) {
  const reduced = useReducedMotion();

  return (
    <div className="flex items-baseline justify-between gap-3">
      <div className="overflow-hidden">
        <AnimatePresence mode="wait">
          <motion.span
            key={number}
            initial={reduced ? { opacity: 1 } : { opacity: 0, y: direction >= 0 ? 14 : -14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduced ? { opacity: 0 } : { opacity: 0, y: direction >= 0 ? -14 : 14 }}
            transition={{ duration: 0.25, ease: EASE_EDITORIAL }}
            className={`font-serif text-4xl leading-none inline-block ${numberClassName}`}
          >
            {number}
          </motion.span>
        </AnimatePresence>
      </div>
      <span className={`text-[10px] uppercase tracking-[0.2em] font-medium ${tagClassName}`}>
        / {tag}
      </span>
    </div>
  );
}

/**
 * Lightweight editorial reveal for mobile section blocks.
 */
export function MobileSectionReveal({
  children,
  delay = 0,
  className = '',
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.12 });
  const reduced = useReducedMotion();

  return (
    <motion.div
      ref={ref}
      initial={reduced ? { opacity: 1, y: 0 } : { opacity: 0, y: 18 }}
      animate={inView || reduced ? { opacity: 1, y: 0 } : undefined}
      transition={{ duration: 0.6, delay, ease: EASE_EDITORIAL }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
