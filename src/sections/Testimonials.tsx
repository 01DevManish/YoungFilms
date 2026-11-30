import React, { useState, useEffect, useCallback } from 'react';
import { Star, ChevronLeft, ChevronRight, Quote, Heart, MapPin, Calendar, Sparkles } from 'lucide-react';
import { TESTIMONIALS_DATA } from '../data/config';
import { Reveal } from '../components/motion/Reveal';

export const Testimonials: React.FC = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAutoplay, setIsAutoplay] = useState(true);

  const nextSlide = useCallback(() => {
    setCurrentIndex((prev) => (prev === TESTIMONIALS_DATA.length - 1 ? 0 : prev + 1));
  }, []);

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev === 0 ? TESTIMONIALS_DATA.length - 1 : prev - 1));
  };

  useEffect(() => {
    if (!isAutoplay) return;
    const interval = setInterval(() => {
      nextSlide();
    }, 6500);
    return () => clearInterval(interval);
  }, [isAutoplay, nextSlide]);

  const current = TESTIMONIALS_DATA[currentIndex];

  return (
    <section id="testimonials" className="theme-light py-16 sm:py-24 lg:py-32 bg-[#0a0a0e] relative overflow-hidden border-t border-zinc-900">
      {/* Background Ambience */}
      <div className="absolute top-1/2 left-1/4 w-80 h-80 bg-[#dfb76c]/5 blur-[160px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <Reveal className="text-center max-w-3xl mx-auto mb-16 sm:mb-20">
          <div className="inline-flex items-center gap-2 mb-3">
            <span className="h-[1px] w-6 bg-[#dfb76c]" />
            <span className="text-xs uppercase tracking-[0.25em] text-[#dfb76c] font-semibold">
              Words of Love
            </span>
            <span className="h-[1px] w-6 bg-[#dfb76c]" />
          </div>
          <h2 className="font-cormorant text-4xl sm:text-5xl lg:text-6xl font-semibold text-white tracking-tight mb-4">
            Cherished By Our Couples & Families
          </h2>
          <p className="text-sm sm:text-base text-zinc-400 font-light max-w-2xl mx-auto">
            Real stories from intimate desert palaces, golden beaches, and grand heritage celebrations.
          </p>
          <span className="inline-block text-[11px] text-zinc-500 uppercase tracking-widest mt-2">
            [Sample Client Reflections & Reviews]
          </span>
        </Reveal>

        {/* Testimonial Showcase Card */}
        <div className="max-w-4xl mx-auto relative">
          <div
            onMouseEnter={() => setIsAutoplay(false)}
            onMouseLeave={() => setIsAutoplay(true)}
            className="p-8 sm:p-12 lg:p-14 rounded-3xl bg-[#0f0f15] border border-zinc-800 relative shadow-2xl transition-all duration-500"
          >
            {/* Quote Icon watermark */}
            <Quote className="absolute top-8 right-8 sm:top-12 sm:right-12 w-16 h-16 sm:w-20 sm:h-20 text-[#dfb76c]/10 pointer-events-none" />

            {/* Stars Row */}
            <div className="flex items-center gap-1.5 mb-6">
              {[...Array(current.rating)].map((_, i) => (
                <Star key={i} className="w-4 h-4 sm:w-5 sm:h-5 fill-[#dfb76c] text-[#dfb76c]" />
              ))}
            </div>

            {/* Highlight Title */}
            <h3 className="font-cormorant text-2xl sm:text-3xl lg:text-4xl font-semibold text-white mb-6 leading-tight">
              "{current.highlightText}"
            </h3>

            {/* Testimonial Quote */}
            <p className="text-sm sm:text-base lg:text-lg text-zinc-300 font-light leading-relaxed mb-10">
              {current.quote}
            </p>

            {/* Client Profile Footer */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-8 border-t border-zinc-800/80">
              <div className="flex items-center gap-4">
                {current.avatarUrl && (
                  <img
                    src={current.avatarUrl}
                    alt={current.clientNames}
                    className="w-12 h-12 rounded-full object-cover border-2 border-[#dfb76c]/50 shrink-0"
                    loading="lazy"
                    referrerPolicy="no-referrer"
                  />
                )}
                <div>
                  <h4 className="font-cormorant text-xl font-bold text-white leading-tight">
                    {current.clientNames}
                  </h4>
                  <div className="flex items-center gap-2 text-xs text-zinc-400 mt-0.5">
                    <span className="text-[#dfb76c] font-medium">{current.eventType}</span>
                    <span>•</span>
                    <span className="flex items-center gap-1">
                      <MapPin className="w-3 h-3 text-zinc-500" />
                      {current.location}
                    </span>
                  </div>
                </div>
              </div>

              {/* Navigation Controls */}
              <div className="flex items-center gap-2 self-end sm:self-center">
                <button
                  onClick={prevSlide}
                  className="p-3 rounded-full bg-zinc-900 border border-zinc-700 text-zinc-300 hover:text-white hover:border-[#dfb76c] transition-colors"
                  aria-label="Previous Testimonial"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                  onClick={nextSlide}
                  className="p-3 rounded-full bg-zinc-900 border border-zinc-700 text-zinc-300 hover:text-white hover:border-[#dfb76c] transition-colors"
                  aria-label="Next Testimonial"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>

          </div>

          {/* Dots Pagination */}
          <div className="flex items-center justify-center gap-2 mt-8">
            {TESTIMONIALS_DATA.map((_, idx) => (
              <button
                key={idx}
                onClick={() => setCurrentIndex(idx)}
                aria-label={`Go to testimonial ${idx + 1}`}
                className={`h-2 rounded-full transition-all duration-300 ${
                  currentIndex === idx
                    ? 'w-8 bg-[#dfb76c]'
                    : 'w-2 bg-zinc-700 hover:bg-zinc-500'
                }`}
              />
            ))}
          </div>

        </div>

      </div>
    </section>
  );
};
