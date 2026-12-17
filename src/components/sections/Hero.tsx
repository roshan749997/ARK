import { useRef, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowDown, ArrowUpRight } from 'lucide-react';
import { HERO_CONTENT } from '../../data/homeContent';
import { EASE_EDITORIAL, MagneticWrap } from '../motion/MotionPrimitives';
import { gsap, useGSAP } from '../../lib/scrollEngine';

export function Hero() {
  const trackRef = useRef<HTMLElement>(null);
  const heroTextGroupRef = useRef<HTMLDivElement>(null);
  const secondaryCopyRef = useRef<HTMLDivElement>(null);
  const mediaWrapRef = useRef<HTMLDivElement>(null);
  const mediaImgRef = useRef<HTMLImageElement>(null);
  const overlayRef = useRef<HTMLDivElement>(null);
  const mobileTopWashRef = useRef<HTMLDivElement>(null);
  const stageCaptionRef = useRef<HTMLDivElement>(null);
  const mobileOverlayRef = useRef<HTMLDivElement>(null);
  const mobileStageCaptionRef = useRef<HTMLDivElement>(null);
  const bottomTaglineRef = useRef<HTMLSpanElement>(null);
  const pillarStripRef = useRef<HTMLDivElement>(null);

  const [expandedMobileText, setExpandedMobileText] = useState(false);
  const reduced = useReducedMotion();

  useGSAP(
    () => {
      if (reduced || !trackRef.current) return;
      const mm = gsap.matchMedia();

      // Desktop (height >= 680px): Continuous 4-Stage Scroll-Controlled Hero
      // 0-15%: Opening composition | 15-35%: Vertical mask exit + image expansion
      // 35-75%: Immersive cinematic image + masked statement | 75-100%: Seamless transition to Challenges
      mm.add('(min-width: 1024px) and (min-height: 680px)', () => {
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: trackRef.current,
            start: 'top top',
            end: 'bottom bottom',
            scrub: 0.55,
            invalidateOnRefresh: true,
          },
        });

        // 0 -> 0.15: Stable opening composition
        tl.to({}, { duration: 0.15 })
          // 0.15 -> 0.35: Controlled vertical mask exit (no ghost text) + synchronized image expansion
          .to(
            [heroTextGroupRef.current, pillarStripRef.current],
            {
              y: -36,
              opacity: 0,
              clipPath: 'inset(0% 0% 100% 0%)',
              duration: 0.2,
              ease: 'power2.inOut',
            },
            0.15
          )
          .to(
            mediaWrapRef.current,
            {
              y: -165,
              height: '76dvh',
              borderRadius: '0px',
              duration: 0.32,
              ease: 'power1.inOut',
            },
            0.18
          )
          .to(
            mediaImgRef.current,
            { scale: 1.06, y: '1.5%', duration: 0.55, ease: 'none' },
            0.15
          )
          // 0.35 -> 0.75: Contrast overlay + masked secondary editorial statement
          .to(overlayRef.current, { opacity: 0.85, duration: 0.24, ease: 'none' }, 0.36)
          .to(bottomTaglineRef.current, { opacity: 0, duration: 0.14, ease: 'none' }, 0.36)
          .fromTo(
            stageCaptionRef.current,
            { y: 24, opacity: 0, clipPath: 'inset(100% 0% 0% 0%)' },
            { y: 0, opacity: 1, clipPath: 'inset(0% 0% 0% 0%)', duration: 0.26, ease: 'power2.out' },
            0.42
          )
          // 0.75 -> 1.00: Seamless handoff into Communication Challenges
          .to(mediaWrapRef.current, { y: -185, duration: 0.25, ease: 'none' }, 0.75);
      });

      // Mobile (height >= 520px, covers real phones with browser address bar): Dedicated 4-Stage Full-Bleed Portrait Hero
      mm.add('(max-width: 1023px) and (min-height: 520px)', () => {
        const mtl = gsap.timeline({
          scrollTrigger: {
            trigger: trackRef.current,
            start: 'top top',
            end: 'bottom bottom',
            scrub: 0.5,
            invalidateOnRefresh: true,
          },
        });

        // Stage 1 (0 -> 0.15): Full-bleed editorial magazine cover
        mtl.to({}, { duration: 0.15 })
          // Stage 2 (0.15 -> 0.45): Headline, top ivory wash, and bottom intro/CTA exit smoothly
          .to(
            [heroTextGroupRef.current, pillarStripRef.current],
            {
              y: -32,
              opacity: 0,
              clipPath: 'inset(0% 0% 100% 0%)',
              duration: 0.24,
              ease: 'power2.inOut',
            },
            0.15
          )
          .to(
            mobileTopWashRef.current,
            { opacity: 0, duration: 0.24, ease: 'power1.out' },
            0.15
          )
          .to(
            mobileOverlayRef.current,
            { opacity: 0, y: 16, duration: 0.2, ease: 'power1.out' },
            0.16
          )
          .to(
            mediaImgRef.current,
            { scale: 1.09, y: '2.5%', duration: 0.65, ease: 'none' },
            0.15
          )
          // Stage 3 (0.45 -> 0.80): Secondary ARK statement reveals over full-bleed portrait
          .fromTo(
            mobileStageCaptionRef.current,
            { y: 22, opacity: 0, clipPath: 'inset(100% 0% 0% 0%)' },
            { y: 0, opacity: 1, clipPath: 'inset(0% 0% 0% 0%)', duration: 0.26, ease: 'power2.out' },
            0.45
          )
          // Stage 4 (0.80 -> 1.00): Subtle depth settle before Challenges sheet slides over
          .to(mediaWrapRef.current, { scale: 0.985, duration: 0.2, ease: 'none' }, 0.8);
      });

      // Ultra-short landscape mobile screens (< 520px): light parallax without pinning
      mm.add('(max-width: 1023px) and (max-height: 519px)', () => {
        gsap.to(mediaImgRef.current, {
          y: '4%',
          scale: 1.03,
          ease: 'none',
          scrollTrigger: {
            trigger: trackRef.current,
            start: 'top top',
            end: 'bottom top',
            scrub: 0.45,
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
      className="relative [@media(max-width:1023px)_and_(min-height:520px)]:h-[210dvh] [@media(min-width:1024px)_and_(min-height:680px)]:h-[168dvh] bg-[#FCFBF8]"
    >
      <div className="[@media(max-width:1023px)_and_(min-height:520px)]:sticky [@media(max-width:1023px)_and_(min-height:520px)]:top-0 [@media(max-width:1023px)_and_(min-height:520px)]:h-[100dvh] [@media(max-width:1023px)_and_(min-height:520px)]:overflow-hidden [@media(min-width:1024px)_and_(min-height:680px)]:sticky [@media(min-width:1024px)_and_(min-height:680px)]:top-0 [@media(min-width:1024px)_and_(min-height:680px)]:h-[100dvh] [@media(min-width:1024px)_and_(min-height:680px)]:overflow-hidden pt-[calc(var(--header-height)+0.5rem)] pb-8 sm:pb-6 flex flex-col justify-between">
        <div className="max-w-[1440px] mx-auto px-[var(--content-gutter)] w-full h-full sm:h-auto relative z-20 sm:z-auto">
          {/* Unified Text Layer (Eyebrow + Headline + Supporting Copy) — exits completely in Stage B */}
          <div ref={heroTextGroupRef} className="will-change-transform relative z-10 sm:z-auto">
            {/* Compact Eyebrow */}
            <motion.div
              initial={reduced ? { opacity: 1 } : { opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, ease: EASE_EDITORIAL }}
              className="flex items-center justify-between gap-4 mb-3 md:mb-5"
            >
              <div className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-[#C70B3E]" />
                <span className="text-[10px] sm:text-xs uppercase tracking-[0.22em] font-medium text-[#6C6C68]">
                  {HERO_CONTENT.eyebrow}
                </span>
              </div>
              <span className="hidden md:inline-block text-[11px] uppercase tracking-[0.2em] text-[#6C6C68]">
                India · 360° Advisory
              </span>
            </motion.div>

            {/* Height-aware Editorial Headline + Supporting Copy */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 sm:gap-6 lg:gap-10 items-end mb-4 lg:mb-6">
              <h1 className="lg:col-span-8 font-serif text-[2.45rem] sm:text-[3.6rem] md:text-[4.25rem] lg:text-[clamp(3.15rem,4.5vw,4.5rem)] leading-[0.98] tracking-[-0.025em] text-[#191A1A]">
                {headlineLines.map((words, lineIdx) => (
                  <span key={lineIdx} className="block overflow-hidden pb-0.5">
                    {words.map((word, wordIdx) => {
                      const isAccent = lineIdx === 1 && (word === 'how' || word === 'far');
                      const idx = lineIdx * 3 + wordIdx;
                      return (
                        <span
                          key={`${word}-${wordIdx}`}
                          className="inline-block overflow-hidden mr-[0.2em]"
                        >
                          <motion.span
                            className={`inline-block ${
                              isAccent ? 'italic text-[#C70B3E] font-normal' : ''
                            }`}
                            initial={reduced ? { y: 0, opacity: 1 } : { y: '108%', opacity: 0 }}
                            animate={{ y: 0, opacity: 1 }}
                            transition={{
                              duration: 0.75,
                              delay: 0.1 + idx * 0.04,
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

              {/* Desktop & Tablet Supporting Copy + CTAs (integrated into mobile canvas below on < 640px) */}
              <motion.div
                ref={secondaryCopyRef}
                initial={reduced ? { opacity: 1 } : { opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.75, delay: 0.3, ease: EASE_EDITORIAL }}
                className="hidden sm:block lg:col-span-4 space-y-3.5 lg:pb-1"
              >
                <p className="text-sm md:text-[15px] leading-relaxed text-[#6C6C68]">
                  {HERO_CONTENT.description}
                </p>

                <div className="flex items-center gap-4 pt-1">
                  <MagneticWrap>
                    <a
                      href="#services"
                      className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full bg-[#191A1A] text-[#FCFBF8] text-xs sm:text-sm font-medium hover:bg-[#C70B3E] transition-colors duration-300 group"
                    >
                      <span>{HERO_CONTENT.primaryCta}</span>
                      <ArrowUpRight className="w-3.5 h-3.5 sm:w-4 sm:h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </a>
                  </MagneticWrap>
                  <a
                    href="#why-ark"
                    className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-medium text-[#191A1A] hover:text-[#C70B3E] transition-colors group"
                  >
                    <span>{HERO_CONTENT.secondaryCta}</span>
                    <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </a>
                </div>
              </motion.div>
            </div>
          </div>

          {/* Unified Editorial Photography Canvas: Full-bleed poster on <640px, framed editorial banner on >=640px */}
          <motion.div
            ref={mediaWrapRef}
            initial={reduced ? { opacity: 1 } : { opacity: 0, clipPath: 'inset(10% 0% 0% 0%)' }}
            animate={{ opacity: 1, clipPath: 'inset(0% 0% 0% 0%)' }}
            transition={{ duration: 0.95, delay: 0.25, ease: EASE_EDITORIAL }}
            className="absolute sm:relative inset-0 sm:inset-auto z-0 sm:z-auto w-full h-full sm:h-auto sm:aspect-[16/9] lg:aspect-auto lg:h-[clamp(240px,43dvh,400px)] sm:rounded-2xl overflow-hidden bg-[#E9E7E1] will-change-transform"
          >
            <picture>
              <source media="(max-width: 639px)" srcSet="/images/hero-mobile.webp" />
              <img
                ref={mediaImgRef}
                src="/images/hero-editorial.webp"
                alt="Strategic communication leaders in discussion"
                loading="eager"
                decoding="async"
                fetchPriority="high"
                className="w-full h-[112%] -top-[6%] relative object-cover object-[50%_28%] sm:object-[50%_38%] will-change-transform"
              />
            </picture>

            {/* Mobile Top Warm Ivory Wash so headline has razor-sharp contrast over the upper studio */}
            <div
              ref={mobileTopWashRef}
              className="sm:hidden absolute inset-x-0 top-0 h-[44%] bg-gradient-to-b from-[#FCFBF8] via-[#FCFBF8]/88 to-transparent pointer-events-none"
            />

            <div
              ref={overlayRef}
              className="absolute inset-0 bg-gradient-to-t from-[#191A1A] via-[#191A1A]/55 sm:via-[#191A1A]/35 to-transparent opacity-90 sm:opacity-40 pointer-events-none"
            />

            {/* Mobile Unified Overlay: Concise Intro + Accessible Toggle + Primary/Secondary CTAs */}
            <div
              ref={mobileOverlayRef}
              className="sm:hidden absolute inset-x-5 bottom-10 z-20 space-y-3 text-[#FCFBF8]"
            >
              <div>
                <p
                  className={`text-[13px] leading-relaxed text-[#FCFBF8]/90 ${
                    expandedMobileText ? '' : 'line-clamp-2'
                  }`}
                >
                  {HERO_CONTENT.description}
                </p>
                <button
                  type="button"
                  onClick={() => setExpandedMobileText(!expandedMobileText)}
                  className="mt-1 text-[11px] font-medium text-[#FCFBF8] underline underline-offset-4 decoration-[#C70B3E]"
                >
                  {expandedMobileText ? 'Show less' : 'Read more +'}
                </button>
              </div>
              <div className="flex items-center justify-between gap-3 pt-0.5">
                <a
                  href="#services"
                  className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-full bg-[#FCFBF8] text-[#191A1A] text-xs font-medium hover:bg-[#C70B3E] hover:text-[#FCFBF8] transition-colors"
                >
                  <span>{HERO_CONTENT.primaryCta}</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
                <a
                  href="#why-ark"
                  className="inline-flex items-center gap-1 text-xs font-medium text-[#FCFBF8]/90"
                >
                  <span>{HERO_CONTENT.secondaryCta}</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>

            {/* Mobile Stage 3 Expanded Editorial Statement (scroll-revealed) */}
            <div
              ref={mobileStageCaptionRef}
              className="lg:hidden absolute inset-x-5 bottom-6 z-20 opacity-0 pointer-events-none space-y-1.5"
            >
              <span className="text-[10px] uppercase tracking-[0.2em] text-[#FCFBF8]/80 font-medium block">
                Consulting · Communication · Creative services
              </span>
              <p className="font-serif text-3xl text-[#FCFBF8] leading-tight">
                Thoughtful work, from start to finish.
              </p>
            </div>

            {/* Stage C Expanded Editorial Caption (desktop scroll-revealed) */}
            <div
              ref={stageCaptionRef}
              className="hidden lg:flex absolute inset-x-10 bottom-10 items-end justify-between gap-8 opacity-0 pointer-events-none"
            >
              <div className="max-w-2xl space-y-2">
                <span className="text-[11px] uppercase tracking-[0.22em] text-[#FCFBF8]/80 font-medium block">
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

            {/* Bottom Scroll Cue (Desktop & Tablet) */}
            <div className="hidden sm:flex absolute bottom-3.5 left-4 right-4 md:bottom-4 md:left-7 md:right-7 items-center justify-between text-[#FCFBF8]/90 text-[10px] sm:text-xs tracking-[0.18em] uppercase">
              <span ref={bottomTaglineRef} className="hidden sm:inline">
                {HERO_CONTENT.tagline}
              </span>
              <a
                href="#challenges"
                className="inline-flex items-center gap-2 ml-auto px-3.5 py-1.5 rounded-full bg-[#191A1A]/55 border border-[#FCFBF8]/20 hover:bg-[#C70B3E] transition-colors"
              >
                <span>Scroll to explore</span>
                <ArrowDown className="w-3.5 h-3.5" />
              </a>
            </div>
          </motion.div>

          {/* Compact Pillar Strip (Tablet & Desktop; Mobile integrates into full-bleed poster) */}
          <div
            ref={pillarStripRef}
            className="hidden sm:flex mt-4 pt-3 border-t border-[#191A1A]/10 flex-wrap items-center justify-between gap-2 will-change-transform"
          >
            <span className="text-[10px] uppercase tracking-[0.2em] text-[#6C6C68]">
              Value at work
            </span>
            <div className="flex flex-wrap items-center gap-x-5 gap-y-1">
              {HERO_CONTENT.pillars.map((pillar) => (
                <span
                  key={pillar}
                  className="text-[10px] font-medium tracking-[0.18em] text-[#191A1A]/75"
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
