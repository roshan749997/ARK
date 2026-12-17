import { useRef, useState } from 'react';
import { motion, AnimatePresence, LayoutGroup } from 'framer-motion';
import { ArrowUpRight, ChevronDown } from 'lucide-react';
import { EASE_EDITORIAL, MaskedLineReveal } from '../motion/MotionPrimitives';
import { DoubleBufferedImage } from '../motion/DoubleBufferedImage';
import { MobileImageReveal } from '../motion/MobileMotion';
import { SERVICES_CONTENT } from '../../data/homeContent';

const SERVICE_IMAGES = SERVICES_CONTENT.services.map((s) => s.image);

export function Services({
  onOpenScope,
  selectedCount = 0,
}: {
  onOpenScope?: () => void;
  selectedCount?: number;
}) {
  const [activeIndex, setActiveIndex] = useState(0);
  const prevIdxRef = useRef(0);
  const [mobileOpenIndex, setMobileOpenIndex] = useState<number | null>(0);

  const direction = activeIndex >= prevIdxRef.current ? 1 : -1;
  const selectService = (idx: number) => {
    prevIdxRef.current = activeIndex;
    setActiveIndex(idx);
  };

  const activeService = SERVICES_CONTENT.services[activeIndex];

  return (
    <section id="services" className="py-12 md:py-22 bg-[#FCFBF8]">
      <div className="max-w-[1440px] mx-auto px-[var(--content-gutter)] space-y-10 md:space-y-14">
        {/* Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
          <div className="lg:col-span-7">
            <span className="text-xs uppercase tracking-[0.22em] text-[#C70B3E] font-medium block mb-4">
              {SERVICES_CONTENT.eyebrow}
            </span>
            <MaskedLineReveal>
              <h2 className="font-serif text-4xl sm:text-5xl md:text-6xl leading-[1.04] text-[#191A1A]">
                {SERVICES_CONTENT.headline}
              </h2>
            </MaskedLineReveal>
          </div>
          <div className="lg:col-span-5">
            <p className="text-base md:text-lg text-[#6C6C68] leading-relaxed">
              {SERVICES_CONTENT.description}
            </p>
          </div>
        </div>

        {/* Desktop Interactive Service Explorer with Direction-Aware Masking */}
        <div className="hidden lg:grid grid-cols-12 gap-12 items-start">
          <LayoutGroup id="services-explorer">
            <div className="col-span-6 divide-y divide-[#191A1A]/15 border-y border-[#191A1A]/15">
              {SERVICES_CONTENT.services.map((service, idx) => {
                const isActive = idx === activeIndex;
                return (
                  <button
                    key={service.number}
                    type="button"
                    onClick={() => selectService(idx)}
                    onMouseEnter={() => selectService(idx)}
                    className="relative w-full text-left py-6 px-5 transition-colors duration-300 flex items-center justify-between gap-4 group"
                  >
                    {isActive && (
                      <motion.div
                        layoutId="service-active-bg"
                        transition={{ duration: 0.4, ease: EASE_EDITORIAL }}
                        className="absolute inset-0 bg-[#E9E7E1]/80 -z-10"
                      />
                    )}
                    <div className="flex items-baseline gap-5">
                      <span
                        className={`font-serif text-2xl transition-colors duration-300 ${
                          isActive ? 'text-[#C70B3E]' : 'text-[#6C6C68]'
                        }`}
                      >
                        {service.number}
                      </span>
                      <div>
                        <h3 className="font-serif text-2xl xl:text-[1.7rem] text-[#191A1A]">
                          {service.title}
                        </h3>
                        <p className="text-sm text-[#6C6C68] mt-1">{service.summary}</p>
                      </div>
                    </div>
                    <ArrowUpRight
                      className={`w-5 h-5 shrink-0 transition-all duration-300 ${
                        isActive
                          ? 'text-[#C70B3E] translate-x-0.5 -translate-y-0.5 opacity-100'
                          : 'text-[#6C6C68] opacity-40 group-hover:opacity-100'
                      }`}
                    />
                  </button>
                );
              })}
            </div>
          </LayoutGroup>

          {/* Right Coordinated Visual & Content Unit */}
          <div className="col-span-6 sticky top-28">
            <div className="rounded-2xl overflow-hidden bg-[#E9E7E1]/45 border border-[#191A1A]/10">
              <DoubleBufferedImage
                src={activeService.image}
                alt={activeService.title}
                direction={direction}
                preloadSrcs={SERVICE_IMAGES}
                className="aspect-[16/10]"
              />
              <AnimatePresence mode="wait" custom={direction}>
                <motion.div
                  key={activeService.number}
                  initial={{ opacity: 0, y: direction * 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: direction * -10 }}
                  transition={{ duration: 0.28, ease: EASE_EDITORIAL }}
                  className="p-7 xl:p-8 space-y-3.5"
                >
                  <span className="text-xs uppercase tracking-[0.2em] text-[#C70B3E] font-medium">
                    {activeService.number} · Service capability
                  </span>
                  <h3 className="font-serif text-3xl text-[#191A1A]">{activeService.title}</h3>
                  <p className="text-base text-[#6C6C68] leading-relaxed">{activeService.details}</p>
                  <div className="pt-1.5">
                    <button
                      type="button"
                      onClick={() => onOpenScope?.()}
                      className="inline-flex items-center gap-2 text-sm font-medium text-[#191A1A] hover:text-[#C70B3E] transition-colors"
                    >
                      <span>
                        {selectedCount > 0 ? `Review my scope (${selectedCount})` : 'Build your scope'}
                      </span>
                      <ArrowUpRight className="w-4 h-4" />
                    </button>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>

        {/* Mobile & Tablet Accessible Accordion with Shared Marker & Image Reveal */}
        <LayoutGroup id="services-mobile-accordion">
          <div className="lg:hidden divide-y divide-[#191A1A]/15 border-y border-[#191A1A]/15">
            {SERVICES_CONTENT.services.map((service, idx) => {
              const isOpen = mobileOpenIndex === idx;
              return (
                <div key={service.number} className="relative py-4">
                  {isOpen && (
                    <motion.div
                      layoutId="service-mobile-active"
                      transition={{ duration: 0.35, ease: EASE_EDITORIAL }}
                      className="absolute left-0 top-3 bottom-3 w-[3px] rounded-full bg-[#C70B3E]"
                    />
                  )}
                  <button
                    type="button"
                    onClick={() => setMobileOpenIndex(isOpen ? null : idx)}
                    aria-expanded={isOpen}
                    className="w-full text-left pl-3.5 flex items-center justify-between gap-4 py-1.5 active:scale-[0.99] transition-transform"
                  >
                    <div className="flex items-baseline gap-3.5">
                      <span className={`font-serif text-xl transition-colors ${isOpen ? 'text-[#C70B3E]' : 'text-[#6C6C68]'}`}>
                        {service.number}
                      </span>
                      <h3 className="font-serif text-2xl text-[#191A1A]">{service.title}</h3>
                    </div>
                    <ChevronDown
                      className={`w-5 h-5 shrink-0 transition-transform duration-300 ${
                        isOpen ? 'rotate-180 text-[#C70B3E]' : 'text-[#6C6C68]'
                      }`}
                    />
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.35, ease: EASE_EDITORIAL }}
                        className="overflow-hidden"
                      >
                        <div className="pt-3.5 pb-2 pl-3.5 space-y-3.5">
                          <MobileImageReveal
                            src={service.image}
                            alt={service.title}
                            className="rounded-xl"
                          />
                          <p className="text-sm font-medium text-[#191A1A]/80">{service.summary}</p>
                          <p className="text-sm text-[#6C6C68] leading-relaxed">{service.details}</p>
                          <button
                            type="button"
                            onClick={() => onOpenScope?.()}
                            className="inline-flex items-center gap-1.5 text-xs font-medium text-[#C70B3E] pt-1"
                          >
                            <span>
                              {selectedCount > 0
                                ? `Review my scope (${selectedCount})`
                                : 'Build your scope'}
                            </span>
                            <ArrowUpRight className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </LayoutGroup>

        {/* Two Engagement Models */}
        <div className="pt-12 border-t border-[#191A1A]/15">
          <div className="mb-10">
            <span className="text-xs uppercase tracking-[0.22em] text-[#6C6C68] font-medium block mb-3">
              Ways to work with Ark
            </span>
            <MaskedLineReveal>
              <h3 className="font-serif text-3xl md:text-4xl text-[#191A1A]">
                Two ways to work with us.
              </h3>
            </MaskedLineReveal>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
            {SERVICES_CONTENT.engagementModels.map((model) => (
              <div
                key={model.number}
                className="p-8 rounded-2xl bg-[#E9E7E1]/50 border border-[#191A1A]/10 flex flex-col justify-between gap-6"
              >
                <div>
                  <span className="text-xs uppercase tracking-[0.18em] text-[#C70B3E] font-medium">
                    {model.number} / {model.title}
                  </span>
                  <h4 className="font-serif text-2xl md:text-3xl text-[#191A1A] mt-2">
                    {model.subtitle}
                  </h4>
                </div>
                <div className="flex flex-wrap gap-2">
                  {model.items.map((item) => (
                    <span
                      key={item}
                      className="px-3.5 py-1.5 rounded-full bg-[#FCFBF8] border border-[#191A1A]/10 text-xs font-medium text-[#191A1A]/80"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
