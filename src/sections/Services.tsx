import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion, useMotionValue, useSpring } from 'motion/react';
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
  ArrowUpRight,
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
  const [hovered, setHovered] = useState<ServiceItem | null>(null);

  // Photo preview that follows the cursor over the list (desktop only)
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const px = useSpring(mx, { stiffness: 220, damping: 26 });
  const py = useSpring(my, { stiffness: 220, damping: 26 });
  useEffect(() => {
    const move = (e: MouseEvent) => { mx.set(e.clientX + 28); my.set(e.clientY - 150); };
    window.addEventListener('mousemove', move, { passive: true });
    return () => window.removeEventListener('mousemove', move);
  }, [mx, my]);

  return (
    <section id="services" className="py-16 sm:py-24 lg:py-32 bg-[#08080a] relative overflow-hidden">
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

        {/* Services list: big type rows, gold sweep on hover, photo follows cursor */}
        <div className="border-t border-zinc-800" onMouseLeave={() => setHovered(null)}>
          {SERVICES_DATA.map((service, index) => (
            <Reveal key={service.id} delay={Math.min(index, 5) * 0.06} y={30}>
              <button
                type="button"
                id={`service-card-${service.id}`}
                onClick={() => setSelectedService(service)}
                onMouseEnter={() => setHovered(service)}
                className="group relative w-full text-left border-b border-zinc-800 py-6 sm:py-9 px-2 sm:px-6 flex items-center gap-4 sm:gap-8 overflow-hidden cursor-pointer"
              >
                <span className="absolute inset-0 bg-[#dfb76c] origin-bottom scale-y-0 group-hover:scale-y-100 transition-transform duration-500 ease-[cubic-bezier(0.76,0,0.24,1)]" />
                <span className="relative font-mono text-xs sm:text-sm text-[#dfb76c] group-hover:text-black transition-colors duration-300 w-8">
                  {`0${index + 1}`.slice(-2)}
                </span>
                <span className="relative flex-1 font-cormorant text-3xl sm:text-5xl lg:text-6xl font-semibold text-white group-hover:text-black group-hover:translate-x-4 transition-all duration-500">
                  {service.title}
                </span>
                <span className="relative hidden md:block max-w-xs text-sm text-zinc-500 group-hover:text-black/70 transition-colors duration-300 line-clamp-2">
                  {service.shortDescription}
                </span>
                <span className="relative shrink-0 w-10 h-10 sm:w-12 sm:h-12 rounded-full border border-zinc-700 group-hover:border-black group-hover:bg-black text-zinc-400 group-hover:text-[#dfb76c] flex items-center justify-center transition-all duration-300 group-hover:rotate-45">
                  <ArrowUpRight className="w-4 h-4 sm:w-5 sm:h-5" />
                </span>
              </button>
            </Reveal>
          ))}
        </div>

        {/* Floating preview image */}
        <div className="hidden lg:block pointer-events-none fixed top-0 left-0 z-30">
          <motion.div style={{ x: px, y: py }}>
            <AnimatePresence mode="wait">
              {hovered && (
                <motion.img
                  key={hovered.id}
                  src={hovered.imageUrl}
                  alt=""
                  referrerPolicy="no-referrer"
                  initial={{ opacity: 0, scale: 0.85, rotate: -3 }}
                  animate={{ opacity: 1, scale: 1, rotate: 0 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.3 }}
                  className="w-64 h-80 object-cover rounded-2xl shadow-2xl border border-[#dfb76c]/40"
                />
              )}
            </AnimatePresence>
          </motion.div>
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
