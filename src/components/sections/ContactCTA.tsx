import { useEffect, useState, type FormEvent } from 'react';
import { ArrowUpRight, Mail, Phone } from 'lucide-react';
import { MagneticWrap, MaskedLineReveal } from '../motion/MotionPrimitives';
import { MobileSectionReveal } from '../motion/MobileMotion';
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
    <section
      id="contact"
      className="relative z-20 -mt-5 lg:mt-0 rounded-t-[24px] lg:rounded-none shadow-[0_-16px_40px_rgba(25,26,26,0.22)] lg:shadow-none overflow-hidden py-10 md:py-22 bg-gradient-to-br from-[#8F082C] via-[#A30933] to-[#6E0520] text-[#FCFBF8]"
    >
      <div className="relative z-10 max-w-[1440px] mx-auto px-[var(--content-gutter)]">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-start">
          {/* Left Brand Question & Direct Contact */}
          <div className="lg:col-span-6 space-y-5 md:space-y-6">
            <span className="text-xs uppercase tracking-[0.22em] text-[#FCFBF8]/75 font-medium block">
              {CONTACT_CONTENT.eyebrow}
            </span>
            <MaskedLineReveal>
              <h2 className="font-serif text-4xl sm:text-5xl md:text-6xl leading-[1.04] text-[#FCFBF8]">
                {CONTACT_CONTENT.headline}
              </h2>
            </MaskedLineReveal>

            <div className="space-y-4">
              <h3 className="font-serif text-2xl md:text-3xl text-[#FCFBF8]/90">
                {CONTACT_CONTENT.subheadline}
              </h3>
              <p className="text-base md:text-lg text-[#FCFBF8]/75 leading-relaxed max-w-lg">
                {CONTACT_CONTENT.description}
              </p>
            </div>

            <div className="pt-6 border-t border-[#FCFBF8]/20 space-y-4">
              <p className="text-xs uppercase tracking-[0.18em] text-[#FCFBF8]/70 font-medium">
                Reach Us · Ark Operations
              </p>
              <div className="flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-8">
                <a
                  href={`mailto:${CONTACT_CONTENT.email}`}
                  className="inline-flex items-center gap-2.5 text-base font-medium text-[#FCFBF8] hover:text-[#E9E7E1] transition-colors"
                >
                  <Mail className="w-4 h-4 text-[#FCFBF8]/80" />
                  <span>{CONTACT_CONTENT.email}</span>
                </a>
                <a
                  href={`tel:${CONTACT_CONTENT.phone.replace(/\s+/g, '')}`}
                  className="inline-flex items-center gap-2.5 text-base font-medium text-[#FCFBF8] hover:text-[#E9E7E1] transition-colors"
                >
                  <Phone className="w-4 h-4 text-[#FCFBF8]/80" />
                  <span>{CONTACT_CONTENT.phone}</span>
                </a>
              </div>
            </div>
          </div>

          {/* Right Enquiry Form */}
          <MobileSectionReveal className="lg:col-span-6">
            <div className="p-6 sm:p-8 md:p-10 rounded-2xl bg-[#191A1A]/25 border border-[#FCFBF8]/15">
              <p className="text-sm font-medium text-[#FCFBF8] mb-6">
                {CONTACT_CONTENT.foundersNote}
              </p>

              {selectedServiceNames.length > 0 && (
                <div className="mb-6 p-4 rounded-xl bg-[#FCFBF8]/10 border border-[#FCFBF8]/20 space-y-2.5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[11px] uppercase tracking-[0.16em] text-[#FCFBF8] font-medium">
                      Selected scope ({selectedServiceNames.length})
                    </span>
                    {onOpenScope && (
                      <button
                        type="button"
                        onClick={onOpenScope}
                        className="text-xs text-[#FCFBF8]/80 hover:text-[#FCFBF8] underline underline-offset-4"
                      >
                        Edit scope
                      </button>
                    )}
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {selectedServiceNames.map((s) => (
                      <span
                        key={s}
                        className="px-2.5 py-1 rounded-full bg-[#FCFBF8] text-[11px] font-medium text-[#191A1A]"
                      >
                        {s}
                      </span>
                    ))}
                  </div>
                  {scopeContext && (
                    <p className="text-xs text-[#FCFBF8]/80 italic">Context: {scopeContext}</p>
                  )}
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="ark-name"
                      className="block text-xs uppercase tracking-[0.14em] text-[#FCFBF8]/75 mb-2"
                    >
                      Your name *
                    </label>
                    <input
                      id="ark-name"
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="w-full px-4 py-3 rounded-lg bg-[#FCFBF8] border border-transparent text-sm text-[#191A1A] focus:outline-none focus:ring-2 focus:ring-[#FCFBF8]/60"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="ark-org"
                      className="block text-xs uppercase tracking-[0.14em] text-[#FCFBF8]/75 mb-2"
                    >
                      Organisation
                    </label>
                    <input
                      id="ark-org"
                      type="text"
                      value={org}
                      onChange={(e) => setOrg(e.target.value)}
                      className="w-full px-4 py-3 rounded-lg bg-[#FCFBF8] border border-transparent text-sm text-[#191A1A] focus:outline-none focus:ring-2 focus:ring-[#FCFBF8]/60"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="ark-email"
                    className="block text-xs uppercase tracking-[0.14em] text-[#FCFBF8]/75 mb-2"
                  >
                    Work email *
                  </label>
                  <input
                    id="ark-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full px-4 py-3 rounded-lg bg-[#FCFBF8] border border-transparent text-sm text-[#191A1A] focus:outline-none focus:ring-2 focus:ring-[#FCFBF8]/60"
                  />
                </div>

                <div>
                  <label
                    htmlFor="ark-message"
                    className="block text-xs uppercase tracking-[0.14em] text-[#FCFBF8]/75 mb-2"
                  >
                    What would you like to discuss? *
                  </label>
                  <textarea
                    id="ark-message"
                    rows={4}
                    required
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    className="w-full px-4 py-3 rounded-lg bg-[#FCFBF8] border border-transparent text-sm text-[#191A1A] focus:outline-none focus:ring-2 focus:ring-[#FCFBF8]/60 resize-y"
                  />
                </div>

                <MagneticWrap>
                  <button
                    type="submit"
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-[#FCFBF8] text-[#191A1A] text-sm font-medium hover:bg-[#191A1A] hover:text-[#FCFBF8] transition-colors duration-300 group"
                  >
                    <span>Prepare an email to Ark</span>
                    <ArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </button>
                </MagneticWrap>

                <p className="text-xs text-[#FCFBF8]/70 leading-relaxed">
                  {CONTACT_CONTENT.prototypeNote}
                </p>
              </form>
            </div>
          </MobileSectionReveal>
        </div>
      </div>
    </section>
  );
}
