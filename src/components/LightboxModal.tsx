import React, { useEffect, useCallback } from 'react';
import { X, ChevronLeft, ChevronRight, MapPin, MessageCircle, Heart, Tag } from 'lucide-react';
import { PortfolioItem } from '../types';
import { STUDIO_CONFIG } from '../data/config';

interface LightboxModalProps {
  items: PortfolioItem[];
  currentIndex: number | null;
  onClose: () => void;
  onNavigate: (index: number) => void;
  onOpenBooking: () => void;
}

export const LightboxModal: React.FC<LightboxModalProps> = ({
  items,
  currentIndex,
  onClose,
  onNavigate,
  onOpenBooking,
}) => {
  const currentItem = currentIndex !== null ? items[currentIndex] : null;

  const handlePrev = useCallback(() => {
    if (currentIndex === null) return;
    const prev = currentIndex === 0 ? items.length - 1 : currentIndex - 1;
    onNavigate(prev);
  }, [currentIndex, items.length, onNavigate]);

  const handleNext = useCallback(() => {
    if (currentIndex === null) return;
    const next = currentIndex === items.length - 1 ? 0 : currentIndex + 1;
    onNavigate(next);
  }, [currentIndex, items.length, onNavigate]);

  // Keyboard navigation support
  useEffect(() => {
    if (currentIndex === null) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft') handlePrev();
      if (e.key === 'ArrowRight') handleNext();
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [currentIndex, onClose, handlePrev, handleNext]);

  if (!currentItem || currentIndex === null) return null;

  const handleWhatsAppStyle = () => {
    const text = encodeURIComponent(
      `Hi Youngs Films! I loved the photograph "${currentItem.title}" (${currentItem.location}) from your portfolio. I'd love to know more for my wedding!`
    );
    window.open(`https://wa.me/${STUDIO_CONFIG.contact.whatsappNumber}?text=${text}`, '_blank');
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/95 backdrop-blur-xl transition-all"
      id="portfolio-lightbox-modal"
    >
      {/* Top Bar Controls */}
      <div className="absolute top-0 left-0 right-0 p-4 sm:p-6 flex items-center justify-between z-30 bg-gradient-to-b from-black/80 to-transparent">
        <div className="flex items-center gap-3">
          <span className="font-cinzel text-xs sm:text-sm tracking-widest text-[#dfb76c] font-bold">
            YOUNGS FILMS
          </span>
          <span className="text-zinc-500">|</span>
          <span className="text-xs uppercase tracking-wider text-zinc-400 font-mono">
            {currentIndex + 1} / {items.length}
          </span>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={onClose}
            className="p-2.5 rounded-full bg-zinc-900/80 hover:bg-zinc-800 text-zinc-300 hover:text-white border border-zinc-700 transition-colors"
            aria-label="Close Lightbox"
          >
            <X className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Navigation Arrows */}
      <button
        onClick={handlePrev}
        className="absolute left-2 sm:left-6 z-30 p-3 rounded-full bg-black/50 hover:bg-black/80 border border-zinc-800 text-zinc-300 hover:text-white transition-all transform hover:scale-110"
        aria-label="Previous Image"
      >
        <ChevronLeft className="w-6 h-6" />
      </button>

      <button
        onClick={handleNext}
        className="absolute right-2 sm:right-6 z-30 p-3 rounded-full bg-black/50 hover:bg-black/80 border border-zinc-800 text-zinc-300 hover:text-white transition-all transform hover:scale-110"
        aria-label="Next Image"
      >
        <ChevronRight className="w-6 h-6" />
      </button>

      {/* Main Content Area */}
      <div className="max-w-6xl w-full max-h-[90vh] mx-auto px-4 sm:px-12 flex flex-col items-center justify-center z-20">
        
        {/* Photo Container */}
        <div className="relative max-h-[65vh] sm:max-h-[72vh] flex items-center justify-center overflow-hidden rounded-xl border border-zinc-800 shadow-2xl">
          <img
            src={currentItem.imageUrl}
            alt={currentItem.title}
            className="max-h-[65vh] sm:max-h-[72vh] w-auto max-w-full object-contain select-none transition-all duration-300"
            referrerPolicy="no-referrer"
          />
        </div>

        {/* Bottom Details Bar */}
        <div className="w-full max-w-3xl mt-4 sm:mt-6 p-4 sm:p-5 rounded-xl bg-zinc-900/80 border border-zinc-800 backdrop-blur-md flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="text-center sm:text-left">
            <div className="flex items-center justify-center sm:justify-start gap-2 mb-1">
              <span className="px-2 py-0.5 rounded text-[10px] font-semibold uppercase tracking-wider bg-[#dfb76c]/20 text-[#dfb76c] border border-[#dfb76c]/30">
                {currentItem.category}
              </span>
              <h3 className="text-base sm:text-lg font-cormorant font-semibold text-white">
                {currentItem.title}
              </h3>
            </div>
            <div className="flex items-center justify-center sm:justify-start gap-3 text-xs text-zinc-400">
              <span className="text-zinc-200 font-medium">{currentItem.subtitle}</span>
              <span>•</span>
              <span className="flex items-center gap-1">
                <MapPin className="w-3 h-3 text-[#dfb76c]" />
                {currentItem.location}
              </span>
            </div>
            {currentItem.photographerNotes && (
              <p className="text-[11px] text-zinc-400 italic mt-1 max-w-md hidden sm:block">
                "{currentItem.photographerNotes}"
              </p>
            )}
          </div>

          {/* Action CTAs */}
          <div className="flex items-center gap-2 shrink-0">
            <button
              onClick={handleWhatsAppStyle}
              type="button"
              className="px-4 py-2 rounded-full text-xs font-medium text-zinc-200 bg-zinc-800 hover:bg-zinc-700 border border-zinc-700 hover:border-[#25D366] flex items-center gap-1.5 transition-colors"
            >
              <MessageCircle className="w-3.5 h-3.5 text-[#25D366]" />
              <span>Inquire Style</span>
            </button>
            <button
              onClick={() => {
                onClose();
                onOpenBooking();
              }}
              type="button"
              className="px-5 py-2 rounded-full text-xs font-semibold uppercase tracking-wider text-black bg-[#dfb76c] hover:bg-[#eac47f] transition-colors"
            >
              Book Date
            </button>
          </div>
        </div>

      </div>
    </div>
  );
};
