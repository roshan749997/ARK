import { useState } from 'react';
import { motion, AnimatePresence, LayoutGroup } from 'framer-motion';
import { ArrowUpRight, ChevronDown } from 'lucide-react';
import { Reveal } from '../motion/Reveal';
import { MaskedTextReveal, EASE_EDITORIAL } from '../motion/MotionPrimitives';
import { SERVICES_CONTENT } from '../../data/homeContent';

export function Services({
  onOpenScope,
  selectedCount = 0,
}: {
  onOpenScope?: () => void;
  selectedCount?: number;
}) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [mobileOpenIndex, setMobileOpenIndex] = useState<number | null>(0);
  const activeService = SERVICES_CONTENT.services[activeIndex];

  return (
    <section id="services" className="py-20 md:py-32">
      <div className="max-w-[1440px] mx-auto px-6 md:px-12 space-y-20">
        {/* Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
          <div className="lg:col-span-7">
            <Reveal>
              <span className="text-xs uppercase tracking-[0.22em] text-[#C70B3E] font-medium block mb-4">
                {SERVICES_CONTENT.eyebrow}
              </span>
            </Reveal>
            <MaskedTextReveal>
              <h2 className="font-serif text-4xl sm:text-5xl md:text-6xl leading-[1.04] text-[#191A1A]">
                {SERVICES_CONTENT.headline}
              </h2>
            </MaskedTextReveal>
          </div>
          <div className="lg:col-span-5">
            <Reveal delay={0.1}>
              <p className="text-base md:text-lg text-[#6C6C68] leading-relaxed">
                {SERVICES_CONTENT.description}
              </p>
            </Reveal>
          </div>
        </div>

        {/* Desktop Interactive Service Explorer with Shared Layout Indicator */}
        <div className="hidden lg:grid grid-cols-12 gap-12 items-start">
          <LayoutGroup id="services-explorer">
            <div className="col-span-6 divide-y divide-[#191A1A]/15 border-y border-[#191A1A]/15">
              {SERVICES_CONTENT.services.map((service, idx) => {
                const isActive = idx === activeIndex;
                return (
                  <motion.button
                    key={service.number}
                    type="button"
                    onClick={() => setActiveIndex(idx)}
                    onMouseEnter={() => setActiveIndex(idx)}
                    whileHover={{ x: 6 }}
                    transition={{ type: 'spring', stiffness: 320, damping: 26 }}
                    className="relative w-full text-left py-6 px-5 transition-colors duration-300 flex items-center justify-between gap-4 group"
                  >
                    {isActive && (
                      <motion.div
                        layoutId="service-active-bg"
                        transition={{ type: 'spring', stiffness: 320, damping: 32 }}
                        className="absolute inset-0 bg-[#E9E7E1]/75 -z-10"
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
                  </motion.button>
                );
              })}
            </div>
          </LayoutGroup>

          {/* Right Dynamic Preview Panel */}
          <div className="col-span-6 sticky top-28">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeService.number}
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -14 }}
                transition={{ duration: 0.35, ease: EASE_EDITORIAL }}
                className="rounded-2xl overflow-hidden bg-[#E9E7E1]/45 border border-[#191A1A]/10"
              >
                <div className="aspect-[16/10] overflow-hidden bg-[#E9E7E1]">
                  <motion.img
                    initial={{ scale: 1.04 }}
                    animate={{ scale: 1 }}
                    transition={{ duration: 0.6, ease: EASE_EDITORIAL }}
                    src={activeService.image}
                    alt={activeService.title}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-8 space-y-4">
                  <span className="text-xs uppercase tracking-[0.2em] text-[#C70B3E] font-medium">
                    {activeService.number} · Service capability
                  </span>
                  <h3 className="font-serif text-3xl text-[#191A1A]">{activeService.title}</h3>
                  <p className="text-base text-[#6C6C68] leading-relaxed">{activeService.details}</p>
                  <div className="pt-2 flex flex-wrap items-center gap-4">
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
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        {/* Mobile & Tablet Accessible Accordion */}
        <div className="lg:hidden divide-y divide-[#191A1A]/15 border-y border-[#191A1A]/15">
          {SERVICES_CONTENT.services.map((service, idx) => {
            const isOpen = mobileOpenIndex === idx;
            return (
              <div key={service.number} className="py-5">
                <button
                  type="button"
                  onClick={() => setMobileOpenIndex(isOpen ? null : idx)}
                  aria-expanded={isOpen}
                  className="w-full text-left flex items-center justify-between gap-4 py-2"
                >
                  <div className="flex items-baseline gap-4">
                    <span className="font-serif text-xl text-[#C70B3E]">{service.number}</span>
                    <h3 className="font-serif text-2xl text-[#191A1A]">{service.title}</h3>
                  </div>
                  <ChevronDown
                    className={`w-5 h-5 shrink-0 text-[#6C6C68] transition-transform duration-300 ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                <AnimatePresence>
                  {isOpen && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.3, ease: EASE_EDITORIAL }}
                      className="overflow-hidden"
                    >
                      <div className="pt-4 pb-2 space-y-4">
                        <div className="aspect-[16/10] rounded-xl overflow-hidden bg-[#E9E7E1]">
                          <img
                            src={service.image}
                            alt={service.title}
                            className="w-full h-full object-cover"
                          />
                        </div>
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

        {/* Two Engagement Models */}
        <div className="pt-12 border-t border-[#191A1A]/15">
          <div className="mb-10">
            <Reveal>
              <span className="text-xs uppercase tracking-[0.22em] text-[#6C6C68] font-medium block mb-3">
                Ways to work with Ark
              </span>
            </Reveal>
            <MaskedTextReveal>
              <h3 className="font-serif text-3xl md:text-4xl text-[#191A1A]">
                Two ways to work with us.
              </h3>
            </MaskedTextReveal>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
            {SERVICES_CONTENT.engagementModels.map((model, idx) => (
              <Reveal
                key={model.number}
                delay={idx * 0.1}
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
                  {model.items.map((item, i) => (
                    <motion.span
                      key={item}
                      initial={{ opacity: 0, scale: 0.85, y: 8 }}
                      whileInView={{ opacity: 1, scale: 1, y: 0 }}
                      viewport={{ once: false, amount: 0.2 }}
                      transition={{ type: 'spring', stiffness: 220, damping: 18, delay: i * 0.05 }}
                      whileHover={{ y: -2 }}
                      className="px-3.5 py-1.5 rounded-full bg-[#FCFBF8] border border-[#191A1A]/10 text-xs font-medium text-[#191A1A]/80"
                    >
                      {item}
                    </motion.span>
                  ))}
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
