import { useEffect, useState, type FormEvent } from 'react';
import { ArrowUpRight, Mail, Phone } from 'lucide-react';
import { Reveal } from '../motion/Reveal';
import { MaskedTextReveal, MagneticWrap } from '../motion/MotionPrimitives';
import { CONTACT_CONTENT } from '../../data/homeContent';

interface ContactCTAProps {
  selectedServiceNames?: string[];
  scopeContext?: string;
  caseBriefTopic?: string;
  onOpenScope?: () => void;
}

export function ContactCTA({
  selectedServiceNames = [],
  scopeContext = '',
  caseBriefTopic = '',
  onOpenScope,
}: ContactCTAProps) {
  const [name, setName] = useState('');
  const [org, setOrg] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');

  useEffect(() => {
    if (caseBriefTopic) {
      setMessage((prev) =>
        prev.includes(caseBriefTopic)
          ? prev
          : `Interested in discussing a brief similar to ${caseBriefTopic}.${prev ? `\n\n${prev}` : ''}`
      );
    }
  }, [caseBriefTopic]);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const subject = encodeURIComponent(
      `Ark Enquiry${org ? ` — ${org}` : ''}${name ? ` (${name})` : ''}`
    );
    const scopeBlock =
      selectedServiceNames.length > 0
        ? `\nSelected Scope:\n- ${selectedServiceNames.join('\n- ')}${
            scopeContext ? `\n\nScope Context:\n${scopeContext}` : ''
          }\n`
        : '';
    const body = encodeURIComponent(
      `Name: ${name}\nOrganisation: ${org || 'N/A'}\nWork email: ${email}${scopeBlock}\n\nWhat we would like to discuss:\n${message}`
    );
    window.location.href = `mailto:${CONTACT_CONTENT.email}?subject=${subject}&body=${body}`;
  };

  return (
    <section id="contact" className="py-24 md:py-36">
      <div className="max-w-[1440px] mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Brand Question & Direct Contact */}
          <div className="lg:col-span-6 space-y-8">
            <Reveal>
              <span className="text-xs uppercase tracking-[0.22em] text-[#C70B3E] font-medium block mb-4">
                {CONTACT_CONTENT.eyebrow}
              </span>
            </Reveal>
            <MaskedTextReveal>
              <h2 className="font-serif text-4xl sm:text-5xl md:text-6xl leading-[1.04] text-[#191A1A]">
                {CONTACT_CONTENT.headline}
              </h2>
            </MaskedTextReveal>

            <Reveal delay={0.1} className="space-y-4">
              <h3 className="font-serif text-2xl md:text-3xl text-[#191A1A]/90">
                {CONTACT_CONTENT.subheadline}
              </h3>
              <p className="text-base md:text-lg text-[#6C6C68] leading-relaxed max-w-lg">
                {CONTACT_CONTENT.description}
              </p>
            </Reveal>

            <Reveal delay={0.15} className="pt-6 border-t border-[#191A1A]/15 space-y-4">
              <p className="text-xs uppercase tracking-[0.18em] text-[#6C6C68] font-medium">
                Reach Us · Ark Operations
              </p>
              <div className="flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-8">
                <a
                  href={`mailto:${CONTACT_CONTENT.email}`}
                  className="inline-flex items-center gap-2.5 text-base font-medium text-[#191A1A] hover:text-[#C70B3E] transition-colors"
                >
                  <Mail className="w-4 h-4 text-[#C70B3E]" />
                  <span>{CONTACT_CONTENT.email}</span>
                </a>
                <a
                  href={`tel:${CONTACT_CONTENT.phone.replace(/\s+/g, '')}`}
                  className="inline-flex items-center gap-2.5 text-base font-medium text-[#191A1A] hover:text-[#C70B3E] transition-colors"
                >
                  <Phone className="w-4 h-4 text-[#C70B3E]" />
                  <span>{CONTACT_CONTENT.phone}</span>
                </a>
              </div>
            </Reveal>
          </div>

          {/* Right Enquiry Form (mailto-backed, honest) */}
          <div className="lg:col-span-6">
            <Reveal
              delay={0.12}
              className="p-8 md:p-10 rounded-2xl bg-[#E9E7E1]/50 border border-[#191A1A]/10"
            >
              <p className="text-sm font-medium text-[#191A1A] mb-6">
                {CONTACT_CONTENT.foundersNote}
              </p>

              {selectedServiceNames.length > 0 && (
                <div className="mb-6 p-4 rounded-xl bg-[#FCFBF8] border border-[#191A1A]/15 space-y-2.5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[11px] uppercase tracking-[0.16em] text-[#C70B3E] font-medium">
                      Selected scope ({selectedServiceNames.length})
                    </span>
                    {onOpenScope && (
                      <button
                        type="button"
                        onClick={onOpenScope}
                        className="text-xs text-[#6C6C68] hover:text-[#191A1A] underline underline-offset-4"
                      >
                        Edit scope
                      </button>
                    )}
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {selectedServiceNames.map((s) => (
                      <span
                        key={s}
                        className="px-2.5 py-1 rounded-full bg-[#E9E7E1]/70 text-[11px] font-medium text-[#191A1A]"
                      >
                        {s}
                      </span>
                    ))}
                  </div>
                  {scopeContext && (
                    <p className="text-xs text-[#6C6C68] italic">Context: {scopeContext}</p>
                  )}
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label htmlFor="ark-name" className="block text-xs uppercase tracking-[0.14em] text-[#6C6C68] mb-2">
                      Your name *
                    </label>
                    <input
                      id="ark-name"
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="w-full px-4 py-3 rounded-lg bg-[#FCFBF8] border border-[#191A1A]/15 text-sm text-[#191A1A] focus:outline-none focus:border-[#C70B3E]"
                    />
                  </div>
                  <div>
                    <label htmlFor="ark-org" className="block text-xs uppercase tracking-[0.14em] text-[#6C6C68] mb-2">
                      Organisation
                    </label>
                    <input
                      id="ark-org"
                      type="text"
                      value={org}
                      onChange={(e) => setOrg(e.target.value)}
                      className="w-full px-4 py-3 rounded-lg bg-[#FCFBF8] border border-[#191A1A]/15 text-sm text-[#191A1A] focus:outline-none focus:border-[#C70B3E]"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="ark-email" className="block text-xs uppercase tracking-[0.14em] text-[#6C6C68] mb-2">
                    Work email *
                  </label>
                  <input
                    id="ark-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full px-4 py-3 rounded-lg bg-[#FCFBF8] border border-[#191A1A]/15 text-sm text-[#191A1A] focus:outline-none focus:border-[#C70B3E]"
                  />
                </div>

                <div>
                  <label htmlFor="ark-message" className="block text-xs uppercase tracking-[0.14em] text-[#6C6C68] mb-2">
                    What would you like to discuss? *
                  </label>
                  <textarea
                    id="ark-message"
                    rows={4}
                    required
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    className="w-full px-4 py-3 rounded-lg bg-[#FCFBF8] border border-[#191A1A]/15 text-sm text-[#191A1A] focus:outline-none focus:border-[#C70B3E] resize-y"
                  />
                </div>

                <MagneticWrap>
                  <button
                    type="submit"
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-[#191A1A] text-[#FCFBF8] text-sm font-medium hover:bg-[#C70B3E] transition-colors duration-300 group"
                  >
                    <span>Prepare an email to Ark</span>
                    <ArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </button>
                </MagneticWrap>

                <p className="text-xs text-[#6C6C68] leading-relaxed">
                  {CONTACT_CONTENT.prototypeNote}
                </p>
              </form>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
