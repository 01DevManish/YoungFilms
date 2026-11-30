import React, { useState, useMemo } from 'react';
import { Camera, MapPin, Eye, Filter, Sparkles } from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/config';
import { PortfolioCategory, PortfolioItem } from '../types';
import { LightboxModal } from '../components/LightboxModal';
import { Reveal } from '../components/motion/Reveal';

const categories: PortfolioCategory[] = [
  'All',
  'Weddings',
  'Pre-Weddings',
  'Couple Portraits',
  'Events',
  'Cinematic Films',
];

interface PortfolioProps {
  onOpenBooking: () => void;
}

export const Portfolio: React.FC<PortfolioProps> = ({ onOpenBooking }) => {
  const [activeCategory, setActiveCategory] = useState<PortfolioCategory>('All');
  const [selectedPhotoIndex, setSelectedPhotoIndex] = useState<number | null>(null);

  const filteredItems = useMemo(() => {
    if (activeCategory === 'All') return PORTFOLIO_DATA;
    return PORTFOLIO_DATA.filter((item) => item.category === activeCategory);
  }, [activeCategory]);

  return (
    <section id="portfolio" className="py-16 sm:py-24 lg:py-32 bg-[#0a0a0e] relative overflow-hidden border-t border-zinc-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <Reveal className="text-center max-w-3xl mx-auto mb-12 sm:mb-16">
          <div className="inline-flex items-center gap-2 mb-3">
            <span className="h-[1px] w-6 bg-[#dfb76c]" />
            <span className="text-xs uppercase tracking-[0.25em] text-[#dfb76c] font-semibold">
              Selected Works
            </span>
            <span className="h-[1px] w-6 bg-[#dfb76c]" />
          </div>
          <h2 className="font-cormorant text-4xl sm:text-5xl lg:text-6xl font-semibold text-white tracking-tight mb-4">
            A Gallery of Timeless Emotions
          </h2>
          <p className="text-sm sm:text-base text-zinc-400 font-light max-w-2xl mx-auto">
            Step inside our curated visual archives—celebrating royal traditions, unscripted tears, joyful laughter, and bespoke love stories across India and beyond.
          </p>
        </Reveal>

        {/* Category Filter Pills */}
        <div className="flex items-center justify-start sm:justify-center overflow-x-auto pb-4 sm:pb-0 gap-2 sm:gap-3 mb-12 scrollbar-none">
          {categories.map((cat) => {
            const isActive = activeCategory === cat;
            return (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                type="button"
                id={`filter-btn-${cat.toLowerCase().replace(/\s+/g, '-')}`}
                className={`whitespace-nowrap px-5 py-2.5 rounded-full text-xs font-semibold uppercase tracking-wider transition-all duration-300 ${
                  isActive
                    ? 'bg-[#dfb76c] text-black shadow-lg shadow-[#dfb76c]/20 scale-105'
                    : 'bg-zinc-900/90 text-zinc-400 hover:text-white hover:bg-zinc-800 border border-zinc-800'
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        {/* Gallery Grid (Editorial / Masonry Style) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {filteredItems.map((item, index) => {
            return (
              <Reveal key={item.id} delay={(index % 3) * 0.1} y={50}>
              <div
                onClick={() => setSelectedPhotoIndex(index)}
                id={`portfolio-item-${item.id}`}
                className="group relative rounded-2xl overflow-hidden bg-zinc-900/80 border border-zinc-800/80 hover:border-[#dfb76c]/60 cursor-pointer transition-all duration-500 shadow-xl"
              >
                {/* Image */}
                <div className="relative aspect-[4/5] sm:aspect-[3/4] w-full overflow-hidden">
                  <img
                    src={item.imageUrl}
                    alt={`${item.title} - ${item.subtitle}`}
                    className="w-full h-full object-cover group-hover:scale-108 transition-transform duration-700 brightness-95 group-hover:brightness-105"
                    loading="lazy"
                    referrerPolicy="no-referrer"
                  />
                  {/* Subtle Gradient Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent opacity-80 group-hover:opacity-95 transition-opacity duration-300" />
                </div>

                {/* Top Badge */}
                <div className="absolute top-4 left-4 z-10">
                  <span className="px-3 py-1 rounded-full text-[10px] font-semibold uppercase tracking-wider bg-black/60 backdrop-blur-md text-[#dfb76c] border border-[#dfb76c]/30">
                    {item.category}
                  </span>
                </div>

                {/* Quick View Icon */}
                <div className="absolute top-4 right-4 z-10 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <div className="w-9 h-9 rounded-full bg-black/70 backdrop-blur-md border border-[#dfb76c]/50 flex items-center justify-center text-[#dfb76c]">
                    <Eye className="w-4 h-4" />
                  </div>
                </div>

                {/* Bottom Content Card */}
                <div className="absolute bottom-0 left-0 right-0 p-6 z-10 transform translate-y-2 group-hover:translate-y-0 transition-transform duration-300">
                  <span className="text-xs uppercase tracking-widest text-[#dfb76c] font-medium block mb-1">
                    {item.subtitle}
                  </span>
                  <h3 className="font-cormorant text-2xl font-bold text-white mb-2 leading-tight">
                    {item.title}
                  </h3>
                  
                  <div className="flex items-center gap-1.5 text-xs text-zinc-300 mb-3">
                    <MapPin className="w-3.5 h-3.5 text-[#dfb76c] shrink-0" />
                    <span className="truncate">{item.location}</span>
                  </div>

                  {/* Tags Pill Row */}
                  <div className="flex flex-wrap gap-1.5 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    {item.tags.slice(0, 3).map((tag, tIdx) => (
                      <span
                        key={tIdx}
                        className="text-[10px] px-2 py-0.5 rounded bg-zinc-800/80 text-zinc-300 border border-zinc-700"
                      >
                        #{tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
              </Reveal>
            );
          })}
        </div>

        {/* Bottom CTA for Full Archive */}
        <div className="text-center mt-16">
          <p className="text-xs uppercase tracking-widest text-zinc-400 mb-4">
            Impressed by our visual style?
          </p>
          <button
            onClick={() => onOpenBooking()}
            type="button"
            className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full text-xs font-semibold uppercase tracking-widest text-black bg-[#dfb76c] hover:bg-[#eac47f] transition-all shadow-xl shadow-[#dfb76c]/15 active:scale-95"
          >
            <span>Commission Youngs Films</span>
          </button>
        </div>

      </div>

      {/* Lightbox Modal */}
      <LightboxModal
        items={filteredItems}
        currentIndex={selectedPhotoIndex}
        onClose={() => setSelectedPhotoIndex(null)}
        onNavigate={(idx) => setSelectedPhotoIndex(idx)}
        onOpenBooking={onOpenBooking}
      />
    </section>
  );
};
