import React from 'react';
import { MessageCircle, Sparkles } from 'lucide-react';
import { STUDIO_CONFIG } from '../data/config';
import { LuxuryButton } from '../components/LuxuryButton';
import { YoungFilmsLogo } from '../components/YoungFilmsLogo';

interface CTAProps {
  onOpenBooking: () => void;
}

export const CTA: React.FC<CTAProps> = ({ onOpenBooking }) => {
  const openWhatsApp = () => {
    const text = encodeURIComponent(
      'Hi Youngs Films! We are planning our wedding/event and would love to check your availability and discuss our story.'
    );
    window.open(`https://wa.me/${STUDIO_CONFIG.contact.whatsappNumber}?text=${text}`, '_blank');
  };

  return (
    <section className="py-16 sm:py-24 lg:py-32 relative overflow-hidden bg-gradient-to-b from-[#08080a] via-[#121218] to-[#08080a] border-y border-zinc-900">
      {/* Background Cinematic Visual with Deep Gradient Overlays */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&w=2000&q=85"
          alt="Youngs Films Timeless Story"
          className="w-full h-full object-cover opacity-20"
          loading="lazy"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#08080a] via-black/80 to-[#08080a]" />
        {/* Warm Golden Glow Center */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] bg-[#dfb76c]/15 blur-[140px] rounded-full pointer-events-none" />
      </div>

      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center flex flex-col items-center">
        
        {/* Center Logo Icon */}
        <div className="mb-6">
          <YoungFilmsLogo variant="icon-only" size="md" />
        </div>

        {/* Tag Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-black/60 border border-[#dfb76c]/30 backdrop-blur-md mb-8">
          <Sparkles className="w-3.5 h-3.5 text-[#dfb76c]" />
          <span className="text-xs uppercase tracking-[0.25em] text-[#fce9b8] font-medium">
            Limited Annual Commissions
          </span>
        </div>

        {/* Heading */}
        <h2 className="font-cormorant text-4xl sm:text-6xl md:text-7xl font-semibold text-white tracking-tight leading-[1.05] mb-6">
          Your Story Deserves{' '}
          <span className="italic gold-gradient-text block sm:inline">
            To Be Remembered.
          </span>
        </h2>

        {/* Subtext */}
        <p className="text-base sm:text-xl text-zinc-300 font-light max-w-2xl mx-auto mb-10">
          Let's create something timeless together.
        </p>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-5 w-full sm:w-auto">
          <LuxuryButton
            id="cta-check-availability-btn"
            onClick={() => onOpenBooking()}
            size="lg"
            showArrow={true}
          >
            Check Availability & Book Date
          </LuxuryButton>

          <button
            onClick={openWhatsApp}
            id="cta-whatsapp-btn"
            type="button"
            className="w-full sm:w-auto px-8 py-4 rounded-full text-xs sm:text-sm font-semibold uppercase tracking-widest text-white bg-zinc-900/90 hover:bg-zinc-800 border border-zinc-700 hover:border-[#25D366] hover:text-[#25D366] active:scale-95 transition-all duration-300 backdrop-blur-md flex items-center justify-center gap-2.5 cursor-pointer shadow-lg"
          >
            <MessageCircle className="w-4 h-4 text-[#25D366]" />
            <span>Talk on WhatsApp</span>
          </button>
        </div>

        {/* Direct Phone Assistance */}
        <p className="text-xs text-zinc-500 mt-8">
          Prefer an immediate phone consultation? Call{' '}
          <a
            href={`tel:${STUDIO_CONFIG.contact.phoneRaw}`}
            className="text-zinc-300 hover:text-[#dfb76c] underline underline-offset-4"
          >
            {STUDIO_CONFIG.contact.phoneDisplay}
          </a>
        </p>

      </div>
    </section>
  );
};
