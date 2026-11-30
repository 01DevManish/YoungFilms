import React from 'react';
import { Instagram, Youtube, MessageCircle, Mail, Phone, MapPin, ArrowUp, Heart, ArrowUpRight } from 'lucide-react';
import { Reveal } from './motion/Reveal';
import { STUDIO_CONFIG, SERVICES_DATA } from '../data/config';
import { YoungFilmsLogo } from './YoungFilmsLogo';
import { Marquee } from './motion/Marquee';
import { scrollToElement, scrollToTop as lenisScrollTop } from './motion/smoothScroll';

export const Footer: React.FC = () => {
  const scrollToTop = () => {
    lenisScrollTop();
  };

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    scrollToElement(href);
  };

  return (
    <footer className="bg-[#050507] text-zinc-400 border-t border-zinc-900 pt-20 pb-12 relative overflow-hidden">
      {/* Background ambient gold aura */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-full max-w-4xl h-40 bg-[#dfb76c]/5 blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Giant "Let's Talk" CTA */}
        <Reveal className="pb-16 mb-16 border-b border-zinc-900">
          <p className="text-xs uppercase tracking-[0.3em] text-[#dfb76c] mb-4">Have a date in mind?</p>
          <a
            href="#contact"
            onClick={(e) => handleNavClick(e, '#contact')}
            data-cursor
            className="group inline-flex items-center gap-4 sm:gap-8 font-cormorant font-semibold text-white hover:text-[#dfb76c] transition-colors duration-500 text-[17vw] sm:text-[12vw] lg:text-[10rem] leading-[0.9]"
          >
            <span>Let&rsquo;s Talk</span>
            <span className="shrink-0 w-[0.5em] h-[0.5em] rounded-full border-2 border-current flex items-center justify-center group-hover:bg-[#dfb76c] group-hover:text-black group-hover:rotate-45 transition-all duration-500">
              <ArrowUpRight className="w-[0.25em] h-[0.25em]" />
            </span>
          </a>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 pb-16 border-b border-zinc-900">
          
          {/* Brand Info & Vision */}
          <div className="lg:col-span-4 space-y-6">
            <div className="group cursor-pointer">
              <YoungFilmsLogo size="lg" />
            </div>

            <p className="text-xs sm:text-sm text-zinc-400 font-light leading-relaxed">
              "{STUDIO_CONFIG.tagline}" — Luxury Indian wedding photography and cinematic filmmaking studio capturing unscripted emotions and timeless traditions.
            </p>

            <div className="flex items-center gap-3">
              <a
                href={STUDIO_CONFIG.social.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="w-9 h-9 rounded-full bg-zinc-900 border border-zinc-800 flex items-center justify-center text-zinc-400 hover:text-[#dfb76c] hover:border-[#dfb76c] transition-all"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <a
                href={STUDIO_CONFIG.social.youtubeUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="YouTube"
                className="w-9 h-9 rounded-full bg-zinc-900 border border-zinc-800 flex items-center justify-center text-zinc-400 hover:text-[#dfb76c] hover:border-[#dfb76c] transition-all"
              >
                <Youtube className="w-4 h-4" />
              </a>
              <a
                href={`https://wa.me/${STUDIO_CONFIG.contact.whatsappNumber}`}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp"
                className="w-9 h-9 rounded-full bg-zinc-900 border border-zinc-800 flex items-center justify-center text-zinc-400 hover:text-[#25D366] hover:border-[#25D366] transition-all"
              >
                <MessageCircle className="w-4 h-4" />
              </a>
              <a
                href={`mailto:${STUDIO_CONFIG.contact.email}`}
                aria-label="Email"
                className="w-9 h-9 rounded-full bg-zinc-900 border border-zinc-800 flex items-center justify-center text-zinc-400 hover:text-white hover:border-zinc-600 transition-all"
              >
                <Mail className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-2 space-y-4">
            <h4 className="font-cinzel text-xs font-bold uppercase tracking-widest text-white">
              Navigation
            </h4>
            <ul className="space-y-2 text-xs">
              {['Home', 'About', 'Services', 'Portfolio', 'Films', 'Why Us', 'Process', 'Testimonials', 'Contact'].map((item) => (
                <li key={item}>
                  <a
                    href={`#${item.toLowerCase().replace(' ', '-')}`}
                    onClick={(e) => handleNavClick(e, `#${item.toLowerCase().replace(' ', '-')}`)}
                    className="hover:text-[#dfb76c] transition-colors"
                  >
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services Portfolio */}
          <div className="lg:col-span-3 space-y-4">
            <h4 className="font-cinzel text-xs font-bold uppercase tracking-widest text-white">
              Services
            </h4>
            <ul className="space-y-2 text-xs">
              {SERVICES_DATA.slice(0, 6).map((service) => (
                <li key={service.id}>
                  <a
                    href="#services"
                    onClick={(e) => handleNavClick(e, '#services')}
                    className="hover:text-[#dfb76c] transition-colors"
                  >
                    {service.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Summary */}
          <div className="lg:col-span-3 space-y-4">
            <h4 className="font-cinzel text-xs font-bold uppercase tracking-widest text-white">
              Direct Contact
            </h4>
            <div className="space-y-3 text-xs">
              <p className="flex items-center gap-2">
                <Phone className="w-3.5 h-3.5 text-[#dfb76c] shrink-0" />
                <a href={`tel:${STUDIO_CONFIG.contact.phoneRaw}`} className="hover:text-white">
                  {STUDIO_CONFIG.contact.phoneDisplay}
                </a>
              </p>
              <p className="flex items-center gap-2">
                <MessageCircle className="w-3.5 h-3.5 text-[#25D366] shrink-0" />
                <a
                  href={`https://wa.me/${STUDIO_CONFIG.contact.whatsappNumber}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white"
                >
                  WhatsApp Support
                </a>
              </p>
              <p className="flex items-center gap-2">
                <Mail className="w-3.5 h-3.5 text-blue-400 shrink-0" />
                <a href={`mailto:${STUDIO_CONFIG.contact.email}`} className="hover:text-white">
                  {STUDIO_CONFIG.contact.email}
                </a>
              </p>
              <p className="flex items-start gap-2 text-zinc-500">
                <MapPin className="w-3.5 h-3.5 text-amber-500 shrink-0 mt-0.5" />
                <span>{STUDIO_CONFIG.contact.studioAddress}, {STUDIO_CONFIG.contact.cityState}</span>
              </p>
            </div>
          </div>

        </div>

        {/* Bottom Copyright & Back to Top */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-zinc-500">
          <p>© 2026 Youngs Films. All Rights Reserved.</p>
          <div className="flex items-center gap-6">
            <span>Designed for Timeless Memories</span>
            <button
              onClick={scrollToTop}
              className="p-2.5 rounded-full bg-zinc-900 hover:bg-zinc-800 text-zinc-400 hover:text-white border border-zinc-800 transition-colors flex items-center gap-1.5"
              aria-label="Back to top"
            >
              <span className="text-[10px] uppercase font-mono tracking-wider">Top</span>
              <ArrowUp className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

      </div>

      {/* Giant outlined ticker */}
      <div className="mt-14 pt-6 border-t border-zinc-900">
        <Marquee
          className="font-cormorant text-[18vw] sm:text-[12vw] font-semibold uppercase leading-none text-outline"
          items={['Youngs Films', 'Fueled by Creativity', 'Timeless Stories']}
          speed={60}
        />
      </div>
    </footer>
  );
};
