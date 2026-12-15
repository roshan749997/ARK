import { useEffect, useMemo, useRef, useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { ArrowUpRight, Check, Plus, Search, Trash2, X } from 'lucide-react';
import { SERVICE_CATALOGUE } from '../../data/homeContent';
import { EASE_EDITORIAL } from '../motion/MotionPrimitives';

interface ScopeBuilderDrawerProps {
  open: boolean;
  onClose: () => void;
  selectedIds: string[];
  onToggleService: (id: string) => void;
  onClear: () => void;
  contextNote: string;
  onContextChange: (val: string) => void;
  onContinueToContact: () => void;
}

export function ScopeBuilderDrawer({
  open,
  onClose,
  selectedIds,
  onToggleService,
  onClear,
  contextNote,
  onContextChange,
  onContinueToContact,
}: ScopeBuilderDrawerProps) {
  const [query, setQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState<string>('All');
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const reduced = useReducedMotion();

  const categories = useMemo(
    () => ['All', ...Array.from(new Set(SERVICE_CATALOGUE.map((s) => s.category)))],
    []
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return SERVICE_CATALOGUE.filter((item) => {
      const catMatch = activeCategory === 'All' || item.category === activeCategory;
      const qMatch =
        !q ||
        item.name.toLowerCase().includes(q) ||
        item.description.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q);
      return catMatch && qMatch;
    });
  }, [query, activeCategory]);

  const selectedItems = useMemo(
    () => SERVICE_CATALOGUE.filter((s) => selectedIds.includes(s.id)),
    [selectedIds]
  );

  // Escape key & scroll lock + focus management
  useEffect(() => {
    if (!open) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeBtnRef.current?.focus();

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKey);
    };
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <div
          className="fixed inset-0 z-[70] flex justify-end"
          role="dialog"
          aria-modal="true"
          aria-label="Build your scope"
        >
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={onClose}
            className="fixed inset-0 bg-[#191A1A]/55 backdrop-blur-sm"
          />

          {/* Slide-Over Panel (Full-screen on mobile, right-side drawer on desktop) */}
          <motion.div
            initial={reduced ? { opacity: 0 } : { x: '100%' }}
            animate={reduced ? { opacity: 1 } : { x: 0 }}
            exit={reduced ? { opacity: 0 } : { x: '100%' }}
            transition={{ duration: 0.4, ease: EASE_EDITORIAL }}
            className="relative z-10 w-full md:max-w-2xl bg-[#FCFBF8] text-[#191A1A] h-full flex flex-col shadow-2xl"
          >
            {/* Header */}
            <div className="px-5 sm:px-8 py-5 border-b border-[#191A1A]/10 flex items-start justify-between gap-4 shrink-0">
              <div>
                <span className="text-[11px] uppercase tracking-[0.2em] text-[#C70B3E] font-medium block mb-1">
                  Build your scope
                </span>
                <h2 className="font-serif text-2xl sm:text-3xl text-[#191A1A]">
                  Build a brief that fits.
                </h2>
              </div>
              <button
                ref={closeBtnRef}
                type="button"
                onClick={onClose}
                aria-label="Close scope builder"
                className="p-2.5 rounded-full border border-[#191A1A]/15 hover:bg-[#E9E7E1] transition-colors shrink-0"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Search & Category Filter */}
            <div className="px-5 sm:px-8 py-4 border-b border-[#191A1A]/10 space-y-3 shrink-0 bg-[#FCFBF8]">
              <div className="relative">
                <Search className="w-4 h-4 text-[#6C6C68] absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Find a service..."
                  className="w-full pl-10 pr-4 py-2.5 rounded-full bg-[#E9E7E1]/60 border border-[#191A1A]/10 text-sm text-[#191A1A] placeholder:text-[#6C6C68] focus:outline-none focus:border-[#C70B3E]"
                />
              </div>
              <div className="flex items-center gap-2 overflow-x-auto pb-1 no-scrollbar">
                {categories.map((cat) => {
                  const active = activeCategory === cat;
                  return (
                    <button
                      key={cat}
                      type="button"
                      onClick={() => setActiveCategory(cat)}
                      className={`px-3.5 py-1.5 rounded-full text-xs font-medium whitespace-nowrap transition-colors ${
                        active
                          ? 'bg-[#191A1A] text-[#FCFBF8]'
                          : 'bg-[#E9E7E1]/60 text-[#191A1A]/75 hover:bg-[#E9E7E1]'
                      }`}
                    >
                      {cat}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Scrollable Service List + Context */}
            <div className="flex-1 overflow-y-auto px-5 sm:px-8 py-5 space-y-6">
              <div className="divide-y divide-[#191A1A]/10">
                {filtered.map((item) => {
                  const selected = selectedIds.includes(item.id);
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => onToggleService(item.id)}
                      className="w-full text-left py-4 flex items-start justify-between gap-4 group"
                    >
                      <div className="space-y-1">
                        <span className="text-[10px] uppercase tracking-[0.16em] text-[#6C6C68] block">
                          {item.category}
                        </span>
                        <h3 className="font-serif text-xl text-[#191A1A] group-hover:text-[#C70B3E] transition-colors">
                          {item.name}
                        </h3>
                        <p className="text-xs sm:text-sm text-[#6C6C68] leading-relaxed">
                          {item.description}
                        </p>
                      </div>
                      <span
                        className={`mt-1 w-8 h-8 rounded-full flex items-center justify-center shrink-0 transition-colors ${
                          selected
                            ? 'bg-[#C70B3E] text-[#FCFBF8]'
                            : 'border border-[#191A1A]/20 text-[#191A1A] group-hover:border-[#191A1A]'
                        }`}
                      >
                        {selected ? <Check className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
                      </span>
                    </button>
                  );
                })}
                {filtered.length === 0 && (
                  <p className="py-8 text-sm text-[#6C6C68] text-center">
                    No services matched "{query}".
                  </p>
                )}
              </div>

              {/* Live Selected Summary + Optional Context */}
              <div className="p-5 rounded-2xl bg-[#E9E7E1]/55 border border-[#191A1A]/10 space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-xs uppercase tracking-[0.18em] text-[#191A1A] font-medium">
                    My scope ({selectedItems.length})
                  </span>
                  {selectedItems.length > 0 && (
                    <button
                      type="button"
                      onClick={onClear}
                      className="inline-flex items-center gap-1 text-xs text-[#6C6C68] hover:text-[#C70B3E] transition-colors"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                      <span>Clear</span>
                    </button>
                  )}
                </div>

                {selectedItems.length === 0 ? (
                  <p className="text-xs text-[#6C6C68]">
                    Services you select will appear here. Your scope is entirely editable.
                  </p>
                ) : (
                  <div className="flex flex-wrap gap-2">
                    {selectedItems.map((s) => (
                      <button
                        key={s.id}
                        type="button"
                        onClick={() => onToggleService(s.id)}
                        className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#FCFBF8] border border-[#191A1A]/15 text-xs font-medium text-[#191A1A] hover:border-[#C70B3E]"
                      >
                        <span>{s.name}</span>
                        <X className="w-3 h-3 text-[#6C6C68]" />
                      </button>
                    ))}
                  </div>
                )}

                <div>
                  <label
                    htmlFor="scope-context-note"
                    className="block text-[11px] uppercase tracking-[0.14em] text-[#6C6C68] mb-1.5"
                  >
                    A little context (optional)
                  </label>
                  <textarea
                    id="scope-context-note"
                    rows={2}
                    value={contextNote}
                    onChange={(e) => onContextChange(e.target.value)}
                    placeholder="Timeline, audience, or objective..."
                    className="w-full px-3.5 py-2.5 rounded-lg bg-[#FCFBF8] border border-[#191A1A]/15 text-sm text-[#191A1A] focus:outline-none focus:border-[#C70B3E] resize-none"
                  />
                </div>
              </div>
            </div>

            {/* Sticky Bottom Bar */}
            <div className="px-5 sm:px-8 py-4 pb-[max(1rem,env(safe-area-inset-bottom))] border-t border-[#191A1A]/10 bg-[#FCFBF8] flex items-center justify-between gap-4 shrink-0">
              <div className="text-xs text-[#6C6C68]">
                <span className="font-medium text-[#191A1A]">{selectedItems.length}</span>{' '}
                {selectedItems.length === 1 ? 'service' : 'services'} selected
              </div>
              <button
                type="button"
                onClick={onContinueToContact}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-[#191A1A] text-[#FCFBF8] text-xs sm:text-sm font-medium hover:bg-[#C70B3E] transition-colors"
              >
                <span>Continue with this scope</span>
                <ArrowUpRight className="w-4 h-4" />
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
