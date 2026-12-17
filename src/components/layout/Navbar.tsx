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
import { ArrowUpRight, Layers, Menu, X } from 'lucide-react';
import { NAV_LINKS, CONTACT_CONTENT } from '../../data/homeContent';
import { EASE_EDITORIAL, MagneticWrap } from '../motion/MotionPrimitives';

interface NavbarProps {
  selectedCount?: number;
  onOpenScope?: () => void;
}

const MENU_PREVIEWS = [
  '/images/hero-editorial.jpg',
  '/images/about-documentary.jpg',
  '/images/research-planning.jpg',
  '/images/ind-education.jpg',
  '/images/work-institutional.jpg',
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

  // Track active section in viewport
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

  // Lock background scroll & handle Escape on full-screen CinematicMenu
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

  const activeIdx = Math.max(
    0,
    NAV_LINKS.findIndex((l) => l.href === activeHref)
  );
  const activeLabel = NAV_LINKS[activeIdx]?.label ?? 'Home';

  return (
    <>
      <header
        className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
          scrolled ? 'pt-3 px-4 md:px-8' : 'pt-0 px-0'
        }`}
      >
        <motion.div
          animate={{
            y: scrolled && scrollingDown && !menuOpen ? -4 : 0,
          }}
          transition={{ duration: 0.35, ease: EASE_EDITORIAL }}
          className={`relative overflow-hidden mx-auto transition-all duration-300 flex items-center justify-between ${
            scrolled
              ? 'max-w-[1200px] rounded-full bg-[#FCFBF8] border border-[#191A1A]/12 shadow-[0_10px_30px_rgba(25,26,26,0.08)] px-4 sm:px-6 py-2.5'
              : 'max-w-[1440px] bg-transparent px-5 sm:px-6 md:px-12 py-5'
          }`}
        >
          {scrolled && (
            <motion.div
              style={{ scaleX: smoothProgress }}
              className="absolute bottom-0 left-6 right-6 h-[1.5px] bg-[#C70B3E]/75 origin-left pointer-events-none"
            />
          )}

          <div className="flex items-center gap-3 shrink-0">
            <a href="#home" className="flex items-center gap-3" aria-label="Ark Home">
              <img
                src="/images/ref_asset_0.webp"
                alt="Ark, The Communication Company"
                className={`w-auto object-contain mix-blend-multiply transition-all duration-300 ${
                  scrolled ? 'h-8 md:h-9' : 'h-9 md:h-10'
                }`}
              />
            </a>
            {scrolled && (
              <span className="lg:hidden text-[10px] uppercase tracking-[0.18em] text-[#6C6C68] pl-2.5 border-l border-[#191A1A]/15">
                {activeLabel}
              </span>
            )}
          </div>

          {/* Minimal Editorial Links + Shared Layout Indicator */}
          <LayoutGroup id="navbar-links">
            <nav className="hidden lg:flex items-center gap-2">
              {NAV_LINKS.map((link) => {
                const isActive = activeHref === link.href;
                return (
                  <a
                    key={link.href}
                    href={link.href}
                    onClick={() => setActiveHref(link.href)}
                    className={`relative px-3.5 py-2 text-sm font-medium transition-colors duration-200 ${
                      isActive ? 'text-[#191A1A]' : 'text-[#191A1A]/65 hover:text-[#191A1A]'
                    }`}
                  >
                    {link.label}
                    {isActive && (
                      <motion.span
                        layoutId="nav-active-underline"
                        transition={{ duration: 0.35, ease: EASE_EDITORIAL }}
                        className="absolute bottom-1 left-3.5 right-3.5 h-[1.5px] bg-[#C70B3E]"
                      />
                    )}
                  </a>
                );
              })}
            </nav>
          </LayoutGroup>

          <div className="flex items-center gap-2.5">
            {onOpenScope && (
              <button
                type="button"
                onClick={onOpenScope}
                className="hidden sm:inline-flex items-center gap-2 px-4 py-2 rounded-full border border-[#191A1A]/15 text-xs font-medium text-[#191A1A] hover:border-[#191A1A] transition-colors"
              >
                <Layers className="w-3.5 h-3.5 text-[#C70B3E]" />
                <span>Scope</span>
                {selectedCount > 0 && (
                  <span className="px-1.5 py-0.5 rounded-full bg-[#C70B3E] text-[#FCFBF8] text-[10px] leading-none">
                    {selectedCount}
                  </span>
                )}
              </button>
            )}

            <MagneticWrap className="hidden lg:inline-block">
              <a
                href="#contact"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#191A1A] text-[#FCFBF8] text-sm font-medium hover:bg-[#C70B3E] transition-colors duration-300 group"
              >
                <span>Start a conversation</span>
                <ArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
            </MagneticWrap>

            {/* Full-Screen Cinematic Menu Trigger (Desktop & Mobile) */}
            <button
              type="button"
              onClick={() => setMenuOpen(true)}
              className="p-2.5 rounded-full border border-[#191A1A]/15 text-[#191A1A] hover:bg-[#E9E7E1] transition-colors"
              aria-label="Open navigation menu"
            >
              <Menu className="w-5 h-5" />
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
            initial={
              reduced
                ? { opacity: 0 }
                : { clipPath: 'inset(0% 0% 100% 0%)', opacity: 1 }
            }
            animate={
              reduced
                ? { opacity: 1 }
                : { clipPath: 'inset(0% 0% 0% 0%)', opacity: 1 }
            }
            exit={
              reduced
                ? { opacity: 0 }
                : { clipPath: 'inset(0% 0% 100% 0%)', opacity: 1 }
            }
            transition={{ duration: 0.55, ease: EASE_EDITORIAL }}
            className="fixed inset-0 z-[80] bg-[#191A1A] text-[#FCFBF8] flex flex-col justify-between px-6 sm:px-10 md:px-16 py-8 pb-[max(2rem,env(safe-area-inset-bottom))] overflow-y-auto"
          >
            {/* Top Bar */}
            <div className="max-w-[1440px] w-full mx-auto flex items-center justify-between">
              <div className="bg-[#FCFBF8] px-3.5 py-1.5 rounded-lg">
                <img
                  src="/images/ref_asset_0.webp"
                  alt="Ark, The Communication Company"
                  className="h-8 w-auto object-contain"
                />
              </div>
              <button
                ref={closeBtnRef}
                type="button"
                onClick={() => setMenuOpen(false)}
                aria-label="Close navigation menu"
                className="p-3 rounded-full border border-[#FCFBF8]/20 text-[#FCFBF8] hover:bg-[#FCFBF8] hover:text-[#191A1A] transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Center Editorial Links + Desktop Contextual Image Preview */}
            <div className="max-w-[1440px] w-full mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center my-8">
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
                    initial={reduced ? { opacity: 1 } : { opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.45, delay: 0.12 + i * 0.05, ease: EASE_EDITORIAL }}
                    className="py-4 sm:py-5 flex items-baseline justify-between group"
                  >
                    <span className="font-serif text-4xl sm:text-5xl md:text-6xl text-[#FCFBF8] group-hover:text-[#C70B3E] transition-colors">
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
                      initial={{ opacity: 0, scale: 1.05 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.4, ease: EASE_EDITORIAL }}
                      className="w-full h-full object-cover"
                    />
                  </AnimatePresence>
                </div>
              </div>
            </div>

            {/* Bottom Contact Strip */}
            <div className="max-w-[1440px] w-full mx-auto flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pt-6 border-t border-[#FCFBF8]/15 text-xs text-[#FCFBF8]/70">
              <div className="flex flex-wrap gap-6">
                <span>{CONTACT_CONTENT.email}</span>
                <span>{CONTACT_CONTENT.phone}</span>
              </div>
              <a
                href="#contact"
                onClick={() => setMenuOpen(false)}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#FCFBF8] text-[#191A1A] text-sm font-medium hover:bg-[#C70B3E] hover:text-[#FCFBF8] transition-colors"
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
