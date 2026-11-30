import React from 'react';
import { X, Check, Camera, Sparkles, MessageCircle } from 'lucide-react';
import { ServiceItem } from '../types';
import { STUDIO_CONFIG } from '../data/config';
import { LuxuryButton } from './LuxuryButton';

interface ServiceModalProps {
  service: ServiceItem | null;
  onClose: () => void;
  onBookService: (serviceTitle: string) => void;
}

export const ServiceModal: React.FC<ServiceModalProps> = ({
  service,
  onClose,
  onBookService,
}) => {
  if (!service) return null;

  const handleWhatsAppInquiry = () => {
    const text = encodeURIComponent(
      `Hi Youngs Films! I would like to inquire specifically about your "${service.title}" package.`
    );
    window.open(`https://wa.me/${STUDIO_CONFIG.contact.whatsappNumber}?text=${text}`, '_blank');
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto" id="service-detail-modal">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/85 backdrop-blur-md transition-opacity"
        onClick={onClose}
      />

      {/* Modal Card */}
      <div className="relative w-full max-w-3xl bg-[#0f0f14] border border-zinc-700/80 rounded-2xl overflow-hidden shadow-2xl z-10 my-8">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-20 p-2 rounded-full bg-black/70 hover:bg-black text-zinc-400 hover:text-white border border-zinc-700 transition-colors"
          aria-label="Close modal"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Modal Header Image */}
        <div className="relative h-64 sm:h-80 w-full overflow-hidden">
          <img
            src={service.imageUrl}
            alt={service.title}
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0f0f14] via-[#0f0f14]/50 to-transparent" />
          
          <div className="absolute bottom-6 left-6 right-6">
            <span className="inline-block px-3 py-1 rounded-full text-[11px] font-semibold uppercase tracking-wider text-black bg-[#dfb76c] mb-2">
              Signature Service
            </span>
            <h3 className="font-cormorant text-3xl sm:text-4xl font-bold text-white">
              {service.title}
            </h3>
            <p className="text-xs sm:text-sm text-zinc-300 italic font-serif">
              {service.tagline}
            </p>
          </div>
        </div>

        {/* Modal Body */}
        <div className="p-6 sm:p-8 space-y-6">
          <div>
            <h4 className="text-xs uppercase tracking-widest text-[#dfb76c] font-semibold mb-2">
              Overview & Vision
            </h4>
            <p className="text-sm text-zinc-300 leading-relaxed">
              {service.fullDescription}
            </p>
          </div>

          {/* Key Deliverables */}
          <div className="p-5 rounded-xl bg-zinc-900/80 border border-zinc-800">
            <h4 className="text-xs uppercase tracking-widest text-white font-semibold mb-3 flex items-center gap-2">
              <Sparkles className="w-3.5 h-3.5 text-[#dfb76c]" />
              <span>What is Included in This Experience</span>
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {service.deliverables.map((item, idx) => (
                <div key={idx} className="flex items-start gap-2 text-xs text-zinc-300">
                  <div className="w-4 h-4 rounded-full bg-[#dfb76c]/20 text-[#dfb76c] flex items-center justify-center shrink-0 mt-0.5">
                    <Check className="w-2.5 h-2.5" />
                  </div>
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Equipment & Suitability */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
            <div className="p-3.5 rounded-lg bg-zinc-900/40 border border-zinc-800">
              <span className="text-zinc-400 block text-[11px] uppercase tracking-wider mb-1">
                Equipment Standard
              </span>
              <span className="text-white font-medium">
                {service.equipmentHighlight}
              </span>
            </div>
            <div className="p-3.5 rounded-lg bg-zinc-900/40 border border-zinc-800">
              <span className="text-zinc-400 block text-[11px] uppercase tracking-wider mb-1">
                Recommended For
              </span>
              <span className="text-white font-medium">
                {service.idealFor}
              </span>
            </div>
          </div>

          {/* Action CTAs */}
          <div className="pt-4 border-t border-zinc-800 flex flex-col sm:flex-row items-center justify-end gap-3">
            <button
              onClick={handleWhatsAppInquiry}
              type="button"
              className="w-full sm:w-auto px-5 py-3 rounded-full text-xs font-semibold tracking-wider text-zinc-200 bg-zinc-900 hover:bg-zinc-800 border border-zinc-700 hover:border-[#25D366] flex items-center justify-center gap-2 transition-colors cursor-pointer"
            >
              <MessageCircle className="w-4 h-4 text-[#25D366]" />
              <span>Ask on WhatsApp</span>
            </button>

            <LuxuryButton
              onClick={() => {
                onClose();
                onBookService(service.title);
              }}
              size="md"
              showArrow={true}
            >
              Book This Service
            </LuxuryButton>
          </div>
        </div>
      </div>
    </div>
  );
};
