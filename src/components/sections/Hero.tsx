import {
  motion,
  useScroll,
  useTransform,
  useReducedMotion,
  useMotionValue,
  useSpring,
} from 'framer-motion';
import { ArrowDown, ArrowUpRight } from 'lucide-react';
import { useRef, useState, type MouseEvent } from 'react';
import { HERO_CONTENT } from '../../data/homeContent';
import { EASE_EDITORIAL, MagneticWrap } from '../motion/MotionPrimitives';

export function Hero() {
  const containerRef = useRef<HTMLElement>(null);
  const [expandedMobileText, setExpandedMobileText] = useState(false);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end start'],
  });
  const imageY = useTransform(scrollYProgress, [0, 1], reduced ? ['0%', '0%'] : ['0%', '12%']);
  const imageContainerScale = useTransform(scrollYProgress, [0, 1], reduced ? [1, 1] : [1, 0.96]);
  const headlineY = useTransform(scrollYProgress, [0, 1], reduced ? [0, 0] : [0, -28]);
  const headlineOpacity = useTransform(scrollYProgress, [0, 0.65], reduced ? [1, 1] : [1, 0.25]);

  // Pointer-reactive subtle ambient glow on desktop hero
  const ptrX = useMotionValue(50);
  const ptrY = useMotionValue(30);
  const smoothX = useSpring(ptrX, { stiffness: 90, damping: 24 });
  const smoothY = useSpring(ptrY, { stiffness: 90, damping: 24 });

  const handleHeroMove = (e: MouseEvent<HTMLElement>) => {
    if (reduced || !containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    ptrX.set(((e.clientX - rect.left) / rect.width) * 100);
    ptrY.set(((e.clientY - rect.top) / rect.height) * 100);
  };

  const headlineLines = [
    ['Communication', 'shapes'],
    ['how', 'far', 'your', 'business'],
    ['can', 'go.'],
  ];

  return (
    <section
      id="home"
      ref={containerRef}
      onMouseMove={handleHeroMove}
      className="relative min-h-[90vh] pt-22 pb-12 md:pt-36 md:pb-20 flex flex-col justify-between overflow-hidden"
    >
      {/* Lightweight pointer-reactive radial aura (no heavy blur filter repaint) */}
      {!reduced && (
        <motion.div
          style={{
            left: useTransform(smoothX, (v) => `${v}%`),
            top: useTransform(smoothY, (v) => `${v}%`),
            background: 'radial-gradient(circle, rgba(199,11,62,0.06) 0%, rgba(199,11,62,0) 68%)',
          }}
          className="hidden lg:block pointer-events-none absolute -translate-x-1/2 -translate-y-1/2 w-[560px] h-[560px] rounded-full -z-10 will-change-transform"
        />
      )}
      <div className="max-w-[1440px] mx-auto px-5 sm:px-6 md:px-12 w-full">
        {/* Eyebrow */}
        <motion.div
          initial={reduced ? { opacity: 1 } : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: EASE_EDITORIAL }}
          className="flex items-center justify-between gap-4 mb-5 md:mb-10"
        >
          <div className="flex items-center gap-2.5">
            <span className="w-2 h-2 rounded-full bg-[#C70B3E]" />
            <span className="text-[10px] sm:text-xs uppercase tracking-[0.2em] sm:tracking-[0.24em] font-medium text-[#6C6C68]">
              {HERO_CONTENT.eyebrow}
            </span>
          </div>
          <span className="hidden md:inline-block text-xs uppercase tracking-[0.2em] text-[#6C6C68]">
            India · 360° Advisory
          </span>
        </motion.div>

        {/* Asymmetric Oversized Editorial Headline + Supporting Copy (scroll-scrubbed depth) */}
        <motion.div
          style={{ y: headlineY, opacity: headlineOpacity }}
          className="grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-8 lg:gap-12 items-end mb-7 md:mb-14 will-change-transform"
        >
          <h1 className="lg:col-span-8 font-serif text-[2.65rem] sm:text-[4.5rem] md:text-[5.5rem] lg:text-[6.25rem] leading-[0.98] tracking-[-0.025em] text-[#191A1A]">
            {headlineLines.map((words, lineIdx) => (
              <span key={lineIdx} className="block overflow-hidden pb-0.5 sm:pb-1">
                {words.map((word, wordIdx) => {
                  const isItalicCrimson = lineIdx === 1 && (word === 'how' || word === 'far');
                  const globalIdx = lineIdx * 3 + wordIdx;
                  return (
                    <span
                      key={`${word}-${wordIdx}`}
                      className="inline-block overflow-hidden mr-[0.22em]"
                    >
                      <motion.span
                        className={`inline-block ${
                          isItalicCrimson ? 'italic text-[#C70B3E] font-normal' : ''
                        }`}
                        initial={reduced ? { y: 0, opacity: 1 } : { y: '110%', opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        transition={{
                          type: 'spring',
                          stiffness: 120,
                          damping: 18,
                          delay: 0.9 + globalIdx * 0.055,
                        }}
                      >
                        {word}
                      </motion.span>
                    </span>
                  );
                })}
              </span>
            ))}
          </h1>

          <motion.div
            initial={reduced ? { opacity: 1 } : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.35, ease: EASE_EDITORIAL }}
            className="lg:col-span-4 space-y-4 md:space-y-6 lg:pb-2"
          >
            <div>
              <p
                className={`text-[15px] md:text-[17px] leading-relaxed text-[#6C6C68] ${
                  expandedMobileText ? '' : 'line-clamp-2 sm:line-clamp-none'
                }`}
              >
                {HERO_CONTENT.description}
              </p>
              <button
                type="button"
                onClick={() => setExpandedMobileText(!expandedMobileText)}
                className="sm:hidden mt-1.5 text-xs font-medium text-[#C70B3E]"
              >
                {expandedMobileText ? 'Show less' : 'Read more +'}
              </button>
            </div>
            <div className="grid grid-cols-2 sm:flex sm:flex-wrap items-center gap-3">
              <MagneticWrap className="w-full sm:w-auto">
                <a
                  href="#services"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-4 sm:px-6 py-3 sm:py-3.5 rounded-full bg-[#191A1A] text-[#FCFBF8] text-xs sm:text-sm font-medium hover:bg-[#C70B3E] transition-colors duration-300 group"
                >
                  <span>{HERO_CONTENT.primaryCta}</span>
                  <ArrowUpRight className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>
              </MagneticWrap>
              <MagneticWrap strength={0.15} className="w-full sm:w-auto">
                <a
                  href="#why-ark"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-4 sm:px-6 py-3 sm:py-3.5 rounded-full border border-[#191A1A]/20 text-[#191A1A] text-xs sm:text-sm font-medium hover:border-[#191A1A] transition-colors duration-300 group"
                >
                  <span>{HERO_CONTENT.secondaryCta}</span>
                  <ArrowUpRight className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>
              </MagneticWrap>
            </div>
          </motion.div>
        </motion.div>

        {/* Cinematic Image Composition with Masked Reveal & Scroll Parallax */}
        <motion.div
          style={{ scale: imageContainerScale }}
          initial={reduced ? { opacity: 1 } : { opacity: 0, clipPath: 'inset(10% 0% 0% 0%)' }}
          animate={{ opacity: 1, clipPath: 'inset(0% 0% 0% 0%)' }}
          transition={{ duration: 1.05, delay: 0.38, ease: EASE_EDITORIAL }}
          className="relative w-full aspect-[4/3] sm:aspect-[16/9] md:aspect-[21/9] rounded-2xl overflow-hidden bg-[#E9E7E1] will-change-transform"
        >
          <motion.img
            style={{ y: imageY }}
            animate={reduced ? undefined : { scale: [1, 1.035, 1] }}
            transition={reduced ? undefined : { duration: 14, repeat: Infinity, ease: 'easeInOut' }}
            src="/images/hero-editorial.jpg"
            alt="Senior leadership strategy conversation at Ark"
            loading="eager"
            decoding="async"
            fetchPriority="high"
            className="w-full h-[112%] -top-[6%] relative object-cover object-center will-change-transform"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#191A1A]/50 via-[#191A1A]/5 to-transparent pointer-events-none" />

          {/* Floating Kinetic Advisory Badge */}
          <motion.div
            animate={reduced ? undefined : { y: [0, -6, 0] }}
            transition={reduced ? undefined : { duration: 4, repeat: Infinity, ease: 'easeInOut' }}
            className="hidden sm:flex absolute top-5 right-5 md:top-7 md:right-8 items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#FCFBF8]/90 backdrop-blur-md text-[#191A1A] text-[10px] uppercase tracking-[0.2em] font-medium shadow-sm"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-[#C70B3E] animate-pulse" />
            <span>360° Strategic Advisory</span>
          </motion.div>

          {/* Floating Editorial Bar */}
          <div className="absolute bottom-5 left-5 right-5 md:bottom-7 md:left-8 md:right-8 flex items-center justify-between text-[#FCFBF8]/95 text-[11px] sm:text-xs tracking-[0.18em] uppercase">
            <span className="hidden sm:inline">{HERO_CONTENT.tagline}</span>
            <a
              href="#challenges"
              className="inline-flex items-center gap-2 ml-auto px-3.5 py-1.5 rounded-full bg-[#191A1A]/45 backdrop-blur-md border border-[#FCFBF8]/20 hover:bg-[#C70B3E] transition-colors"
            >
              <span>Scroll to explore</span>
              <motion.span
                animate={reduced ? undefined : { y: [0, 3.5, 0] }}
                transition={reduced ? undefined : { duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
                className="inline-flex"
              >
                <ArrowDown className="w-3.5 h-3.5" />
              </motion.span>
            </a>
          </div>
        </motion.div>

        {/* Kinetic Pillar Ticker Strip */}
        <div className="mt-7 pt-5 border-t border-[#191A1A]/10 flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-6 overflow-hidden">
          <span className="text-[10px] sm:text-[11px] uppercase tracking-[0.2em] text-[#6C6C68] shrink-0">
            Value at work
          </span>
          <div className="w-full flex-1 overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]">
            <motion.div
              animate={reduced ? undefined : { x: ['0%', '-50%'] }}
              transition={reduced ? undefined : { duration: 20, repeat: Infinity, ease: 'linear' }}
              className="flex items-center gap-8 w-max"
            >
              {[...HERO_CONTENT.pillars, ...HERO_CONTENT.pillars].map((pillar, idx) => (
                <span
                  key={`${pillar}-${idx}`}
                  className="text-[11px] font-medium tracking-[0.2em] text-[#191A1A]/75 inline-flex items-center gap-8"
                >
                  <span>{pillar}</span>
                  <span className="w-1 h-1 rounded-full bg-[#C70B3E]/60" />
                </span>
              ))}
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
