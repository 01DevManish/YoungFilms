import React, { useState } from 'react';
import {
  Camera,
  Film,
  Heart,
  Clapperboard,
  Sparkles,
  Smile,
  Users,
  Video,
  PartyPopper,
  Flame,
  Compass,
  ArrowRight,
  Plus,
} from 'lucide-react';
import { SERVICES_DATA } from '../data/config';
import { ServiceItem } from '../types';
import { ServiceModal } from '../components/ServiceModal';
import { LuxuryButton } from '../components/LuxuryButton';
import { Reveal } from '../components/motion/Reveal';

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  Camera,
  Film,
  Heart,
  Clapperboard,
  Sparkles,
  Smile,
  Users,
  Video,
  PartyPopper,
  Flame,
  Compass,
};

interface ServicesProps {
  onOpenBooking: (serviceTitle?: string) => void;
}

export const Services: React.FC<ServicesProps> = ({ onOpenBooking }) => {
  const [selectedService, setSelectedService] = useState<ServiceItem | null>(null);

  return (
    <section id="services" className="py-24 sm:py-32 bg-[#08080a] relative overflow-hidden">
      {/* Background Subtle Gradient */}
      <div className="absolute top-1/2 left-0 w-80 h-80 bg-[#dfb76c]/5 blur-[160px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <Reveal className="text-center max-w-3xl mx-auto mb-16 sm:mb-20">
          <div className="inline-flex items-center gap-2 mb-3">
            <span className="h-[1px] w-6 bg-[#dfb76c]" />
            <span className="text-xs uppercase tracking-[0.25em] text-[#dfb76c] font-semibold">
              Bespoke Offerings
            </span>
            <span className="h-[1px] w-6 bg-[#dfb76c]" />
          </div>
          <h2 className="font-cormorant text-4xl sm:text-5xl lg:text-6xl font-semibold text-white tracking-tight mb-4">
            Tailored Experiences For Every Chapter
          </h2>
          <p className="text-sm sm:text-base text-zinc-400 font-light max-w-2xl mx-auto">
            From intimate royal vows to high-energy sangeet performances and cinematic pre-weddings across majestic landscapes, explore our specialized disciplines.
          </p>
        </Reveal>

        {/* 11 Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {SERVICES_DATA.map((service, index) => {
            const IconComponent = iconMap[service.iconName] || Camera;
            return (
              <Reveal key={service.id} delay={(index % 3) * 0.12} className="h-full">
              <div
                id={`service-card-${service.id}`}
                className="h-full group relative hover:-translate-y-2 rounded-2xl overflow-hidden bg-[#0d0d12] border border-zinc-800/90 hover:border-[#dfb76c]/50 transition-all duration-500 flex flex-col justify-between shadow-xl hover:shadow-2xl hover:shadow-[#dfb76c]/5"
              >
                {/* Service Card Top Media */}
                <div className="relative h-60 w-full overflow-hidden">
                  <img
                    src={service.imageUrl}
                    alt={service.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 brightness-90 group-hover:brightness-100"
                    loading="lazy"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0d0d12] via-[#0d0d12]/40 to-transparent" />
                  
                  {/* Floating Top Left Category Tag */}
                  <div className="absolute top-4 left-4">
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] font-semibold uppercase tracking-wider bg-black/60 backdrop-blur-md text-[#dfb76c] border border-[#dfb76c]/30">
                      <IconComponent className="w-3 h-3" />
                      <span>{`0${index + 1}`}</span>
                    </span>
                  </div>
                </div>

                {/* Service Card Content */}
                <div className="p-6 flex-1 flex flex-col justify-between -mt-6 relative z-10">
                  <div>
                    <h3 className="font-cormorant text-2xl font-bold text-white group-hover:text-[#dfb76c] transition-colors mb-2">
                      {service.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-zinc-400 font-light leading-relaxed mb-4">
                      {service.shortDescription}
                    </p>
                  </div>

                  {/* Bottom Action */}
                  <div className="pt-4 border-t border-zinc-800/80 flex items-center justify-between mt-auto">
                    <button
                      onClick={() => setSelectedService(service)}
                      type="button"
                      className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#dfb76c] hover:text-white transition-colors cursor-pointer group/btn"
                    >
                      <span>Explore Service</span>
                      <ArrowRight className="w-3.5 h-3.5 group-hover/btn:translate-x-1 transition-transform" />
                    </button>

                    <button
                      onClick={() => setSelectedService(service)}
                      type="button"
                      aria-label={`View details of ${service.title}`}
                      className="w-8 h-8 rounded-full bg-zinc-900 border border-zinc-700 flex items-center justify-center text-zinc-400 group-hover:text-black group-hover:bg-[#dfb76c] group-hover:border-[#dfb76c] transition-all"
                    >
                      <Plus className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
              </Reveal>
            );
          })}
        </div>

        {/* Bottom Custom Package Note */}
        <div className="mt-16 p-8 rounded-2xl bg-gradient-to-r from-zinc-900/90 via-[#181820] to-zinc-900/90 border border-zinc-800 text-center max-w-4xl mx-auto">
          <h3 className="font-cormorant text-2xl sm:text-3xl font-semibold text-white mb-2">
            Looking for a Bespoke Multi-Day Wedding Package?
          </h3>
          <p className="text-xs sm:text-sm text-zinc-400 max-w-xl mx-auto mb-6">
            We customize bespoke photo, cinema, drone, and live broadcast teams tailored to your destination, itinerary, and guest count.
          </p>
          <LuxuryButton
            onClick={() => onOpenBooking()}
            size="md"
            showArrow={true}
          >
            Request Custom Proposal
          </LuxuryButton>
        </div>

      </div>

      {/* Detail Modal */}
      <ServiceModal
        service={selectedService}
        onClose={() => setSelectedService(null)}
        onBookService={(title) => onOpenBooking(title)}
      />
    </section>
  );
};
