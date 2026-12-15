import { Reveal } from '../motion/Reveal';
import {
  MaskedTextReveal,
  StaggerGroup,
  StaggerItem,
  HairlineDraw,
} from '../motion/MotionPrimitives';
import { WHY_ARK_CONTENT } from '../../data/homeContent';

export function WhyArk() {
  return (
    <section id="why-ark" className="py-20 md:py-32 bg-[#E9E7E1]/50 border-y border-[#191A1A]/10">
      <div className="max-w-[1440px] mx-auto px-6 md:px-12 space-y-20">
        {/* Principle Banner */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end pb-16 border-b border-[#191A1A]/15">
          <div className="lg:col-span-7">
            <Reveal>
              <span className="text-xs uppercase tracking-[0.22em] text-[#C70B3E] font-medium block mb-4">
                The principle behind our work
              </span>
            </Reveal>
            <MaskedTextReveal>
              <h2 className="font-serif text-4xl sm:text-5xl md:text-6xl leading-[1.04] text-[#191A1A]">
                {WHY_ARK_CONTENT.principle}
              </h2>
            </MaskedTextReveal>
          </div>
          <div className="lg:col-span-5">
            <Reveal delay={0.1}>
              <p className="text-lg md:text-xl text-[#6C6C68] leading-relaxed">
                {WHY_ARK_CONTENT.principleSub}
              </p>
            </Reveal>
          </div>
        </div>

        {/* Approved Source Statistics */}
        <StaggerGroup className="grid grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
          {WHY_ARK_CONTENT.stats.map((stat, idx) => (
            <StaggerItem key={stat.label} className="space-y-3">
              <HairlineDraw delay={idx * 0.05} />
              <p className="font-serif text-5xl md:text-6xl text-[#191A1A] pt-3">
                {stat.value.replace('+', '')}
                {stat.value.includes('+') && <span className="text-[#C70B3E]">+</span>}
              </p>
              <p className="text-xs sm:text-sm text-[#6C6C68] leading-snug">{stat.label}</p>
            </StaggerItem>
          ))}
        </StaggerGroup>

        {/* Differentiators */}
        <div className="space-y-10 pt-8">
          <Reveal>
            <span className="text-xs uppercase tracking-[0.2em] text-[#6C6C68] font-medium block mb-3">
              {WHY_ARK_CONTENT.eyebrow}
            </span>
            <h3 className="font-serif text-3xl md:text-4xl text-[#191A1A]">
              {WHY_ARK_CONTENT.headline}
            </h3>
          </Reveal>

          <StaggerGroup className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-10">
            {WHY_ARK_CONTENT.differentiators.map((diff, idx) => (
              <StaggerItem key={diff.title} className="space-y-3">
                <HairlineDraw delay={idx * 0.05} />
                <div className="pt-5 space-y-3">
                  <span className="text-[#C70B3E] text-lg font-serif block">✳</span>
                  <h4 className="font-serif text-2xl text-[#191A1A]">{diff.title}</h4>
                  <p className="text-sm md:text-base text-[#6C6C68] leading-relaxed">
                    {diff.description}
                  </p>
                </div>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </div>
      </div>
    </section>
  );
}
