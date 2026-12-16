import { useState, useEffect } from 'react';
import {
  motion,
  AnimatePresence,
  LayoutGroup,
  useScroll,
  useMotionValueEvent,
  useSpring,
} from 'framer-motion';
import { ArrowUpRight, Layers, Menu, X } from 'lucide-react';
import { NAV_LINKS } from '../../data/homeContent';
import { MagneticWrap } from '../motion/MotionPrimitives';

interface NavbarProps {
  selectedCount?: number;
  onOpenScope?: () => void;
}

export function Navbar({ selectedCount = 0, onOpenScope }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [scrollingDown, setScrollingDown] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeHref, setActiveHref] = useState('#home');

  const { scrollY, scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, { stiffness: 220, damping: 32, restDelta: 0.001 });

  useMotionValueEvent(scrollY, 'change', (latest) => {
    const prev = scrollY.getPrevious() ?? 0;
    setScrolled(latest > 40);
    if (latest > 160 && latest > prev + 4) {
      setScrollingDown(true);
    } else if (latest < prev - 4 || latest <= 160) {
      setScrollingDown(false);
    }
  });

  // Track active section in viewport for smooth layoutId pill indicator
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

  const activeIdx = Math.max(
    0,
    NAV_LINKS.findIndex((l) => l.href === activeHref)
  );
  const activeLabel = NAV_LINKS[activeIdx]?.label ?? 'Home';

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled ? 'pt-3 px-4 md:px-8' : 'pt-0 px-0'
      }`}
    >
      <motion.div
        animate={{
          scale: scrolled && scrollingDown && !mobileOpen ? 0.985 : 1,
          y: scrolled && scrollingDown && !mobileOpen ? -2 : 0,
        }}
        transition={{ type: 'spring', stiffness: 320, damping: 30 }}
        className={`relative overflow-hidden mx-auto transition-colors duration-300 flex items-center justify-between ${
          scrolled
            ? 'max-w-[1280px] rounded-full bg-[#FCFBF8] border border-[#191A1A]/12 shadow-[0_10px_32px_rgba(25,26,26,0.08)] px-4 sm:px-5 md:px-7 py-2.5'
            : 'max-w-[1440px] bg-transparent px-6 md:px-12 py-5'
        }`}
      >
        {/* Embedded crimson reading progress line along bottom of floating pill */}
        {scrolled && (
          <motion.div
            style={{ scaleX: smoothProgress }}
            className="absolute bottom-0 left-6 right-6 h-[2px] bg-[#C70B3E]/70 origin-left pointer-events-none"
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

          {/* Mobile live section indicator inside floating pill */}
          <AnimatePresence mode="wait">
            {scrolled && (
              <motion.span
                key={activeLabel}
                initial={{ opacity: 0, y: 4 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -4 }}
                transition={{ duration: 0.2 }}
                className="lg:hidden text-[10px] uppercase tracking-[0.18em] text-[#6C6C68] pl-2.5 border-l border-[#191A1A]/15"
              >
                0{activeIdx + 1} · {activeLabel}
              </motion.span>
            )}
          </AnimatePresence>
        </div>

        {/* Desktop Navigation with Numbered Active Pill */}
        <LayoutGroup id="navbar-links">
          <nav className="hidden lg:flex items-center gap-1">
            {NAV_LINKS.map((link, idx) => {
              const isActive = activeHref === link.href;
              return (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setActiveHref(link.href)}
                  className={`relative px-4 py-2 text-sm font-medium rounded-full transition-colors duration-200 inline-flex items-center gap-1.5 ${
                    isActive ? 'text-[#191A1A]' : 'text-[#191A1A]/70 hover:text-[#191A1A]'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-pill"
                      transition={{ type: 'spring', stiffness: 360, damping: 32 }}
                      className="absolute inset-0 rounded-full bg-[#E9E7E1] -z-10"
                    />
                  )}
                  <span
                    className={`text-[10px] font-mono transition-colors ${
                      isActive ? 'text-[#C70B3E]' : 'text-[#6C6C68]/70'
                    }`}
                  >
                    0{idx + 1}
                  </span>
                  <span>{link.label}</span>
                </a>
              );
            })}
          </nav>
        </LayoutGroup>

        <div className="hidden lg:flex items-center gap-2.5">
          {onOpenScope && (
            <motion.button
              type="button"
              onClick={onOpenScope}
              whileHover={{ y: -1 }}
              whileTap={{ scale: 0.96 }}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full border border-[#191A1A]/15 text-xs font-medium text-[#191A1A] hover:border-[#191A1A] transition-colors"
            >
              <Layers className="w-3.5 h-3.5 text-[#C70B3E]" />
              <span>Scope</span>
              {selectedCount > 0 && (
                <span className="px-1.5 py-0.5 rounded-full bg-[#C70B3E] text-[#FCFBF8] text-[10px] leading-none">
                  {selectedCount}
                </span>
              )}
            </motion.button>
          )}

          <MagneticWrap strength={0.18}>
            <a
              href="#contact"
              className="inline-flex items-center gap-2.5 px-5 py-2.5 rounded-full bg-[#191A1A] text-[#FCFBF8] text-sm font-medium hover:bg-[#C70B3E] transition-colors duration-300 group"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-[#C70B3E] group-hover:bg-[#FCFBF8] transition-colors" />
              <span>Start a conversation</span>
              <ArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
          </MagneticWrap>
        </div>

        {/* Mobile Actions: Quick Scope Pill + Menu Button */}
        <div className="lg:hidden flex items-center gap-2">
          {onOpenScope && selectedCount > 0 && (
            <button
              type="button"
              onClick={onOpenScope}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-full bg-[#191A1A] text-[#FCFBF8] text-xs font-medium"
            >
              <span>Scope</span>
              <span className="px-1.5 py-0.5 rounded-full bg-[#C70B3E] text-[10px] leading-none">
                {selectedCount}
              </span>
            </button>
          )}
          <button
            type="button"
            onClick={() => setMobileOpen(!mobileOpen)}
            className="p-2.5 rounded-full border border-[#191A1A]/15 text-[#191A1A] hover:bg-[#E9E7E1] transition-colors"
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </motion.div>

      {/* Mobile Full-Height Editorial Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="lg:hidden mt-2 rounded-2xl bg-[#FCFBF8] border border-[#191A1A]/10 min-h-[calc(100vh-84px)] flex flex-col justify-between px-6 py-8 shadow-xl"
          >
            <motion.div
              initial="hidden"
              animate="visible"
              variants={{
                hidden: {},
                visible: { transition: { staggerChildren: 0.06, delayChildren: 0.08 } },
              }}
              className="flex flex-col divide-y divide-[#191A1A]/10"
            >
              {NAV_LINKS.map((link, i) => (
                <motion.a
                  key={link.href}
                  href={link.href}
                  onClick={() => {
                    setActiveHref(link.href);
                    setMobileOpen(false);
                  }}
                  variants={{
                    hidden: { opacity: 0, x: -16 },
                    visible: {
                      opacity: 1,
                      x: 0,
                      transition: { duration: 0.4, ease: [0.22, 1, 0.36, 1] },
                    },
                  }}
                  whileTap={{ scale: 0.98 }}
                  className="py-4 flex items-baseline justify-between group"
                >
                  <span
                    className={`font-serif text-3xl transition-colors ${
                      activeHref === link.href
                        ? 'text-[#C70B3E]'
                        : 'text-[#191A1A] group-hover:text-[#C70B3E]'
                    }`}
                  >
                    {link.label}
                  </span>
                  <span className="text-xs text-[#6C6C68]">0{i + 1}</span>
                </motion.a>
              ))}
            </motion.div>

            <div className="space-y-5 pt-6 border-t border-[#191A1A]/15">
              <div className="text-xs text-[#6C6C68] space-y-1">
                <p className="uppercase tracking-[0.18em] text-[#C70B3E] font-medium">Reach Us</p>
                <p>team@arkcommunications.in · +91 98158 55227</p>
              </div>
              <a
                href="#contact"
                onClick={() => setMobileOpen(false)}
                className="w-full inline-flex items-center justify-center gap-2 px-6 py-4 rounded-full bg-[#191A1A] text-[#FCFBF8] text-sm font-medium"
              >
                <span>Start a conversation</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
