import {
  motion,
  AnimatePresence,
  useScroll,
  useTransform,
  useSpring,
  useMotionValue,
  useReducedMotion,
  useInView,
  animate,
} from 'framer-motion';
import { useEffect, useRef, useState, type ReactNode, type MouseEvent } from 'react';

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
 * Scroll-driven subtle vertical parallax image frame (GPU-only translateY, no layout/scale churn).
 */
export function ParallaxFrame({ src, alt, className = '', priority = false }: ParallaxFrameProps) {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });
  const y = useTransform(scrollYProgress, [0, 1], reduced ? ['0%', '0%'] : ['-5%', '5%']);

  return (
    <div ref={ref} className={`relative overflow-hidden bg-[#E9E7E1] ${className}`}>
      <motion.img
        style={{ y }}
        src={src}
        alt={alt}
        loading={priority ? 'eager' : 'lazy'}
        decoding="async"
        className="w-full h-[112%] -top-[6%] relative object-cover object-center will-change-transform"
      />
    </div>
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

/**
 * Animated number counter that counts smoothly from 0 to target when scrolled into view.
 */
export function AnimatedCounter({ value }: { value: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.2 });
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
      duration: 0.75,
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

/**
 * Scroll-scrubbed scale & opacity entrance: responds continuously as you scroll up/down.
 * Pure GPU transform + opacity (60fps on mobile & desktop).
 */
export function ScrollScrubScale({
  children,
  className = '',
}: {
  children: ReactNode;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start 95%', 'center 60%'],
  });
  const scale = useTransform(scrollYProgress, [0, 1], reduced ? [1, 1] : [0.94, 1]);
  const opacity = useTransform(scrollYProgress, [0, 1], reduced ? [1, 1] : [0.45, 1]);
  const y = useTransform(scrollYProgress, [0, 1], reduced ? [0, 0] : [24, 0]);

  return (
    <motion.div
      ref={ref}
      style={{ scale, opacity, y }}
      className={`will-change-transform ${className}`}
    >
      {children}
    </motion.div>
  );
}

/**
 * Unmistakable scroll-driven horizontal editorial ribbon: glides left/right in direct sync with scroll.
 */
export function ScrollMarqueeRibbon({ direction = 'left' }: { direction?: 'left' | 'right' }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });
  const x = useTransform(
    scrollYProgress,
    [0, 1],
    reduced ? [0, 0] : direction === 'left' ? [0, -260] : [-260, 0]
  );

  const items = [
    'STRATEGIC COMMUNICATION',
    'LEADERSHIP ADVISORY',
    'BRAND & CREATIVE',
    'PUBLIC RELATIONS',
    'DIGITAL ECOSYSTEMS',
    'INSTITUTIONAL POSITIONING',
  ];

  return (
    <div
      ref={ref}
      className="py-4 md:py-5 bg-[#191A1A] text-[#FCFBF8] overflow-hidden border-y border-[#FCFBF8]/10 select-none"
    >
      <motion.div style={{ x }} className="flex items-center gap-8 w-max will-change-transform">
        {[...items, ...items, ...items].map((label, i) => (
          <span
            key={`${label}-${i}`}
            className="text-[11px] md:text-xs uppercase tracking-[0.26em] font-medium text-[#FCFBF8]/85 inline-flex items-center gap-8 whitespace-nowrap"
          >
            <span>{label}</span>
            <span className="w-1.5 h-1.5 rounded-full bg-[#C70B3E]" />
          </span>
        ))}
      </motion.div>
    </div>
  );
}

/**
 * Brief, Awwwards-style editorial curtain preloader on initial mount.
 * Respects prefers-reduced-motion and clears in under 1 second.
 */
