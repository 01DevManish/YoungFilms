import React, { useState, useRef, useEffect } from 'react';
import { X, Play, Pause, Volume2, VolumeX, Maximize2, MapPin, Calendar, Film, MessageCircle } from 'lucide-react';
import { FilmItem } from '../types';
import { STUDIO_CONFIG } from '../data/config';

interface VideoModalProps {
  film: FilmItem | null;
  onClose: () => void;
  onOpenBooking: () => void;
}

export const VideoModal: React.FC<VideoModalProps> = ({ film, onClose, onOpenBooking }) => {
  const [isPlaying, setIsPlaying] = useState(true);
  const [isMuted, setIsMuted] = useState(false);
  const [progress, setProgress] = useState(0);
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    if (film && videoRef.current) {
      videoRef.current.play().catch(() => {
        // Autoplay policy fallback: mute and play
        if (videoRef.current) {
          videoRef.current.muted = true;
          setIsMuted(true);
          videoRef.current.play().catch(() => setIsPlaying(false));
        }
      });
    }
  }, [film]);

  if (!film) return null;

  const togglePlay = () => {
    if (!videoRef.current) return;
    if (isPlaying) {
      videoRef.current.pause();
      setIsPlaying(false);
    } else {
      videoRef.current.play();
      setIsPlaying(true);
    }
  };

  const toggleMute = () => {
    if (!videoRef.current) return;
    videoRef.current.muted = !isMuted;
    setIsMuted(!isMuted);
  };

  const handleTimeUpdate = () => {
    if (!videoRef.current) return;
    const current = videoRef.current.currentTime;
    const duration = videoRef.current.duration || 1;
    setProgress((current / duration) * 100);
  };

  const handleWhatsAppFilm = () => {
    const text = encodeURIComponent(
      `Hi Youngs Films! I watched your wedding film "${film.title}" (${film.couple}) and loved the cinematic style. We want something similar for our celebration!`
    );
    window.open(`https://wa.me/${STUDIO_CONFIG.contact.whatsappNumber}?text=${text}`, '_blank');
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/95 backdrop-blur-xl transition-all"
      id="video-player-modal"
    >
      {/* Background close overlay */}
      <div className="fixed inset-0" onClick={onClose} />

      {/* Main Video Modal Frame */}
      <div className="relative w-full max-w-5xl bg-[#0e0e13] border border-zinc-700/80 rounded-2xl overflow-hidden shadow-2xl z-10 my-auto flex flex-col">
        
        {/* Top Header */}
        <div className="p-4 sm:p-5 flex items-center justify-between border-b border-zinc-800 bg-[#09090c]">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-full bg-[#dfb76c]/20 text-[#dfb76c] flex items-center justify-center">
              <Film className="w-4 h-4" />
            </div>
            <div>
              <h3 className="font-cormorant text-lg sm:text-xl font-bold text-white leading-tight">
                {film.title}
              </h3>
              <p className="text-xs text-zinc-400">
                {film.couple} • {film.location}
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-full bg-zinc-800 hover:bg-zinc-700 text-zinc-300 hover:text-white border border-zinc-700 transition-colors"
            aria-label="Close Video Player"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Video Player Display */}
        <div className="relative aspect-video w-full bg-black flex items-center justify-center group">
          {film.videoUrl ? (
            <video
              ref={videoRef}
              src={film.videoUrl}
              poster={film.thumbnailUrl}
              onTimeUpdate={handleTimeUpdate}
              onEnded={() => setIsPlaying(false)}
              playsInline
              className="w-full h-full object-cover"
            />
          ) : (
            <div className="relative w-full h-full">
              <img
                src={film.thumbnailUrl}
                alt={film.title}
                className="w-full h-full object-cover opacity-60"
              />
              <div className="absolute inset-0 flex items-center justify-center">
                <span className="text-sm text-zinc-300 font-serif italic">
                  Cinema reel stream ready
                </span>
              </div>
            </div>
          )}

          {/* Custom Minimal Video Overlay Controls */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex flex-col justify-end p-4 sm:p-6">
            {/* Progress Bar */}
            <div className="w-full h-1.5 bg-zinc-800 rounded-full mb-4 overflow-hidden">
              <div
                className="h-full bg-[#dfb76c] rounded-full transition-all duration-100"
                style={{ width: `${progress}%` }}
              />
            </div>

            {/* Bottom Controls Row */}
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <button
                  onClick={togglePlay}
                  type="button"
                  className="p-2.5 rounded-full bg-white/20 hover:bg-white/30 text-white backdrop-blur-md transition-colors"
                >
                  {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4 fill-current ml-0.5" />}
                </button>

                <button
                  onClick={toggleMute}
                  type="button"
                  className="p-2.5 rounded-full bg-white/20 hover:bg-white/30 text-white backdrop-blur-md transition-colors"
                >
                  {isMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
                </button>

                <span className="text-xs font-mono text-zinc-300">
                  {film.duration} [4K UHD Master]
                </span>
              </div>

              <div className="flex items-center gap-2">
                <span className="px-2.5 py-1 rounded bg-black/60 border border-[#dfb76c]/40 text-[#dfb76c] text-[10px] uppercase tracking-wider font-semibold">
                  Youngs Cinema Master
                </span>
              </div>
            </div>
          </div>

          {/* Central Play Button Overlay when Paused */}
          {!isPlaying && (
            <button
              onClick={togglePlay}
              className="absolute z-20 w-16 h-16 rounded-full bg-[#dfb76c] text-black flex items-center justify-center shadow-2xl hover:scale-110 transition-transform"
            >
              <Play className="w-7 h-7 fill-current ml-1" />
            </button>
          )}
        </div>

        {/* Film Story Breakdown & Highlights */}
        <div className="p-6 sm:p-8 bg-[#0f0f15] border-t border-zinc-800 space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <span className="text-[11px] uppercase tracking-widest text-[#dfb76c] font-semibold block mb-1">
                The Narrative Journey
              </span>
              <p className="text-xs sm:text-sm text-zinc-300 font-light leading-relaxed max-w-2xl">
                {film.summary}
              </p>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <button
                onClick={handleWhatsAppFilm}
                type="button"
                className="px-4 py-2.5 rounded-full text-xs font-semibold text-zinc-200 bg-zinc-900 hover:bg-zinc-800 border border-zinc-700 hover:border-[#25D366] flex items-center gap-2 transition-colors"
              >
                <MessageCircle className="w-4 h-4 text-[#25D366]" />
                <span>Inquire Video Style</span>
              </button>

              <button
                onClick={() => {
                  onClose();
                  onOpenBooking();
                }}
                type="button"
                className="px-5 py-2.5 rounded-full text-xs font-semibold uppercase tracking-wider text-black bg-[#dfb76c] hover:bg-[#eac47f] transition-colors"
              >
                Book Dates
              </button>
            </div>
          </div>

          {/* Highlights Tag Pill */}
          <div className="pt-3 border-t border-zinc-800/80 flex flex-wrap items-center gap-2">
            <span className="text-[11px] text-zinc-400 font-medium mr-1">Film Highlights:</span>
            {film.highlights.map((h, idx) => (
              <span
                key={idx}
                className="text-[10px] px-2.5 py-1 rounded-full bg-zinc-900 border border-zinc-700 text-zinc-300 font-medium"
              >
                {h}
              </span>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
};
