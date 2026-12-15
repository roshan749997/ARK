import { Reveal } from '../motion/Reveal';
import { MaskedTextReveal, ParallaxFrame } from '../motion/MotionPrimitives';
import { ABOUT_CONTENT } from '../../data/homeContent';

export function AboutArk() {
  return (
    <section id="about" className="py-20 md:py-32">
      <div className="max-w-[1440px] mx-auto px-6 md:px-12 space-y-24">
        {/* Magazine-Style Asymmetric Spread */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          <div className="lg:col-span-6 space-y-8">
            <Reveal>
              <span className="text-xs uppercase tracking-[0.22em] text-[#C70B3E] font-medium block mb-4">
                {ABOUT_CONTENT.eyebrow}
              </span>
            </Reveal>
            <MaskedTextReveal>
              <h2 className="font-serif text-4xl sm:text-5xl md:text-6xl leading-[1.04] text-[#191A1A]">
                {ABOUT_CONTENT.headline}
              </h2>
            </MaskedTextReveal>

            <Reveal delay={0.1}>
              <p className="text-lg md:text-xl text-[#191A1A]/85 leading-relaxed">
                {ABOUT_CONTENT.lead}
              </p>
            </Reveal>

            <Reveal delay={0.15} className="pt-6 border-t border-[#191A1A]/15 space-y-4">
              <p className="text-xs uppercase tracking-[0.2em] text-[#6C6C68] font-medium">
                {ABOUT_CONTENT.perspectiveTitle}
              </p>
              <h3 className="font-serif text-2xl md:text-3xl text-[#191A1A]">
                {ABOUT_CONTENT.perspectiveHeadline}
              </h3>
              <p className="text-base text-[#6C6C68] leading-relaxed">
                {ABOUT_CONTENT.perspectiveBody}
              </p>
            </Reveal>
          </div>

          <div className="lg:col-span-6 space-y-6">
            <ParallaxFrame
              src="/images/about-documentary.jpg"
              alt="Ark strategists reviewing editorial layouts and communication strategy"
              className="aspect-[4/3] rounded-2xl"
            />
            <Reveal delay={0.15} className="pt-6 border-t border-[#191A1A]/15">
              <p className="text-xs uppercase tracking-[0.2em] text-[#C70B3E] font-medium mb-2">
                {ABOUT_CONTENT.ambitionTitle}
              </p>
              <p className="font-serif text-xl md:text-2xl text-[#191A1A]/90 leading-snug">
                {ABOUT_CONTENT.ambitionBody}
              </p>
            </Reveal>
          </div>
        </div>

        {/* Founders — Unboxed Editorial Columns */}
        <div className="pt-16 border-t border-[#191A1A]/15">
          <div className="mb-12">
            <Reveal>
              <span className="text-xs uppercase tracking-[0.22em] text-[#6C6C68] font-medium block mb-3">
                Leadership
              </span>
            </Reveal>
            <MaskedTextReveal>
              <h3 className="font-serif text-3xl md:text-5xl text-[#191A1A]">
                Experience behind the advice.
              </h3>
            </MaskedTextReveal>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-16">
            {ABOUT_CONTENT.founders.map((founder, idx) => (
              <Reveal
                key={founder.name}
                delay={idx * 0.1}
                className="pt-8 border-t border-[#191A1A]/15 space-y-4"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-xs uppercase tracking-[0.2em] text-[#C70B3E] font-medium">
                    {founder.number} · {founder.role}
                  </span>
                  <a
                    href={`mailto:${founder.email}`}
                    className="text-xs text-[#6C6C68] hover:text-[#191A1A] transition-colors underline underline-offset-4 decoration-[#191A1A]/20"
                  >
                    {founder.email}
                  </a>
                </div>
                <h4 className="font-serif text-3xl md:text-4xl text-[#191A1A]">{founder.name}</h4>
                <p className="text-sm font-medium text-[#191A1A]/85">{founder.focus}</p>
                <p className="text-sm md:text-base text-[#6C6C68] leading-relaxed">
                  {founder.summary}
                </p>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
