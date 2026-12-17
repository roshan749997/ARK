import { useState, useEffect, useRef } from 'react';
import {
  motion,
  AnimatePresence,
  LayoutGroup,
  useScroll,
  useMotionValueEvent,
  useSpring,
  useReducedMotion,
} from 'framer-motion';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { NAV_LINKS, CONTACT_CONTENT } from '../../data/homeContent';
import { EASE_EDITORIAL, MagneticWrap } from '../motion/MotionPrimitives';

interface NavbarProps {
  selectedCount?: number;
  onOpenScope?: () => void;
}

const MENU_PREVIEWS = [
  '/images/hero-editorial.webp',
  '/images/about-documentary.webp',
  '/images/research-planning.webp',
  '/images/ind-education.webp',
  '/images/work-institutional.webp',
];

export function Navbar({ selectedCount = 0, onOpenScope }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [scrollingDown, setScrollingDown] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [hoveredMenuIdx, setHoveredMenuIdx] = useState(0);
  const [activeHref, setActiveHref] = useState('#home');
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const reduced = useReducedMotion();

  const { scrollY, scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, { stiffness: 200, damping: 30, restDelta: 0.001 });

  useMotionValueEvent(scrollY, 'change', (latest) => {
    const prev = scrollY.getPrevious() ?? 0;
    setScrolled(latest > 48);
    if (latest > 180 && latest > prev + 4) {
      setScrollingDown(true);
    } else if (latest < prev - 4 || latest <= 180) {
      setScrollingDown(false);
    }
  });

  useEffect(() => {
    const ids = NAV_LINKS.map((l) => l.href.replace('#', ''));
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveHref(`#${entry.target.id}`);
          }
        }
      },
      { rootMargin: '-35% 0px -55% 0px', threshold: 0.01 }
    );

    for (const id of ids) {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    }
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeBtnRef.current?.focus();

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener('keydown', onKey);
    };
  }, [menuOpen]);

  return (
    <>
      <header
        className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 pt-[var(--safe-area-top)] ${
          scrolled ? 'px-4 md:px-8 mt-2.5' : 'px-0 mt-0'
        }`}
      >
        <motion.div
          animate={{ y: scrolled && scrollingDown && !menuOpen ? -2 : 0 }}
          transition={{ duration: 0.3, ease: EASE_EDITORIAL }}
          className={`relative overflow-hidden mx-auto transition-all duration-300 flex items-center justify-between ${
            scrolled
              ? 'max-w-[1060px] rounded-full bg-[#FCFBF8] border border-[#191A1A]/12 shadow-[0_6px_24px_rgba(25,26,26,0.06)] px-4 sm:px-6 h-[56px]'
              : 'max-w-[1440px] bg-transparent px-[var(--content-gutter)] h-[var(--header-height)]'
          }`}
        >
          {/* Single clean reading progress line */}
          {scrolled && (
            <motion.div
              style={{ scaleX: smoothProgress }}
              className="absolute bottom-0 left-6 right-6 h-[1.5px] bg-[#C70B3E]/75 origin-left pointer-events-none"
            />
          )}

          <a href="#home" className="flex items-center shrink-0" aria-label="Ark Home">
            <img
              src="/images/ref_asset_0.webp"
              alt="Ark, The Communication Company"
              className={`w-auto object-contain mix-blend-multiply transition-all duration-300 ${
                scrolled ? 'h-7 md:h-8' : 'h-8 md:h-9'
              }`}
            />
          </a>

          {/* Compact Adaptive Desktop Navigation */}
          <LayoutGroup id="navbar-links">
            <nav className="hidden lg:flex items-center gap-1">
              {NAV_LINKS.map((link) => {
                const isActive = activeHref === link.href;
                return (
                  <a
                    key={link.href}
                    href={link.href}
                    onClick={() => setActiveHref(link.href)}
                    className={`relative px-3.5 py-1.5 text-sm font-medium transition-colors duration-200 ${
                      isActive ? 'text-[#191A1A]' : 'text-[#191A1A]/65 hover:text-[#191A1A]'
                    }`}
                  >
                    {link.label}
                    {isActive && (
                      <motion.span
                        layoutId="nav-active-underline"
                        transition={{ duration: 0.35, ease: EASE_EDITORIAL }}
                        className="absolute bottom-0.5 left-3.5 right-3.5 h-[1.5px] bg-[#C70B3E]"
                      />
                    )}
                  </a>
                );
              })}
            </nav>
          </LayoutGroup>

          <div className="flex items-center gap-2">
            {onOpenScope && selectedCount > 0 && (
              <button
                type="button"
                onClick={onOpenScope}
                className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-[#191A1A]/15 text-xs font-medium text-[#191A1A] hover:border-[#191A1A] transition-colors"
              >
                <span>Scope</span>
                <span className="px-1.5 py-0.5 rounded-full bg-[#C70B3E] text-[#FCFBF8] text-[10px] leading-none">
                  {selectedCount}
                </span>
              </button>
            )}

            <div className="hidden lg:block">
              <MagneticWrap>
                <a
                  href="#contact"
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#191A1A] text-[#FCFBF8] text-xs font-medium hover:bg-[#C70B3E] transition-colors duration-300 group"
                >
                  <span>Start a conversation</span>
                  <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>
              </MagneticWrap>
            </div>

            {/* Compact Mobile Contact Link */}
            <a
              href="#contact"
              className="lg:hidden inline-flex items-center gap-1 px-3 py-2 rounded-full bg-[#191A1A] text-[#FCFBF8] text-xs font-medium min-h-[38px]"
            >
              <span>Contact</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>

            {/* Full-Screen Cinematic Menu Trigger */}
            <button
              type="button"
              onClick={() => setMenuOpen(true)}
              className="p-2.5 rounded-full border border-[#191A1A]/15 text-[#191A1A] hover:bg-[#E9E7E1] transition-colors min-w-[40px] min-h-[40px] flex items-center justify-center"
              aria-label="Open navigation menu"
            >
              <Menu className="w-4 h-4" />
            </button>
          </div>
        </motion.div>
      </header>

      {/* Full-Screen Cinematic Navigation Overlay */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Site navigation"
            initial={reduced ? { opacity: 0 } : { clipPath: 'inset(0% 0% 100% 0%)' }}
            animate={reduced ? { opacity: 1 } : { clipPath: 'inset(0% 0% 0% 0%)' }}
            exit={reduced ? { opacity: 0 } : { clipPath: 'inset(0% 0% 100% 0%)' }}
            transition={{ duration: 0.52, ease: EASE_EDITORIAL }}
            className="fixed inset-0 z-[80] bg-[#191A1A] text-[#FCFBF8] h-[100dvh] flex flex-col justify-between px-6 sm:px-10 md:px-14 py-6 pb-[max(1.5rem,env(safe-area-inset-bottom))] overflow-y-auto"
          >
            {/* Top Bar */}
            <div className="max-w-[1440px] w-full mx-auto flex items-center justify-between shrink-0">
              <div className="bg-[#FCFBF8] px-3 py-1.5 rounded-lg">
                <img
                  src="/images/ref_asset_0.webp"
                  alt="Ark, The Communication Company"
                  className="h-7 sm:h-8 w-auto object-contain"
                />
              </div>
              <button
                ref={closeBtnRef}
                type="button"
                onClick={() => setMenuOpen(false)}
                aria-label="Close navigation menu"
                className="p-2.5 rounded-full border border-[#FCFBF8]/20 text-[#FCFBF8] hover:bg-[#FCFBF8] hover:text-[#191A1A] transition-colors min-w-[44px] min-h-[44px] flex items-center justify-center"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Balanced Center Links + Contextual Preview */}
            <div className="max-w-[1440px] w-full mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center my-4">
              <nav className="lg:col-span-7 divide-y divide-[#FCFBF8]/15 border-y border-[#FCFBF8]/15">
                {NAV_LINKS.map((link, i) => (
                  <motion.a
                    key={link.href}
                    href={link.href}
                    onMouseEnter={() => setHoveredMenuIdx(i)}
                    onFocus={() => setHoveredMenuIdx(i)}
                    onClick={() => {
                      setActiveHref(link.href);
                      setMenuOpen(false);
                    }}
                    initial={reduced ? { opacity: 1 } : { opacity: 0, y: 18 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.42, delay: 0.1 + i * 0.045, ease: EASE_EDITORIAL }}
                    className="py-3.5 sm:py-4 flex items-baseline justify-between group"
                  >
                    <span className="font-serif text-3xl sm:text-5xl text-[#FCFBF8] group-hover:text-[#C70B3E] transition-colors">
                      {link.label}
                    </span>
                    <span className="text-xs uppercase tracking-[0.2em] text-[#FCFBF8]/45 group-hover:text-[#FCFBF8]">
                      0{i + 1}
                    </span>
                  </motion.a>
                ))}
              </nav>

              <div className="hidden lg:block lg:col-span-5">
                <div className="relative aspect-[4/3] rounded-2xl overflow-hidden bg-[#FCFBF8]/5">
                  <AnimatePresence mode="wait">
                    <motion.img
                      key={MENU_PREVIEWS[hoveredMenuIdx]}
                      src={MENU_PREVIEWS[hoveredMenuIdx]}
                      alt={NAV_LINKS[hoveredMenuIdx]?.label}
                      initial={{ opacity: 0, clipPath: 'inset(8% 0% 0% 0%)', scale: 1.05 }}
                      animate={{ opacity: 1, clipPath: 'inset(0% 0% 0% 0%)', scale: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.42, ease: EASE_EDITORIAL }}
                      className="w-full h-full object-cover"
                    />
                  </AnimatePresence>
                </div>
              </div>
            </div>

            {/* Bottom Contact Strip */}
            <div className="max-w-[1440px] w-full mx-auto flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pt-5 border-t border-[#FCFBF8]/15 text-xs text-[#FCFBF8]/70 shrink-0">
              <div className="flex flex-wrap gap-5">
                <span>{CONTACT_CONTENT.email}</span>
                <span>{CONTACT_CONTENT.phone}</span>
              </div>
              <a
                href="#contact"
                onClick={() => setMenuOpen(false)}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#FCFBF8] text-[#191A1A] text-xs sm:text-sm font-medium hover:bg-[#C70B3E] hover:text-[#FCFBF8] transition-colors"
              >
                <span>Start a conversation</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
