import { useRef, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowDown, ArrowUpRight } from 'lucide-react';
import { HERO_CONTENT } from '../../data/homeContent';
import { EASE_EDITORIAL, MagneticWrap } from '../motion/MotionPrimitives';
import { gsap, useGSAP } from '../../lib/scrollEngine';

export function Hero() {
  const trackRef = useRef<HTMLElement>(null);
  const stickyRef = useRef<HTMLDivElement>(null);
  const headerBlockRef = useRef<HTMLDivElement>(null);
  const secondaryCopyRef = useRef<HTMLDivElement>(null);
  const mediaWrapRef = useRef<HTMLDivElement>(null);
  const mediaImgRef = useRef<HTMLImageElement>(null);
  const overlayRef = useRef<HTMLDivElement>(null);
  const stageCaptionRef = useRef<HTMLDivElement>(null);

  const [expandedMobileText, setExpandedMobileText] = useState(false);
  const reduced = useReducedMotion();

  useGSAP(
    () => {
      if (reduced || !trackRef.current) return;

      const mm = gsap.matchMedia();

      // Desktop: 4-Stage Scroll-Controlled Cinematic Hero Transformation
      mm.add('(min-width: 1024px)', () => {
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: trackRef.current,
            start: 'top top',
            end: 'bottom bottom',
            scrub: 0.65,
            invalidateOnRefresh: true,
          },
        });

        // Stage 2: Headline & secondary copy transition out at different speeds; frame expands
        tl.to(
          secondaryCopyRef.current,
          { y: -36, opacity: 0, duration: 0.35, ease: 'none' },
          0
        )
          .to(
            headerBlockRef.current,
            { y: -90, opacity: 0, duration: 0.35, ease: 'none' },
            0
          )
          .to(
            mediaWrapRef.current,
            {
              y: -210,
              height: '82vh',
              borderRadius: '0px',
              duration: 0.65,
              ease: 'none',
            },
            0.05
          )
          .to(
            mediaImgRef.current,
            { scale: 1.07, y: '4%', duration: 0.85, ease: 'none' },
            0
          )
          // Stage 3: Contrast overlay + editorial statement emerge over expanded visual
          .to(overlayRef.current, { opacity: 0.62, duration: 0.4, ease: 'none' }, 0.35)
          .fromTo(
            stageCaptionRef.current,
            { y: 24, opacity: 0 },
            { y: 0, opacity: 1, duration: 0.35, ease: 'none' },
            0.45
          )
          // Stage 4: Subtle settle before next ivory section emerges
          .to(mediaWrapRef.current, { scale: 0.985, duration: 0.2, ease: 'none' }, 0.8);
      });

      // Mobile: Shorter, independently designed vertical transformation (no long pin)
      mm.add('(max-width: 1023px)', () => {
        gsap.to(mediaImgRef.current, {
          y: '6%',
          scale: 1.04,
          ease: 'none',
          scrollTrigger: {
            trigger: trackRef.current,
            start: 'top top',
            end: 'bottom top',
            scrub: 0.5,
          },
        });
      });
    },
    { scope: trackRef, dependencies: [reduced] }
  );

  const headlineLines = [
    ['Communication', 'shapes'],
    ['how', 'far', 'your', 'business'],
    ['can', 'go.'],
  ];

  return (
    <section
      id="home"
      ref={trackRef}
      className="relative lg:h-[185vh] bg-[#FCFBF8]"
    >
      <div
        ref={stickyRef}
        className="lg:sticky lg:top-0 lg:h-screen lg:overflow-hidden pt-24 pb-10 md:pt-32 lg:pt-28 lg:pb-8 flex flex-col justify-between"
      >
        <div className="max-w-[1440px] mx-auto px-5 sm:px-6 md:px-12 w-full">
          {/* Eyebrow */}
          <motion.div
            initial={reduced ? { opacity: 1 } : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, ease: EASE_EDITORIAL }}
            className="flex items-center justify-between gap-4 mb-5 md:mb-8"
          >
            <div className="flex items-center gap-2.5">
              <span className="w-2 h-2 rounded-full bg-[#C70B3E]" />
              <span className="text-[10px] sm:text-xs uppercase tracking-[0.22em] font-medium text-[#6C6C68]">
                {HERO_CONTENT.eyebrow}
              </span>
            </div>
            <span className="hidden md:inline-block text-xs uppercase tracking-[0.2em] text-[#6C6C68]">
              India · 360° Advisory
            </span>
          </motion.div>

          {/* Stage 1: Asymmetric Editorial Headline + Supporting Copy */}
          <div
            ref={headerBlockRef}
            className="grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-8 lg:gap-12 items-end mb-7 md:mb-10 will-change-transform"
          >
            <h1 className="lg:col-span-8 font-serif text-[2.65rem] sm:text-[4.25rem] md:text-[5rem] lg:text-[5.65rem] leading-[0.98] tracking-[-0.025em] text-[#191A1A]">
              {headlineLines.map((words, lineIdx) => (
                <span key={lineIdx} className="block overflow-hidden pb-0.5 sm:pb-1">
                  {words.map((word, wordIdx) => {
                    const isAccent = lineIdx === 1 && (word === 'how' || word === 'far');
                    const idx = lineIdx * 3 + wordIdx;
                    return (
                      <span
                        key={`${word}-${wordIdx}`}
                        className="inline-block overflow-hidden mr-[0.22em]"
                      >
                        <motion.span
                          className={`inline-block ${
                            isAccent ? 'italic text-[#C70B3E] font-normal' : ''
                          }`}
                          initial={reduced ? { y: 0, opacity: 1 } : { y: '108%', opacity: 0 }}
                          animate={{ y: 0, opacity: 1 }}
                          transition={{
                            duration: 0.8,
                            delay: 0.15 + idx * 0.045,
                            ease: EASE_EDITORIAL,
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
              ref={secondaryCopyRef}
              initial={reduced ? { opacity: 1 } : { opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.35, ease: EASE_EDITORIAL }}
              className="lg:col-span-4 space-y-4 md:space-y-5 lg:pb-1 will-change-transform"
            >
              <div>
                <p
                  className={`text-[15px] md:text-base leading-relaxed text-[#6C6C68] ${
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
                <MagneticWrap strength={0.14} className="w-full sm:w-auto">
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
          </div>

          {/* Cinematic Image Container — Expands smoothly across Stages 2 -> 3 */}
          <motion.div
            ref={mediaWrapRef}
            initial={reduced ? { opacity: 1 } : { opacity: 0, clipPath: 'inset(10% 0% 0% 0%)' }}
            animate={{ opacity: 1, clipPath: 'inset(0% 0% 0% 0%)' }}
            transition={{ duration: 1.0, delay: 0.35, ease: EASE_EDITORIAL }}
            className="relative w-full aspect-[4/3] sm:aspect-[16/9] lg:aspect-auto lg:h-[44vh] rounded-2xl overflow-hidden bg-[#E9E7E1] will-change-transform"
          >
            <img
              ref={mediaImgRef}
              src="/images/hero-editorial.jpg"
              alt="Senior leadership strategy conversation at Ark"
              loading="eager"
              decoding="async"
              fetchPriority="high"
              className="w-full h-[112%] -top-[6%] relative object-cover object-center will-change-transform"
            />
            <div
              ref={overlayRef}
              className="absolute inset-0 bg-gradient-to-t from-[#191A1A] via-[#191A1A]/25 to-transparent opacity-30 pointer-events-none"
            />

            {/* Stage 3 Expanded Editorial Caption (desktop scroll-revealed) */}
            <div
              ref={stageCaptionRef}
              className="hidden lg:flex absolute inset-x-10 bottom-14 items-end justify-between gap-8 opacity-0 pointer-events-none"
            >
              <div className="max-w-2xl space-y-2">
                <span className="text-[11px] uppercase tracking-[0.22em] text-[#C70B3E] font-medium block">
                  Consulting · Communication · Creative services
                </span>
                <p className="font-serif text-4xl xl:text-5xl text-[#FCFBF8] leading-tight">
                  Thoughtful work, from start to finish.
                </p>
              </div>
              <span className="text-xs uppercase tracking-[0.2em] text-[#FCFBF8]/80">
                Across every touchpoint
              </span>
            </div>

            {/* Bottom Scroll Cue */}
            <div className="absolute bottom-4 left-5 right-5 md:bottom-5 md:left-8 md:right-8 flex items-center justify-between text-[#FCFBF8]/90 text-[10px] sm:text-xs tracking-[0.18em] uppercase">
              <span className="hidden sm:inline">{HERO_CONTENT.tagline}</span>
              <a
                href="#challenges"
                className="inline-flex items-center gap-2 ml-auto px-3.5 py-1.5 rounded-full bg-[#191A1A]/50 border border-[#FCFBF8]/20 hover:bg-[#C70B3E] transition-colors"
              >
                <span>Scroll to explore</span>
                <ArrowDown className="w-3.5 h-3.5" />
              </a>
            </div>
          </motion.div>

          {/* Clean Editorial Pillar Strip */}
          <div className="mt-6 pt-4 border-t border-[#191A1A]/10 flex flex-wrap items-center justify-between gap-3">
            <span className="text-[10px] uppercase tracking-[0.2em] text-[#6C6C68]">
              Value at work
            </span>
            <div className="flex flex-wrap items-center gap-x-5 gap-y-1.5">
              {HERO_CONTENT.pillars.map((pillar) => (
                <span
                  key={pillar}
                  className="text-[10px] sm:text-[11px] font-medium tracking-[0.18em] text-[#191A1A]/75"
                >
                  {pillar}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
