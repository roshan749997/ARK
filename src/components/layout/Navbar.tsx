import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { NAV_LINKS } from '../../data/homeContent';

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 32);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-colors duration-200 ${
        scrolled
          ? 'bg-[#FCFBF8]/95 border-b border-[#191A1A]/10 py-3.5 shadow-[0_1px_12px_rgba(25,26,26,0.04)]'
          : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-[1440px] mx-auto px-6 md:px-12 flex items-center justify-between">
        <a href="#home" className="flex items-center gap-3 shrink-0" aria-label="Ark Home">
          <img
            src="/images/ref_asset_0.webp"
            alt="Ark, The Communication Company"
            className="h-9 md:h-10 w-auto object-contain mix-blend-multiply"
          />
        </a>

        {/* Desktop Navigation */}
        <nav className="hidden lg:flex items-center gap-8">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-[#191A1A]/80 hover:text-[#191A1A] transition-colors relative group py-1"
            >
              {link.label}
              <span className="absolute bottom-0 left-0 w-0 h-[1.5px] bg-[#C70B3E] transition-all duration-300 group-hover:w-full" />
            </a>
          ))}
        </nav>

        <div className="hidden lg:flex items-center gap-4">
          <a
            href="#contact"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#191A1A] text-[#FCFBF8] text-sm font-medium hover:bg-[#C70B3E] transition-colors duration-300 group"
          >
            <span>Start a conversation</span>
            <ArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </a>
        </div>

        {/* Mobile Menu Button */}
        <button
          type="button"
          onClick={() => setMobileOpen(!mobileOpen)}
          className="lg:hidden p-2.5 rounded-full border border-[#191A1A]/15 text-[#191A1A] hover:bg-[#E9E7E1] transition-colors"
          aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={mobileOpen}
        >
          {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Mobile Full-Height Editorial Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="lg:hidden bg-[#FCFBF8] border-b border-[#191A1A]/10 min-h-[calc(100vh-68px)] flex flex-col justify-between px-6 py-8"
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
                  onClick={() => setMobileOpen(false)}
                  variants={{
                    hidden: { opacity: 0, x: -16 },
                    visible: { opacity: 1, x: 0, transition: { duration: 0.4, ease: [0.22, 1, 0.36, 1] } },
                  }}
                  whileTap={{ scale: 0.98 }}
                  className="py-4 flex items-baseline justify-between group"
                >
                  <span className="font-serif text-3xl text-[#191A1A] group-hover:text-[#C70B3E] transition-colors">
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
