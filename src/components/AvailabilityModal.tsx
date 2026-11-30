import React, { useState } from 'react';
import { X, Calendar, MapPin, MessageCircle, ArrowRight, CheckCircle2, Sparkles } from 'lucide-react';
import { STUDIO_CONFIG } from '../data/config';
import { LuxuryButton } from './LuxuryButton';
import { YoungFilmsLogo } from './YoungFilmsLogo';

interface AvailabilityModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialService?: string;
  onNavigateToFullForm: () => void;
}

export const AvailabilityModal: React.FC<AvailabilityModalProps> = ({
  isOpen,
  onClose,
  initialService,
  onNavigateToFullForm,
}) => {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [eventDate, setEventDate] = useState('');
  const [location, setLocation] = useState('');
  const [service, setService] = useState(initialService || 'Wedding Photography & Cinema');
  const [submitted, setSubmitted] = useState(false);

  if (!isOpen) return null;

  const handleWhatsAppInstant = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);

    const message = `*Quick Date Availability Check - Youngs Films*
----------------------------------------
*Name:* ${name || 'Prospective Client'}
*Phone:* ${phone || 'Not provided'}
*Event Date:* ${eventDate || 'TBD'}
*Location/Venue:* ${location || 'TBD'}
*Service:* ${service}

Please let me know if your team is available for our wedding dates!`;

    const url = `https://wa.me/${STUDIO_CONFIG.contact.whatsappNumber}?text=${encodeURIComponent(message)}`;
    window.open(url, '_blank');
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto" id="quick-availability-modal">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/85 backdrop-blur-md transition-opacity"
        onClick={onClose}
      />

      {/* Modal Box */}
      <div className="relative w-full max-w-lg bg-[#0e0e14] border border-zinc-700/90 rounded-3xl p-6 sm:p-8 shadow-2xl z-10 my-8">
        
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-5 right-5 p-2 rounded-full bg-zinc-900 hover:bg-zinc-800 text-zinc-400 hover:text-white border border-zinc-700 transition-colors"
          aria-label="Close dialog"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Modal Header */}
        <div className="text-center mb-6">
          <div className="mb-2 flex justify-center">
            <YoungFilmsLogo variant="icon-only" size="md" />
          </div>
          <span className="text-[10px] uppercase tracking-widest text-[#dfb76c] font-semibold">
            2026/2027 Wedding Season
          </span>
          <h3 className="font-cormorant text-3xl font-bold text-white mt-1">
            Check Date Availability
          </h3>
          <p className="text-xs text-zinc-400 mt-1.5">
            We limit our bookings to preserve cinema-grade quality. Let's see if your date is open.
          </p>
        </div>

        {submitted ? (
          <div className="text-center py-6 space-y-4">
            <div className="w-12 h-12 rounded-full bg-[#25D366]/20 text-[#25D366] flex items-center justify-center mx-auto">
              <CheckCircle2 className="w-6 h-6" />
            </div>
            <h4 className="font-cormorant text-2xl font-bold text-white">
              WhatsApp Link Initiated
            </h4>
            <p className="text-xs text-zinc-300">
              Our lead production coordinator has been notified of your date enquiry for <span className="text-[#dfb76c]">{location || 'your venue'}</span>.
            </p>
            <div className="pt-2">
              <button
                onClick={onClose}
                className="px-6 py-2.5 rounded-full text-xs font-semibold text-zinc-200 bg-zinc-800 hover:bg-zinc-700"
              >
                Close
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleWhatsAppInstant} className="space-y-4">
            <div>
              <label className="block text-[11px] uppercase tracking-wider text-zinc-300 font-medium mb-1.5">
                Your Name
              </label>
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g. Gayatri & Samar"
                className="w-full px-4 py-2.5 rounded-xl bg-zinc-900 border border-zinc-800 text-sm text-white focus:outline-none focus:border-[#dfb76c]"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-[11px] uppercase tracking-wider text-zinc-300 font-medium mb-1.5">
                  WhatsApp Number
                </label>
                <input
                  type="tel"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+91 98765 43210"
                  className="w-full px-4 py-2.5 rounded-xl bg-zinc-900 border border-zinc-800 text-sm text-white focus:outline-none focus:border-[#dfb76c]"
                />
              </div>

              <div>
                <label className="block text-[11px] uppercase tracking-wider text-zinc-300 font-medium mb-1.5">
                  Wedding / Event Date
                </label>
                <input
                  type="text"
                  required
                  value={eventDate}
                  onChange={(e) => setEventDate(e.target.value)}
                  placeholder="e.g. Dec 12, 2026"
                  className="w-full px-4 py-2.5 rounded-xl bg-zinc-900 border border-zinc-800 text-sm text-white focus:outline-none focus:border-[#dfb76c]"
                />
              </div>
            </div>

            <div>
              <label className="block text-[11px] uppercase tracking-wider text-zinc-300 font-medium mb-1.5">
                City / Venue / Destination
              </label>
              <input
                type="text"
                required
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                placeholder="e.g. Udaipur / Goa / Mumbai"
                className="w-full px-4 py-2.5 rounded-xl bg-zinc-900 border border-zinc-800 text-sm text-white focus:outline-none focus:border-[#dfb76c]"
              />
            </div>

            {/* Quick Submit via WhatsApp */}
            <div className="pt-2">
              <LuxuryButton
                type="submit"
                size="lg"
                fullWidthMobile={true}
                icon={<MessageCircle className="w-4 h-4 text-black" />}
                showArrow={true}
              >
                Check Availability on WhatsApp
              </LuxuryButton>
            </div>

            {/* Link to Full Form */}
            <div className="text-center pt-2">
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onNavigateToFullForm();
                }}
                className="text-xs text-zinc-400 hover:text-[#dfb76c] underline underline-offset-4"
              >
                Or fill our comprehensive enquiry form →
              </button>
            </div>
          </form>
        )}

      </div>
    </div>
  );
};
