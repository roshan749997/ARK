import {
  motion,
  useScroll,
  useTransform,
  useSpring,
  useMotionValue,
  useReducedMotion,
  useInView,
} from 'framer-motion';
import { useRef, type ReactNode, type MouseEvent } from 'react';

export const EASE_EDITORIAL = [0.22, 1, 0.36, 1] as const;
export const SPRING_TACTILE = { type: 'spring', stiffness: 280, damping: 24 } as const;
export const SPRING_GENTLE = { type: 'spring', stiffness: 120, damping: 22 } as const;

interface MaskedTextProps {
  children: ReactNode;
  delay?: number;
  className?: string;
}

/**
 * Line-by-line / block masked upward reveal for editorial headlines.
 * Observes the outer unclipped container so IntersectionObserver always fires reliably.
 */
export function MaskedTextReveal({ children, delay = 0, className = '' }: MaskedTextProps) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.05 });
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

/**
 * Editorial hairline divider that draws itself from left to right on scroll.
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
        transition={{ duration: 0.9, delay, ease: EASE_EDITORIAL }}
        className={`h-px w-full origin-left ${className}`}
      />
    </div>
  );
}

/**
 * Staggered container & item using spring physics (works smoothly on mobile & desktop).
 */
export function StaggerGroup({
  children,
  className = '',
  stagger = 0.09,
}: {
  children: ReactNode;
  className?: string;
  stagger?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.05 });
  return (
    <motion.div
      ref={ref}
      initial="hidden"
      animate={inView ? 'visible' : 'hidden'}
      variants={{
        hidden: {},
        visible: { transition: { staggerChildren: stagger } },
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function StaggerItem({
  children,
  className = '',
}: {
  children: ReactNode;
  className?: string;
}) {
  const reduced = useReducedMotion();
  return (
    <motion.div
      variants={{
        hidden: reduced ? { opacity: 1, y: 0 } : { opacity: 0, y: 26 },
        visible: {
          opacity: 1,
          y: 0,
          transition: { duration: 0.7, ease: EASE_EDITORIAL },
        },
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

interface ClipImageRevealProps {
  src: string;
  alt: string;
  className?: string;
  aspectClass?: string;
  priority?: boolean;
  delay?: number;
}

/**
 * Masked clip-path + subtle scale reveal for editorial photography.
 */
export function ClipImageReveal({
  src,
  alt,
  className = '',
  aspectClass = 'aspect-[16/10]',
  priority = false,
  delay = 0.1,
}: ClipImageRevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.08 });
  const reduced = useReducedMotion();
  return (
    <motion.div
      ref={ref}
      initial={reduced ? { opacity: 1 } : { opacity: 0, clipPath: 'inset(8% 0% 0% 0%)' }}
      animate={inView || reduced ? { opacity: 1, clipPath: 'inset(0% 0% 0% 0%)' } : undefined}
      transition={{ duration: 0.95, delay, ease: EASE_EDITORIAL }}
      className={`relative overflow-hidden bg-[#E9E7E1] ${aspectClass} ${className}`}
    >
      <motion.img
        src={src}
        alt={alt}
        loading={priority ? 'eager' : 'lazy'}
        initial={reduced ? { scale: 1 } : { scale: 1.08 }}
        animate={inView || reduced ? { scale: 1 } : { scale: 1.08 }}
        transition={{ duration: 1.15, delay, ease: EASE_EDITORIAL }}
        className="w-full h-full object-cover"
      />
    </motion.div>
  );
}

interface ParallaxFrameProps {
  src: string;
  alt: string;
  className?: string;
  priority?: boolean;
}

/**
 * Scroll-driven subtle vertical parallax & depth scale image frame.
 */
export function ParallaxFrame({ src, alt, className = '', priority = false }: ParallaxFrameProps) {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });
  const smoothProgress = useSpring(scrollYProgress, { stiffness: 120, damping: 24, mass: 0.4 });
  const y = useTransform(smoothProgress, [0, 1], reduced ? ['0%', '0%'] : ['-7%', '7%']);
  const scale = useTransform(smoothProgress, [0, 0.5, 1], reduced ? [1, 1, 1] : [0.96, 1, 0.98]);

  return (
    <motion.div
      ref={ref}
      style={{ scale }}
      className={`relative overflow-hidden bg-[#E9E7E1] ${className}`}
    >
      <motion.img
        style={{ y }}
        src={src}
        alt={alt}
        loading={priority ? 'eager' : 'lazy'}
        className="w-full h-[116%] -top-[8%] relative object-cover object-center"
      />
    </motion.div>
  );
}

interface MagneticProps {
  children: ReactNode;
  className?: string;
  strength?: number;
}

/**
 * Subtle magnetic hover + tactile tap interaction for CTAs.
 */
export function MagneticWrap({ children, className = '', strength = 0.22 }: MagneticProps) {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 260, damping: 20 });
  const springY = useSpring(y, { stiffness: 260, damping: 20 });

  const handleMove = (e: MouseEvent<HTMLDivElement>) => {
    if (reduced || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const dx = e.clientX - (rect.left + rect.width / 2);
    const dy = e.clientY - (rect.top + rect.height / 2);
    x.set(dx * strength);
    y.set(dy * strength);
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
      whileTap={reduced ? undefined : { scale: 0.96 }}
      style={{ x: springX, y: springY }}
      className={`inline-block ${className}`}
    >
      {children}
    </motion.div>
  );
}

/**
 * Ultra-thin crimson reading progress bar at the top of the viewport.
 */
export function ScrollProgressLine() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 200, damping: 30, restDelta: 0.001 });
  return (
    <motion.div
      style={{ scaleX }}
      className="fixed top-0 left-0 right-0 h-[2px] bg-[#C70B3E] origin-left z-[60] pointer-events-none"
    />
  );
}
