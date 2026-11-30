import React, { useState, useEffect } from 'react';
import { Menu, X, Phone, MessageCircle, Calendar } from 'lucide-react';
import { STUDIO_CONFIG } from '../data/config';
import { YoungFilmsLogo } from './YoungFilmsLogo';
import { LuxuryButton } from './LuxuryButton';

interface NavbarProps {
  onOpenBooking: (serviceTitle?: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenBooking }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 40) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'About', href: '#about' },
    { name: 'Services', href: '#services' },
    { name: 'Portfolio', href: '#portfolio' },
    { name: 'Films', href: '#films' },
    { name: 'Why Us', href: '#why-us' },
    { name: 'Process', href: '#process' },
    { name: 'Testimonials', href: '#testimonials' },
    { name: 'Contact', href: '#contact' },
  ];

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    const targetElement = document.querySelector(href);
    if (targetElement) {
      targetElement.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const openWhatsApp = () => {
    const message = encodeURIComponent(STUDIO_CONFIG.contact.whatsappDefaultMessage);
    window.open(`https://wa.me/${STUDIO_CONFIG.contact.whatsappNumber}?text=${message}`, '_blank');
  };

  return (
    <>
      <header
        id="main-navbar"
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          isScrolled
            ? 'bg-[#08080a]/92 backdrop-blur-xl border-b border-white/10 py-3 shadow-[0_10px_30px_rgba(0,0,0,0.8)]'
            : 'bg-gradient-to-b from-black/90 via-black/50 to-transparent py-5'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          {/* Official Brand Logo */}
          <a
            href="#home"
            onClick={(e) => handleNavClick(e, '#home')}
            className="group flex items-center focus:outline-none"
            id="nav-logo-link"
            aria-label="Young Films Home"
          >
            <YoungFilmsLogo size="md" />
          </a>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center space-x-1 xl:space-x-2" aria-label="Main Navigation">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={(e) => handleNavClick(e, link.href)}
                className="px-3 py-1.5 text-xs xl:text-sm uppercase tracking-wider font-medium text-zinc-300 hover:text-[#dfb76c] transition-colors duration-200 relative group"
              >
                {link.name}
                <span className="absolute bottom-0 left-3 right-3 h-[2px] bg-gradient-to-r from-[#fdf0cd] to-[#dfb76c] scale-x-0 group-hover:scale-x-100 transition-transform origin-left duration-300" />
              </a>
            ))}
          </nav>

          {/* Right Action CTAs on PC */}
          <div className="hidden sm:flex items-center gap-3">
            <button
              onClick={openWhatsApp}
              type="button"
              className="p-2.5 rounded-full bg-zinc-900/80 hover:bg-[#25D366]/20 border border-zinc-800 hover:border-[#25D366]/60 text-zinc-300 hover:text-[#25D366] transition-all duration-300 shadow-md"
              title="Chat on WhatsApp"
              id="navbar-whatsapp-btn"
            >
              <MessageCircle className="w-4 h-4" />
            </button>

            {/* PC "Book Your Date" Luxury Button */}
            <LuxuryButton
              id="navbar-book-cta"
              onClick={() => onOpenBooking()}
              size="md"
              fullWidthMobile={false}
              showArrow={true}
            >
              Book Your Date
            </LuxuryButton>
          </div>

          {/* Mobile Menu Button */}
          <div className="flex items-center gap-2 lg:hidden">
            <button
              onClick={() => onOpenBooking()}
              type="button"
              className="sm:hidden px-3.5 py-1.5 rounded-full text-[11px] font-bold uppercase tracking-wider text-black bg-gradient-to-r from-[#fdf0cd] via-[#dfb76c] to-[#c59844] shadow-md"
            >
              Book Date
            </button>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              type="button"
              aria-label="Toggle navigation menu"
              className="p-2.5 rounded-xl bg-zinc-900/80 border border-zinc-800 text-zinc-300 hover:text-white"
              id="mobile-menu-toggle"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer / Overlay */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-40 lg:hidden" id="mobile-menu-drawer">
          <div
            className="fixed inset-0 bg-black/85 backdrop-blur-md transition-opacity"
            onClick={() => setMobileMenuOpen(false)}
          />
          <div className="fixed inset-y-0 right-0 max-w-xs w-full bg-[#0d0d12] border-l border-zinc-800 p-6 flex flex-col justify-between shadow-2xl z-50">
            <div>
              <div className="flex items-center justify-between pb-6 border-b border-zinc-800">
                <YoungFilmsLogo size="sm" />
                <button
                  onClick={() => setMobileMenuOpen(false)}
                  className="p-2 text-zinc-400 hover:text-white rounded-lg hover:bg-zinc-900"
                  aria-label="Close menu"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="py-6 flex flex-col space-y-2">
                {navLinks.map((link) => (
                  <a
                    key={link.name}
                    href={link.href}
                    onClick={(e) => handleNavClick(e, link.href)}
                    className="px-3 py-2 text-xs font-semibold uppercase tracking-widest text-zinc-300 hover:text-[#dfb76c] hover:bg-zinc-900/80 rounded-xl transition-colors"
                  >
                    {link.name}
                  </a>
                ))}
              </div>
            </div>

            <div className="space-y-3 pt-6 border-t border-zinc-800">
              <LuxuryButton
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenBooking();
                }}
                size="md"
                fullWidthMobile={true}
              >
                Book Your Date
              </LuxuryButton>

              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  openWhatsApp();
                }}
                className="w-full py-2.5 rounded-full text-xs font-medium tracking-wide text-zinc-200 bg-zinc-900 border border-zinc-700 hover:border-[#25D366] flex items-center justify-center gap-2"
              >
                <MessageCircle className="w-4 h-4 text-[#25D366]" />
                <span>WhatsApp Enquiry</span>
              </button>

              <a
                href={`tel:${STUDIO_CONFIG.contact.phoneRaw}`}
                className="w-full py-2 text-center text-xs text-zinc-400 hover:text-zinc-200 flex items-center justify-center gap-1.5"
              >
                <Phone className="w-3.5 h-3.5 text-[#dfb76c]" />
                <span>{STUDIO_CONFIG.contact.phoneDisplay}</span>
              </a>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
