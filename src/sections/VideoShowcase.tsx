import React, { useState } from 'react';
import { Play, Film, Clock, MapPin, Calendar, Sparkles, ArrowRight } from 'lucide-react';
import { FILMS_DATA } from '../data/config';
import { FilmItem } from '../types';
import { VideoModal } from '../components/VideoModal';

interface VideoShowcaseProps {
  onOpenBooking: () => void;
  selectedFilmId?: string | null;
  onClearSelectedFilmId?: () => void;
}

export const VideoShowcase: React.FC<VideoShowcaseProps> = ({
  onOpenBooking,
  selectedFilmId,
  onClearSelectedFilmId,
}) => {
  const [activeFilm, setActiveFilm] = useState<FilmItem | null>(() => {
    if (selectedFilmId) {
      return FILMS_DATA.find((f) => f.id === selectedFilmId) || null;
    }
    return null;
  });

  React.useEffect(() => {
    if (selectedFilmId) {
      const match = FILMS_DATA.find((f) => f.id === selectedFilmId);
      if (match) {
        setActiveFilm(match);
      }
    }
  }, [selectedFilmId]);

  const handleOpenFilm = (film: FilmItem) => {
    setActiveFilm(film);
  };

  const handleCloseModal = () => {
    setActiveFilm(null);
    if (onClearSelectedFilmId) {
      onClearSelectedFilmId();
    }
  };

  return (
    <section id="films" className="py-16 sm:py-24 lg:py-32 bg-[#08080a] relative overflow-hidden">
      {/* Subtle Background Glow */}
      <div className="absolute bottom-10 right-10 w-96 h-96 bg-[#dfb76c]/5 blur-[180px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 mb-3">
              <span className="h-[1px] w-6 bg-[#dfb76c]" />
              <span className="text-xs uppercase tracking-[0.25em] text-[#dfb76c] font-semibold">
                Cinematic Portfolio
              </span>
            </div>
            <h2 className="font-cormorant text-4xl sm:text-5xl lg:text-6xl font-semibold text-white tracking-tight">
              Stories That Move You.
            </h2>
            <p className="text-sm sm:text-base text-zinc-400 font-light mt-3">
              Every couple has a melody. We capture vows, ambient laughter, sacred chants, and raw tears into feature-length cinematic wedding films.
            </p>
          </div>

          <div className="shrink-0">
            <button
              onClick={() => onOpenBooking()}
              type="button"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full text-xs font-semibold uppercase tracking-widest text-[#dfb76c] hover:text-black hover:bg-[#dfb76c] border border-[#dfb76c]/40 hover:border-[#dfb76c] transition-all"
            >
              <span>Book A Film Commission</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {/* Featured Video Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {FILMS_DATA.map((film, index) => (
            <div
              key={film.id}
              id={`film-card-${film.id}`}
              onClick={() => handleOpenFilm(film)}
              className="group relative rounded-2xl overflow-hidden bg-[#0e0e13] border border-zinc-800 hover:border-[#dfb76c]/60 cursor-pointer transition-all duration-500 shadow-2xl flex flex-col justify-between"
            >
              {/* Media Thumbnail Container */}
              <div className="relative aspect-video w-full overflow-hidden">
                <img
                  src={film.thumbnailUrl}
                  alt={film.title}
                  className="w-full h-full object-cover group-hover:scale-108 transition-transform duration-700 brightness-90 group-hover:brightness-100"
                  loading="lazy"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0e0e13] via-[#0e0e13]/40 to-black/30" />

                {/* Duration Badge */}
                <div className="absolute top-4 left-4 z-10 flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] font-mono font-medium bg-black/70 backdrop-blur-md text-white border border-white/10">
                  <Clock className="w-3 h-3 text-[#dfb76c]" />
                  <span>{film.duration}</span>
                </div>

                {/* 4K Badge */}
                <div className="absolute top-4 right-4 z-10">
                  <span className="px-2.5 py-0.5 rounded text-[10px] font-semibold uppercase tracking-wider bg-[#dfb76c]/20 text-[#dfb76c] border border-[#dfb76c]/40">
                    4K Cinema
                  </span>
                </div>

                {/* Center Animated Play Button */}
                <div className="absolute inset-0 flex items-center justify-center z-10">
                  <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-black/60 backdrop-blur-md border border-[#dfb76c]/50 flex items-center justify-center text-[#dfb76c] group-hover:bg-[#dfb76c] group-hover:text-black group-hover:scale-110 transition-all duration-300 shadow-2xl shadow-[#dfb76c]/30">
                    <Play className="w-6 h-6 sm:w-8 sm:h-8 fill-current ml-1" />
                  </div>
                </div>
              </div>

              {/* Bottom Card Information */}
              <div className="p-6 sm:p-7 relative z-10 -mt-4">
                <div className="flex items-center justify-between gap-2 mb-2">
                  <span className="text-xs uppercase tracking-widest text-[#dfb76c] font-semibold">
                    {film.couple}
                  </span>
                  <span className="text-xs text-zinc-500 font-mono">
                    {film.year}
                  </span>
                </div>

                <h3 className="font-cormorant text-2xl sm:text-3xl font-bold text-white group-hover:text-[#dfb76c] transition-colors mb-2 leading-tight">
                  {film.title}
                </h3>

                <p className="text-xs sm:text-sm text-zinc-400 font-light line-clamp-2 mb-4">
                  {film.summary}
                </p>

                <div className="pt-3 border-t border-zinc-800/80 flex items-center justify-between text-xs text-zinc-400">
                  <div className="flex items-center gap-1.5 truncate">
                    <MapPin className="w-3.5 h-3.5 text-[#dfb76c] shrink-0" />
                    <span className="truncate">{film.location}</span>
                  </div>

                  <span className="text-[#dfb76c] group-hover:text-white font-medium inline-flex items-center gap-1 shrink-0">
                    Watch Film <ArrowRight className="w-3 h-3 group-hover:translate-x-1 transition-transform" />
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>

      {/* Video Lightbox Player Modal */}
      <VideoModal
        film={activeFilm}
        onClose={handleCloseModal}
        onOpenBooking={onOpenBooking}
      />
    </section>
  );
};
