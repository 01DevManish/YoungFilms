import React, { useState, useEffect } from 'react';
import { Menu, X, Phone, MessageCircle, Calendar } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { STUDIO_CONFIG } from '../data/config';
import { YoungFilmsLogo } from './YoungFilmsLogo';
import { LuxuryButton } from './LuxuryButton';
import { scrollToElement } from './motion/smoothScroll';

interface NavbarProps {
  onOpenBooking: (serviceTitle?: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenBooking }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    if (!mobileMenuOpen) return;
    const prev = document.documentElement.style.overflow;
    document.documentElement.style.overflow = 'hidden';
    return () => { document.documentElement.style.overflow = prev; };
  }, [mobileMenuOpen]);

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
    scrollToElement(href);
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

      {/* Fullscreen Menu Overlay (mobile / tablet) */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            id="mobile-menu-drawer"
            className="fixed inset-0 z-40 lg:hidden bg-[#08080a] flex flex-col justify-between pt-24 pb-8 px-6 overflow-y-auto"
            initial={{ clipPath: 'circle(0% at calc(100% - 40px) 40px)' }}
            animate={{ clipPath: 'circle(150% at calc(100% - 40px) 40px)' }}
            exit={{ clipPath: 'circle(0% at calc(100% - 40px) 40px)' }}
            transition={{ duration: 0.7, ease: [0.76, 0, 0.24, 1] }}
          >
            <nav className="flex flex-col" aria-label="Mobile Navigation">
              {navLinks.map((link, i) => (
                <div key={link.name} className="overflow-hidden border-b border-zinc-900">
                  <motion.a
                    href={link.href}
                    onClick={(e) => handleNavClick(e, link.href)}
                    initial={{ y: '110%' }}
                    animate={{ y: 0, transition: { delay: 0.3 + i * 0.05, duration: 0.7, ease: [0.22, 1, 0.36, 1] } }}
                    exit={{ y: '110%', transition: { duration: 0.2 } }}
                    className="flex items-baseline gap-4 py-3 font-cormorant text-5xl sm:text-6xl font-semibold text-white hover:text-[#dfb76c] transition-colors"
                  >
                    <span className="font-mono text-xs text-[#dfb76c]">{`0${i + 1}`}</span>
                    {link.name}
                  </motion.a>
                </div>
              ))}
            </nav>

            <motion.div
              className="space-y-3 pt-8"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0, transition: { delay: 0.8 } }}
              exit={{ opacity: 0 }}
            >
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
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
