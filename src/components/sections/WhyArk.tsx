import { AnimatedCounter, HairlineDraw, MaskedLineReveal } from '../motion/MotionPrimitives';
import { MobileSectionReveal } from '../motion/MobileMotion';
import { WHY_ARK_CONTENT } from '../../data/homeContent';

export function WhyArk() {
  return (
    <section id="why-ark" className="py-12 md:py-22 bg-[#E9E7E1]/50 border-y border-[#191A1A]/10">
      <div className="max-w-[1440px] mx-auto px-[var(--content-gutter)] space-y-10 md:space-y-14">
        {/* Principle Banner */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 md:gap-8 items-end pb-8 md:pb-12 border-b border-[#191A1A]/15">
          <div className="lg:col-span-7">
            <span className="text-xs uppercase tracking-[0.22em] text-[#C70B3E] font-medium block mb-3">
              The principle behind our work
            </span>
            <MaskedLineReveal>
              <h2 className="font-serif text-4xl sm:text-5xl md:text-6xl leading-[1.04] text-[#191A1A]">
                {WHY_ARK_CONTENT.principle}
              </h2>
            </MaskedLineReveal>
          </div>
          <div className="lg:col-span-5">
            <p className="text-base sm:text-lg md:text-xl text-[#6C6C68] leading-relaxed">
              {WHY_ARK_CONTENT.principleSub}
            </p>
          </div>
        </div>

        {/* Approved Source Statistics — High-Contrast Editorial Strip */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-px bg-[#191A1A]/15 rounded-2xl overflow-hidden border border-[#191A1A]/15">
          {WHY_ARK_CONTENT.stats.map((stat, idx) => {
            const isDark = idx > 0;
            return (
              <MobileSectionReveal
                key={stat.label}
                delay={idx * 0.06}
                className={`p-5 sm:p-7 space-y-2 ${
                  isDark ? 'bg-[#191A1A] text-[#FCFBF8]' : 'bg-[#FCFBF8] text-[#191A1A]'
                }`}
              >
                <p className="font-serif text-4xl sm:text-5xl md:text-6xl">
                  <AnimatedCounter value={stat.value} />
                </p>
                <p
                  className={`text-xs sm:text-sm leading-snug ${
                    isDark ? 'text-[#FCFBF8]/70' : 'text-[#6C6C68]'
                  }`}
                >
                  {stat.label}
                </p>
              </MobileSectionReveal>
            );
          })}
        </div>

        {/* Differentiators */}
        <div className="space-y-8 md:space-y-10 pt-4">
          <div>
            <span className="text-xs uppercase tracking-[0.2em] text-[#6C6C68] font-medium block mb-2">
              {WHY_ARK_CONTENT.eyebrow}
            </span>
            <MaskedLineReveal>
              <h3 className="font-serif text-3xl md:text-4xl text-[#191A1A]">
                {WHY_ARK_CONTENT.headline}
              </h3>
            </MaskedLineReveal>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-7">
            {WHY_ARK_CONTENT.differentiators.map((diff, idx) => (
              <div key={diff.title} className="space-y-4">
                <HairlineDraw delay={idx * 0.05} />
                <div className="pt-4 space-y-2">
                  <h4 className="font-serif text-2xl text-[#191A1A]">{diff.title}</h4>
                  <p className="text-sm md:text-base text-[#6C6C68] leading-relaxed">
                    {diff.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
