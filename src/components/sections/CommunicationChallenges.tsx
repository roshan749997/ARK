import { Reveal } from '../motion/Reveal';
import {
  MaskedTextReveal,
  StaggerGroup,
  StaggerItem,
  HairlineDraw,
} from '../motion/MotionPrimitives';
import { CHALLENGES_CONTENT } from '../../data/homeContent';

export function CommunicationChallenges() {
  return (
    <section id="challenges" className="py-20 md:py-28 bg-[#E9E7E1]/55 border-y border-[#191A1A]/10">
      <div className="max-w-[1440px] mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Sticky Editorial Header */}
          <div className="lg:col-span-5 lg:sticky lg:top-28 space-y-6">
            <Reveal>
              <span className="text-xs uppercase tracking-[0.22em] text-[#C70B3E] font-medium block mb-4">
                {CHALLENGES_CONTENT.eyebrow}
              </span>
            </Reveal>
            <MaskedTextReveal>
              <h2 className="font-serif text-4xl sm:text-5xl md:text-6xl leading-[1.04] text-[#191A1A]">
                {CHALLENGES_CONTENT.headline}
              </h2>
            </MaskedTextReveal>
            <Reveal delay={0.12}>
              <p className="text-lg text-[#6C6C68] leading-relaxed max-w-md">
                {CHALLENGES_CONTENT.subheadline}
              </p>
            </Reveal>
          </div>

          {/* Right Staggered Editorial Sequence */}
          <div className="lg:col-span-7">
            <HairlineDraw />
            <StaggerGroup>
              {CHALLENGES_CONTENT.items.map((item) => (
                <StaggerItem key={item.number} className="py-10 md:py-12 group">
                  <div className="grid grid-cols-1 sm:grid-cols-12 gap-4 sm:gap-8 items-start pb-10">
                    <div className="sm:col-span-4 flex items-center gap-3">
                      <span className="font-serif text-3xl text-[#C70B3E] transition-transform duration-300 group-hover:translate-x-1">
                        {item.number}
                      </span>
                      <span className="text-xs uppercase tracking-[0.2em] text-[#6C6C68] font-medium">
                        / {item.tag}
                      </span>
                    </div>
                    <div className="sm:col-span-8 space-y-3">
                      <h3 className="font-serif text-2xl md:text-3xl text-[#191A1A] leading-snug">
                        {item.title}
                      </h3>
                      <p className="text-base text-[#6C6C68] leading-relaxed">{item.description}</p>
                    </div>
                  </div>
                  <HairlineDraw />
                </StaggerItem>
              ))}
            </StaggerGroup>
          </div>
        </div>
      </div>
    </section>
  );
}
