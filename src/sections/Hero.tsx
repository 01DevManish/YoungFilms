import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { Play, ChevronDown, Sparkles } from 'lucide-react';
import { STUDIO_CONFIG } from '../data/config';
import { LuxuryButton } from '../components/LuxuryButton';
import { YoungFilmsLogo } from '../components/YoungFilmsLogo';
import { WordReveal } from '../components/motion/WordReveal';
import { Counter } from '../components/motion/Counter';
import { scrollToElement } from '../components/motion/smoothScroll';

interface HeroProps {
  onOpenBooking: () => void;
  onOpenVideoModal?: (filmId?: string) => void;
}

export const Hero: React.FC<HeroProps> = ({ onOpenBooking, onOpenVideoModal }) => {
  const scrollToPortfolio = (e: React.MouseEvent) => {
    e.preventDefault();
    scrollToElement(document.getElementById('portfolio'));
  };

  const scrollToAbout = () => {
    scrollToElement(document.getElementById('about'));
  };

  // Parallax: background drifts slower than the page, content fades as you leave the hero
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ['start start', 'end start'] });
  const bgY = useTransform(scrollYProgress, [0, 1], ['0%', '25%']);
  const contentY = useTransform(scrollYProgress, [0, 1], ['0%', '-12%']);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.7], [1, 0]);

  const ease = [0.22, 1, 0.36, 1] as const;

  return (
    <section
      ref={sectionRef}
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden bg-[#08080a]"
    >
      {/* Background Cinematic Visual with Subtle Zoom Effect */}
      <motion.div style={{ y: bgY }} className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=2000&q=90"
          alt="Youngs Films Luxury Wedding Cinematography"
          className="w-full h-full object-cover object-center animate-kenburns opacity-40 md:opacity-50"
          referrerPolicy="no-referrer"
          fetchPriority="high"
        />
        {/* Layered Gradient Overlays for Cinematic Atmosphere */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#08080a] via-[#08080a]/60 to-[#08080a]/80" />
        <div className="absolute inset-0 bg-radial from-transparent via-[#08080a]/40 to-[#08080a]" />
        {/* Subtle Warm Amber Atmospheric Glow */}
        <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[350px] bg-[#dfb76c]/10 blur-[130px] rounded-full pointer-events-none" />
      </motion.div>

      {/* Hero Content */}
      <motion.div style={{ y: contentY, opacity: contentOpacity }} className="relative z-10 max-w-[1500px] mx-auto px-4 sm:px-6 lg:px-8 text-center pt-32 pb-20 flex flex-col items-center">
        
        {/* Emblem Focus Header Tag */}
        <motion.div
          initial={{ opacity: 0, y: -16, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.9, ease, delay: 0.2 }}
          className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-black/70 border border-[#dfb76c]/40 backdrop-blur-md mb-8 shadow-xl"
        >
          <YoungFilmsLogo variant="icon-only" size="sm" className="w-5 h-5 -my-1" />
          <span className="h-3 w-[1px] bg-[#dfb76c]/40" />
          <span className="text-[11px] sm:text-xs uppercase tracking-[0.25em] text-[#fce9b8] font-medium">
            {STUDIO_CONFIG.heroHighlight}
          </span>
        </motion.div>

        {/* Main Headline */}
        <h1 className="font-cormorant text-[12.5vw] sm:text-[12vw] lg:text-[11vw] xl:text-[10.5rem] font-semibold uppercase tracking-tighter text-white leading-[0.88] mb-8 drop-shadow-2xl">
          <span className="block"><WordReveal text="We Capture" delay={0.45} /></span>
          <span className="block"><WordReveal text="Your Story." delay={0.85} className="italic font-light gold-gradient-text whitespace-nowrap" /></span>
        </h1>

        {/* Subheading */}
        <motion.p
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease, delay: 1.2 }}
          className="max-w-2xl text-base sm:text-lg md:text-xl text-zinc-300 font-light leading-relaxed mb-12"
        >
          {STUDIO_CONFIG.subheading}
        </motion.p>

        {/* Action Buttons with Best-in-Class PC & Mobile CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease, delay: 1.4 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-5 w-full sm:w-auto"
        >
          {/* Main "Book Your Date" Luxury Button */}
          <LuxuryButton
            id="hero-book-date-btn"
            onClick={() => onOpenBooking()}
            size="hero"
            showArrow={true}
          >
            Book Your Date
          </LuxuryButton>

          {/* Secondary "View Our Work" Button */}
          <a
            href="#portfolio"
            onClick={scrollToPortfolio}
            id="hero-view-work-btn"
            className="w-full sm:w-auto px-8 sm:px-9 py-4 sm:py-4.5 rounded-full text-xs sm:text-sm font-bold uppercase tracking-[0.18em] text-zinc-200 bg-[#0e0e14]/90 hover:bg-[#15151f] border border-zinc-700 hover:border-[#dfb76c]/80 hover:text-[#dfb76c] active:scale-[0.97] transition-all duration-300 backdrop-blur-md shadow-xl flex items-center justify-center gap-2.5"
          >
            <span>View Our Work</span>
          </a>

          {/* Video Showreel Trigger */}
          {onOpenVideoModal && (
            <button
              onClick={() => onOpenVideoModal('film-1')}
              id="hero-watch-reel-btn"
              type="button"
              className="w-full sm:w-auto px-6 py-4 rounded-full text-xs sm:text-sm font-semibold uppercase tracking-widest text-[#dfb76c] hover:text-white hover:bg-zinc-900/60 border border-transparent hover:border-zinc-800 transition-all flex items-center justify-center gap-2.5 cursor-pointer group"
            >
              <div className="w-8 h-8 rounded-full bg-[#dfb76c]/20 group-hover:bg-[#dfb76c] flex items-center justify-center transition-colors">
                <Play className="w-3.5 h-3.5 fill-current ml-0.5 text-[#dfb76c] group-hover:text-black transition-colors" />
              </div>
              <span className="whitespace-nowrap">Watch Showreel</span>
            </button>
          )}
        </motion.div>

        {/* Quick Highlights Strip */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease, delay: 1.65 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-8 mt-16 pt-10 border-t border-white/10 w-full max-w-4xl text-center"
        >
          {STUDIO_CONFIG.stats.map((stat, idx) => (
            <div key={idx} className="flex flex-col items-center">
              <span className="font-cormorant text-2xl sm:text-3xl lg:text-4xl font-bold text-[#dfb76c]">
                <Counter value={stat.value} />
              </span>
              <span className="text-xs uppercase tracking-wider text-zinc-300 mt-1 font-medium">
                {stat.label}
              </span>
              <span className="text-[10px] text-zinc-500 hidden sm:block mt-0.5">
                {stat.sublabel}
              </span>
            </div>
          ))}
        </motion.div>
      </motion.div>

      {/* Elegant Scroll-Down Indicator */}
      <button
        onClick={scrollToAbout}
        aria-label="Scroll down to About section"
        className="absolute bottom-6 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-2 text-zinc-400 hover:text-[#dfb76c] transition-colors group cursor-pointer"
      >
        <span className="text-[10px] uppercase tracking-[0.25em] text-zinc-500 group-hover:text-zinc-300">
          Scroll Down
        </span>
        <div className="w-5 h-8 rounded-full border border-zinc-700 group-hover:border-[#dfb76c] flex items-start justify-center p-1 transition-colors">
          <div className="w-1 h-2 bg-[#dfb76c] rounded-full animate-bounce" />
        </div>
        <ChevronDown className="w-4 h-4 -mt-1 group-hover:translate-y-0.5 transition-transform" />
      </button>
    </section>
  );
};
