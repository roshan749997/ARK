import { ArrowUpRight } from 'lucide-react';
import { FOOTER_CONTENT, NAV_LINKS, SERVICES_CONTENT, CONTACT_CONTENT } from '../../data/homeContent';

export function Footer() {
  return (
    <footer className="bg-[#191A1A] text-[#FCFBF8] pt-20 pb-12 border-t border-[#FCFBF8]/10">
      <div className="max-w-[1440px] mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 pb-16 border-b border-[#FCFBF8]/15">
          {/* Brand & Statement */}
          <div className="md:col-span-5 space-y-6">
            <div className="inline-block bg-[#FCFBF8] px-3.5 py-2 rounded-lg">
              <img
                src="/images/ref_asset_0.webp"
                alt="Ark, The Communication Company"
                className="h-8 w-auto object-contain"
              />
            </div>
            <p className="font-serif text-2xl md:text-3xl leading-snug text-[#FCFBF8]/90 max-w-md">
              {FOOTER_CONTENT.statement}
            </p>
            <p className="text-sm text-[#FCFBF8]/60">{FOOTER_CONTENT.location}</p>
          </div>

          {/* Explore */}
          <div className="md:col-span-2 space-y-4">
            <p className="text-xs uppercase tracking-[0.18em] text-[#FCFBF8]/50 font-medium">Explore</p>
            <ul className="space-y-3">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-sm text-[#FCFBF8]/80 hover:text-[#FCFBF8] transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div className="md:col-span-3 space-y-4">
            <p className="text-xs uppercase tracking-[0.18em] text-[#FCFBF8]/50 font-medium">Services</p>
            <ul className="space-y-3">
              {SERVICES_CONTENT.services.map((s) => (
                <li key={s.number}>
                  <a
                    href="#services"
                    className="text-sm text-[#FCFBF8]/80 hover:text-[#FCFBF8] transition-colors"
                  >
                    {s.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Connect */}
          <div className="md:col-span-2 space-y-4">
            <p className="text-xs uppercase tracking-[0.18em] text-[#FCFBF8]/50 font-medium">Connect</p>
            <div className="space-y-3 text-sm text-[#FCFBF8]/80">
              <a
                href={`mailto:${CONTACT_CONTENT.email}`}
                className="block hover:text-[#FCFBF8] transition-colors break-all"
              >
                {CONTACT_CONTENT.email}
              </a>
              <a
                href={`tel:${CONTACT_CONTENT.phone.replace(/\s+/g, '')}`}
                className="block hover:text-[#FCFBF8] transition-colors"
              >
                {CONTACT_CONTENT.phone}
              </a>
              <a
                href="#contact"
                className="inline-flex items-center gap-1.5 text-[#FCFBF8] font-medium pt-2 hover:text-[#C70B3E] transition-colors"
              >
                <span>Start a conversation</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#FCFBF8]/50">
          <p>{FOOTER_CONTENT.copyright}</p>
          <p>Founders: Meenal Lall &amp; Shubham Shantanu</p>
        </div>

        {/* Monumental Dalgona-inspired Editorial Wordmark */}
        <div className="pt-10 md:pt-14 overflow-hidden select-none pointer-events-none">
          <p className="font-serif text-[26vw] sm:text-[22vw] leading-[0.78] tracking-[-0.04em] text-[#FCFBF8]/[0.06] text-center">
            ark.
          </p>
        </div>
      </div>
    </footer>
  );
}