export function EditorialIntro() {
  const reduced = useReducedMotion();
  const [visible, setVisible] = useState(!reduced);

  useEffect(() => {
    if (reduced) {
      setVisible(false);
      return;
    }
    const t = setTimeout(() => setVisible(false), 850);
    return () => clearTimeout(t);
  }, [reduced]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ y: '0%' }}
          exit={{ y: '-100%' }}
          transition={{ duration: 0.75, ease: EASE_EDITORIAL }}
          className="fixed inset-0 z-[100] bg-[#191A1A] text-[#FCFBF8] flex flex-col items-center justify-center px-6 pointer-events-none"
        >
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: EASE_EDITORIAL }}
            className="font-serif text-4xl sm:text-5xl md:text-6xl tracking-[-0.02em]"
          >
            ark<span className="text-[#C70B3E]">.</span>
          </motion.p>
          <motion.div
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 0.65, delay: 0.12, ease: EASE_EDITORIAL }}
            className="w-28 h-[2px] bg-[#C70B3E] mt-4 origin-left"
          />
        </motion.div>
      )}
    </AnimatePresence>
  );
}

/**
 * Scroll-driven 3D perspective tilt: tilts from 7deg to 0deg as the element enters center viewport.
 */
export function ScrollTilt3D({
  children,
  className = '',
}: {
  children: ReactNode;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start 95%', 'center 55%'],
  });
  const rotateX = useTransform(scrollYProgress, [0, 1], reduced ? [0, 0] : [7, 0]);
  const scale = useTransform(scrollYProgress, [0, 1], reduced ? [1, 1] : [0.95, 1]);

  return (
    <motion.div
      ref={ref}
      style={{ rotateX, scale, transformPerspective: 1200 }}
      className={`will-change-transform ${className}`}
    >
      {children}
    </motion.div>
  );
}

/**
 * Smooth spring-following editorial cursor ring on desktop fine-pointer devices.
 * Automatically disabled on touch devices and prefers-reduced-motion.
 */
export function EditorialCursor() {
  const reduced = useReducedMotion();
  const [enabled, setEnabled] = useState(false);
  const [hoveringInteractive, setHoveringInteractive] = useState(false);
  const mx = useMotionValue(-100);
  const my = useMotionValue(-100);
  const x = useSpring(mx, { stiffness: 420, damping: 32, mass: 0.4 });
  const y = useSpring(my, { stiffness: 420, damping: 32, mass: 0.4 });

  useEffect(() => {
    if (reduced) return;
    const fine = window.matchMedia('(pointer: fine)').matches;
    if (!fine) return;
    setEnabled(true);

    const onMove = (e: globalThis.MouseEvent) => {
      mx.set(e.clientX);
      my.set(e.clientY);
      const target = e.target as HTMLElement | null;
      setHoveringInteractive(Boolean(target?.closest('a, button, [role="button"]')));
    };

    window.addEventListener('mousemove', onMove, { passive: true });
    return () => window.removeEventListener('mousemove', onMove);
  }, [mx, my, reduced]);

  if (!enabled) return null;

  return (
    <motion.div
      style={{ x, y, translateX: '-50%', translateY: '-50%' }}
      animate={{
        scale: hoveringInteractive ? 1.85 : 1,
        borderColor: hoveringInteractive ? 'rgba(199, 11, 62, 0.7)' : 'rgba(25, 26, 26, 0.28)',
        backgroundColor: hoveringInteractive ? 'rgba(199, 11, 62, 0.08)' : 'rgba(25, 26, 26, 0)',
      }}
      transition={{ duration: 0.2 }}
      className="fixed top-0 left-0 w-7 h-7 rounded-full border pointer-events-none z-[90] hidden lg:block"
    />
  );
}

/**
 * Word-by-word staggered editorial text reveal.
 */
export function StaggerWords({
  text,
  className = '',
}: {
  text: string;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.1 });
  const reduced = useReducedMotion();
  const words = text.split(' ');

  return (
    <div ref={ref} className={className}>
      {words.map((word, idx) => (
        <span key={`${word}-${idx}`} className="inline-block overflow-hidden mr-[0.26em] pb-1">
          <motion.span
            className="inline-block"
            initial={reduced ? { y: 0, opacity: 1 } : { y: '100%', opacity: 0 }}
            animate={inView || reduced ? { y: 0, opacity: 1 } : { y: '100%', opacity: 0 }}
            transition={{ duration: 0.65, delay: idx * 0.045, ease: EASE_EDITORIAL }}
          >
            {word}
          </motion.span>
        </span>
      ))}
    </div>
  );
}
