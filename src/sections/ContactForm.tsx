import React, { useState } from 'react';
import {
  Phone,
  MessageCircle,
  Mail,
  Instagram,
  MapPin,
  Clock,
  Send,
  CheckCircle2,
  AlertCircle,
  HelpCircle,
  ChevronDown,
  ChevronUp,
} from 'lucide-react';
import { STUDIO_CONFIG, FAQ_ITEMS } from '../data/config';
import { EnquiryFormData } from '../types';
import { LuxuryButton } from '../components/LuxuryButton';
import { YoungFilmsLogo } from '../components/YoungFilmsLogo';
import { Reveal } from '../components/motion/Reveal';

interface ContactFormProps {
  preselectedService?: string;
}

export const ContactForm: React.FC<ContactFormProps> = ({ preselectedService }) => {
  const [formData, setFormData] = useState<EnquiryFormData>({
    name: '',
    phone: '',
    email: '',
    eventType: preselectedService || 'Wedding Photography & Cinema',
    eventDate: '',
    location: '',
    message: '',
    budgetRange: '₹3,00,000 – ₹7,00,000',
    guestCount: '300 – 600 Guests',
  });

  const [errors, setErrors] = useState<Partial<Record<keyof EnquiryFormData, string>>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const eventTypes = [
    'Wedding Photography & Cinema (Full Package)',
    'Wedding Photography Only',
    'Wedding Films Only',
    'Pre-Wedding Photography & Film',
    'Engagement / Roka Ceremony',
    'Destination Wedding (Multi-Day)',
    'Event Coverage (Haldi / Sangeet / Reception)',
    'Drone & Special Cinema Commissions',
  ];

  const validate = (): boolean => {
    const newErrors: Partial<Record<keyof EnquiryFormData, string>> = {};

    if (!formData.name.trim()) {
      newErrors.name = 'Please enter your full name';
    }

    if (!formData.phone.trim()) {
      newErrors.phone = 'Please enter a valid phone number for contact';
    } else if (formData.phone.trim().length < 8) {
      newErrors.phone = 'Phone number must be at least 8 digits';
    }

    if (!formData.email.trim()) {
      newErrors.email = 'Please enter your email address';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Please enter a valid email format';
    }

    if (!formData.eventDate.trim()) {
      newErrors.eventDate = 'Please specify your tentative wedding/event date';
    }

    if (!formData.location.trim()) {
      newErrors.location = 'Please provide your city, venue or destination';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setIsSubmitting(true);

    // Simulate reliable enquiry capture
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
    }, 900);
  };

  const handleSendViaWhatsApp = () => {
    const formattedText = `*New Booking Enquiry - Youngs Films*
---------------------------------
*Name:* ${formData.name}
*Phone:* ${formData.phone}
*Email:* ${formData.email}
*Event Type:* ${formData.eventType}
*Event Date:* ${formData.eventDate}
*Venue/Location:* ${formData.location}
*Budget Range:* ${formData.budgetRange}
*Guest Count:* ${formData.guestCount}
*Message:* ${formData.message || 'No additional notes'}`;

    const url = `https://wa.me/${STUDIO_CONFIG.contact.whatsappNumber}?text=${encodeURIComponent(formattedText)}`;
    window.open(url, '_blank');
  };

  return (
    <section id="contact" className="py-16 sm:py-24 lg:py-32 bg-[#09090c] relative overflow-hidden">
      {/* Background Lighting Glow */}
      <div className="absolute top-1/3 left-10 w-96 h-96 bg-[#dfb76c]/5 blur-[180px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <Reveal className="text-center max-w-3xl mx-auto mb-16 sm:mb-20 flex flex-col items-center">
          <div className="mb-3">
            <YoungFilmsLogo variant="icon-only" size="sm" />
          </div>
          <div className="inline-flex items-center gap-2 mb-3">
            <span className="h-[1px] w-6 bg-[#dfb76c]" />
            <span className="text-xs uppercase tracking-[0.25em] text-[#dfb76c] font-semibold">
              Reserve Your Dates
            </span>
            <span className="h-[1px] w-6 bg-[#dfb76c]" />
          </div>
          <h2 className="font-cormorant text-4xl sm:text-5xl lg:text-6xl font-semibold text-white tracking-tight mb-4">
            Let’s Begin Your Love Story
          </h2>
          <p className="text-sm sm:text-base text-zinc-400 font-light max-w-2xl mx-auto">
            Tell us about your wedding dates, venues, and dreams. We will review our schedule and prepare a bespoke proposal within 24 hours.
          </p>
        </Reveal>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
          
          {/* Left Column: Contact Form */}
          <div className="lg:col-span-7">
            <div className="p-7 sm:p-10 rounded-3xl bg-[#0f0f16] border border-zinc-800 shadow-2xl relative">
              {isSubmitted ? (
                <div className="py-12 text-center space-y-6">
                  <div className="w-16 h-16 rounded-full bg-[#dfb76c]/20 text-[#dfb76c] border border-[#dfb76c] flex items-center justify-center mx-auto animate-bounce">
                    <CheckCircle2 className="w-8 h-8" />
                  </div>
                  <h3 className="font-cormorant text-3xl sm:text-4xl font-bold text-white">
                    Thank You, {formData.name}!
                  </h3>
                  <p className="text-sm text-zinc-300 max-w-md mx-auto leading-relaxed">
                    Your enquiry has been received. Tarun & our creative production crew will review date availability for <span className="text-[#dfb76c] font-medium">{formData.location}</span> and get back to you shortly.
                  </p>

                  <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-3">
                    <button
                      onClick={handleSendViaWhatsApp}
                      type="button"
                      className="w-full sm:w-auto px-6 py-3.5 rounded-full text-xs font-semibold tracking-wider text-black bg-[#25D366] hover:bg-[#20ba59] flex items-center justify-center gap-2 transition-colors shadow-lg"
                    >
                      <MessageCircle className="w-4 h-4" />
                      <span>Send Instant Copy to WhatsApp</span>
                    </button>
                    <button
                      onClick={() => setIsSubmitted(false)}
                      type="button"
                      className="w-full sm:w-auto px-5 py-3.5 rounded-full text-xs font-semibold text-zinc-400 hover:text-white bg-zinc-900 border border-zinc-700"
                    >
                      Submit Another Enquiry
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-6">
                  <div className="border-b border-zinc-800 pb-4 mb-6">
                    <h3 className="font-cormorant text-2xl font-bold text-white mb-1">
                      Event Details & Vision
                    </h3>
                    <p className="text-xs text-zinc-400">
                      All fields marked with an asterisk (*) are required.
                    </p>
                  </div>

                  {/* Name & Phone */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label className="block text-xs uppercase tracking-wider text-zinc-300 font-medium mb-2">
                        Your Full Name *
                      </label>
                      <input
                        type="text"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        placeholder="e.g. Gayatri Sharma"
                        className={`w-full px-4 py-3 rounded-xl bg-zinc-900/90 border text-sm text-white placeholder-zinc-500 focus:outline-none focus:border-[#dfb76c] transition-colors ${
                          errors.name ? 'border-red-500/80 bg-red-950/10' : 'border-zinc-800'
                        }`}
                      />
                      {errors.name && (
                        <p className="text-[11px] text-red-400 mt-1 flex items-center gap-1">
                          <AlertCircle className="w-3 h-3" /> {errors.name}
                        </p>
                      )}
                    </div>

                    <div>
                      <label className="block text-xs uppercase tracking-wider text-zinc-300 font-medium mb-2">
                        Phone / WhatsApp Number *
                      </label>
                      <input
                        type="tel"
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        placeholder="e.g. +91 98765 43210"
                        className={`w-full px-4 py-3 rounded-xl bg-zinc-900/90 border text-sm text-white placeholder-zinc-500 focus:outline-none focus:border-[#dfb76c] transition-colors ${
                          errors.phone ? 'border-red-500/80 bg-red-950/10' : 'border-zinc-800'
                        }`}
                      />
                      {errors.phone && (
                        <p className="text-[11px] text-red-400 mt-1 flex items-center gap-1">
                          <AlertCircle className="w-3 h-3" /> {errors.phone}
                        </p>
                      )}
                    </div>
                  </div>

                  {/* Email & Event Type */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label className="block text-xs uppercase tracking-wider text-zinc-300 font-medium mb-2">
                        Email Address *
                      </label>
                      <input
                        type="email"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        placeholder="e.g. name@example.com"
                        className={`w-full px-4 py-3 rounded-xl bg-zinc-900/90 border text-sm text-white placeholder-zinc-500 focus:outline-none focus:border-[#dfb76c] transition-colors ${
                          errors.email ? 'border-red-500/80 bg-red-950/10' : 'border-zinc-800'
                        }`}
                      />
                      {errors.email && (
                        <p className="text-[11px] text-red-400 mt-1 flex items-center gap-1">
                          <AlertCircle className="w-3 h-3" /> {errors.email}
                        </p>
                      )}
                    </div>

                    <div>
                      <label className="block text-xs uppercase tracking-wider text-zinc-300 font-medium mb-2">
                        Event / Commission Type *
                      </label>
                      <select
                        value={formData.eventType}
                        onChange={(e) => setFormData({ ...formData, eventType: e.target.value })}
                        className="w-full px-4 py-3 rounded-xl bg-zinc-900/90 border border-zinc-800 text-sm text-white focus:outline-none focus:border-[#dfb76c] transition-colors"
                      >
                        {eventTypes.map((type, idx) => (
                          <option key={idx} value={type} className="bg-zinc-900 text-white">
                            {type}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  {/* Event Date & Location */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label className="block text-xs uppercase tracking-wider text-zinc-300 font-medium mb-2">
                        Event Date(s) *
                      </label>
                      <input
                        type="text"
                        value={formData.eventDate}
                        onChange={(e) => setFormData({ ...formData, eventDate: e.target.value })}
                        placeholder="e.g. Nov 24–26, 2026"
                        className={`w-full px-4 py-3 rounded-xl bg-zinc-900/90 border text-sm text-white placeholder-zinc-500 focus:outline-none focus:border-[#dfb76c] transition-colors ${
                          errors.eventDate ? 'border-red-500/80 bg-red-950/10' : 'border-zinc-800'
                        }`}
                      />
                      {errors.eventDate && (
                        <p className="text-[11px] text-red-400 mt-1 flex items-center gap-1">
                          <AlertCircle className="w-3 h-3" /> {errors.eventDate}
                        </p>
                      )}
                    </div>

                    <div>
                      <label className="block text-xs uppercase tracking-wider text-zinc-300 font-medium mb-2">
                        City & Venue / Destination *
                      </label>
                      <input
                        type="text"
                        value={formData.location}
                        onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                        placeholder="e.g. Udaipur / Taj Falaknuma"
                        className={`w-full px-4 py-3 rounded-xl bg-zinc-900/90 border text-sm text-white placeholder-zinc-500 focus:outline-none focus:border-[#dfb76c] transition-colors ${
                          errors.location ? 'border-red-500/80 bg-red-950/10' : 'border-zinc-800'
                        }`}
                      />
                      {errors.location && (
                        <p className="text-[11px] text-red-400 mt-1 flex items-center gap-1">
                          <AlertCircle className="w-3 h-3" /> {errors.location}
                        </p>
                      )}
                    </div>
                  </div>

                  {/* Message */}
                  <div>
                    <label className="block text-xs uppercase tracking-wider text-zinc-300 font-medium mb-2">
                      Tell Us About Your Story & Specific Requirements
                    </label>
                    <textarea
                      rows={4}
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      placeholder="Share your wedding theme, rituals planned, aesthetic preferences, or any specific questions..."
                      className="w-full px-4 py-3 rounded-xl bg-zinc-900/90 border border-zinc-800 text-sm text-white placeholder-zinc-500 focus:outline-none focus:border-[#dfb76c] transition-colors"
                    />
                  </div>

                  {/* Submit Button */}
                  <div className="pt-2">
                    <LuxuryButton
                      type="submit"
                      disabled={isSubmitting}
                      id="contact-submit-btn"
                      size="lg"
                      fullWidthMobile={true}
                      icon={<Send className="w-4 h-4 text-black" />}
                      showArrow={false}
                    >
                      {isSubmitting ? 'Submitting Proposal Request...' : 'Send Enquiry'}
                    </LuxuryButton>
                  </div>
                </form>
              )}
            </div>
          </div>

          {/* Right Column: Studio Contact Directory & FAQ */}
          <div className="lg:col-span-5 space-y-8 flex flex-col justify-between">
            
            {/* Contact Details Card */}
            <div className="p-7 sm:p-8 rounded-3xl bg-[#0f0f16] border border-zinc-800 space-y-6">
              <h3 className="font-cormorant text-2xl font-bold text-white border-b border-zinc-800 pb-4">
                Studio Directory
              </h3>

              <div className="space-y-4 text-xs sm:text-sm">
                {/* WhatsApp */}
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl bg-[#25D366]/15 text-[#25D366] flex items-center justify-center shrink-0">
                    <MessageCircle className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-zinc-500 uppercase text-[10px] tracking-wider block">
                      Direct WhatsApp
                    </span>
                    <a
                      href={`https://wa.me/${STUDIO_CONFIG.contact.whatsappNumber}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-white hover:text-[#25D366] font-medium transition-colors"
                    >
                      {STUDIO_CONFIG.contact.whatsappDisplay}
                    </a>
                  </div>
                </div>

                {/* Phone */}
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl bg-[#dfb76c]/15 text-[#dfb76c] flex items-center justify-center shrink-0">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-zinc-500 uppercase text-[10px] tracking-wider block">
                      Call Studio Desk
                    </span>
                    <a
                      href={`tel:${STUDIO_CONFIG.contact.phoneRaw}`}
                      className="text-white hover:text-[#dfb76c] font-medium transition-colors"
                    >
                      {STUDIO_CONFIG.contact.phoneDisplay}
                    </a>
                  </div>
                </div>

                {/* Email */}
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl bg-blue-500/15 text-blue-400 flex items-center justify-center shrink-0">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-zinc-500 uppercase text-[10px] tracking-wider block">
                      Email Inquiries
                    </span>
                    <a
                      href={`mailto:${STUDIO_CONFIG.contact.email}`}
                      className="text-white hover:text-[#dfb76c] font-medium transition-colors"
                    >
                      {STUDIO_CONFIG.contact.email}
                    </a>
                  </div>
                </div>

                {/* Instagram */}
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl bg-pink-500/15 text-pink-400 flex items-center justify-center shrink-0">
                    <Instagram className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-zinc-500 uppercase text-[10px] tracking-wider block">
                      Instagram Stories
                    </span>
                    <a
                      href={STUDIO_CONFIG.social.instagramUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-white hover:text-[#dfb76c] font-medium transition-colors"
                    >
                      {STUDIO_CONFIG.social.instagramHandle}
                    </a>
                  </div>
                </div>

                {/* Studio Location */}
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl bg-amber-500/15 text-amber-400 flex items-center justify-center shrink-0">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-zinc-500 uppercase text-[10px] tracking-wider block">
                      Studio Pavilion & Address
                    </span>
                    <p className="text-zinc-300 leading-snug">
                      {STUDIO_CONFIG.contact.studioAddress}
                      <br />
                      <span className="text-[#dfb76c] font-medium">{STUDIO_CONFIG.contact.cityState}</span>
                    </p>
                  </div>
                </div>

                {/* Operating Hours */}
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl bg-zinc-800 text-zinc-400 flex items-center justify-center shrink-0">
                    <Clock className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-zinc-500 uppercase text-[10px] tracking-wider block">
                      Consultation Hours
                    </span>
                    <p className="text-zinc-400">
                      {STUDIO_CONFIG.contact.operatingHours}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Interactive FAQs Accordion */}
            <div className="p-6 sm:p-7 rounded-3xl bg-[#0f0f16] border border-zinc-800">
              <h4 className="font-cormorant text-xl font-bold text-white mb-4 flex items-center gap-2">
                <HelpCircle className="w-4 h-4 text-[#dfb76c]" />
                <span>Frequently Asked Questions</span>
              </h4>

              <div className="space-y-3">
                {FAQ_ITEMS.map((faq, idx) => {
                  const isOpen = openFaq === idx;
                  return (
                    <div
                      key={idx}
                      className="border border-zinc-800 rounded-xl overflow-hidden bg-zinc-900/50"
                    >
                      <button
                        onClick={() => setOpenFaq(isOpen ? null : idx)}
                        className="w-full p-3.5 text-left flex items-center justify-between text-xs font-semibold text-zinc-200 hover:text-[#dfb76c] transition-colors"
                      >
                        <span>{faq.question}</span>
                        {isOpen ? (
                          <ChevronUp className="w-4 h-4 text-[#dfb76c] shrink-0 ml-2" />
                        ) : (
                          <ChevronDown className="w-4 h-4 text-zinc-500 shrink-0 ml-2" />
                        )}
                      </button>
                      {isOpen && (
                        <div className="px-3.5 pb-3.5 text-xs text-zinc-400 font-light leading-relaxed border-t border-zinc-800 pt-2">
                          {faq.answer}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
