import React from 'react';
import { Camera, Film, Sparkles, UserCheck, Check } from 'lucide-react';
import { STUDIO_CONFIG } from '../data/config';
import { LuxuryButton } from '../components/LuxuryButton';
import { Reveal } from '../components/motion/Reveal';

interface AboutProps {
  onOpenBooking: () => void;
}

export const About: React.FC<AboutProps> = ({ onOpenBooking }) => {
  const pillars = [
    {
      icon: Camera,
      title: 'Professional Photography',
      description: 'Mastering natural light, editorial composition, and high-fashion aesthetics for timeless heirloom albums.',
    },
    {
      icon: Film,
      title: 'Cinematic Films',
      description: 'Feature-grade wedding movies scored with emotional soundscapes, vows, and director-cut color grading.',
    },
    {
      icon: Sparkles,
      title: 'Creative Storytelling',
      description: 'Looking beyond staged poses to capture the unspoken glance, sacred tears, and authentic celebration.',
    },
    {
      icon: UserCheck,
      title: 'Personalized Experience',
      description: 'Restricted commissions per season ensuring attentive pre-wedding planning and bespoke bespoke coverage.',
    },
  ];

  return (
    <section id="about" className="theme-light py-16 sm:py-24 lg:py-32 bg-[#0a0a0d] relative overflow-hidden border-t border-zinc-900">
      {/* Background ambient lighting */}
      <div className="absolute top-1/4 -right-40 w-96 h-96 bg-[#dfb76c]/5 blur-[150px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Left Column: Editorial Photo Collage */}
          <Reveal x={-50} y={0} duration={1.1} className="lg:col-span-6 relative">
            <div className="relative z-10 mx-auto max-w-md lg:max-w-none">
              {/* Main Editorial Image */}
              <div className="relative rounded-2xl overflow-hidden border border-zinc-800 shadow-2xl group">
                <img
                  src="https://images.unsplash.com/photo-1583939003579-730e3918a45a?auto=format&fit=crop&w=1200&q=85"
                  alt="Youngs Films Editorial Bridal Portrait"
                  className="w-full h-[460px] sm:h-[540px] object-cover object-center group-hover:scale-105 transition-transform duration-700"
                  loading="lazy"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/20" />
                
                {/* Floating Bottom Badge */}
                <div className="absolute bottom-6 left-6 right-6 p-4 rounded-xl bg-black/70 backdrop-blur-md border border-[#dfb76c]/30">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-[11px] uppercase tracking-widest text-[#dfb76c] font-medium">Bespoke Storytelling</p>
                      <p className="text-sm font-cormorant text-white italic">"Every wedding is a royal chapter waiting to be immortalized."</p>
                    </div>
                    <div className="w-9 h-9 rounded-full bg-[#dfb76c]/20 border border-[#dfb76c] flex items-center justify-center shrink-0 ml-3">
                      <Camera className="w-4 h-4 text-[#dfb76c]" />
                    </div>
                  </div>
                </div>
              </div>

              {/* Secondary Overlapping Accent Card */}
              <div className="hidden sm:block absolute -bottom-8 -right-6 w-56 rounded-xl bg-[#141419] p-4 border border-zinc-700 shadow-2xl z-20">
                <div className="flex items-center gap-3 mb-2">
                  <div className="w-3 h-3 rounded-full bg-[#25D366] animate-ping" />
                  <span className="text-[10px] uppercase tracking-wider text-zinc-400 font-semibold">2026/27 Bookings Open</span>
                </div>
                <p className="text-xs text-zinc-300 font-medium">Accepting select destination & royal weddings worldwide.</p>
              </div>
            </div>

            {/* Decorative Gold Frame Border */}
            <div className="absolute -top-4 -left-4 w-40 h-40 border-t-2 border-l-2 border-[#dfb76c]/40 rounded-tl-3xl pointer-events-none hidden sm:block" />
          </Reveal>

          {/* Right Column: Narrative & 4 Pillars */}
          <Reveal x={50} y={0} duration={1.1} delay={0.15} className="lg:col-span-6 flex flex-col justify-center">
            {/* Section Tag */}
            <div className="inline-flex items-center gap-2 mb-4">
              <span className="h-[1px] w-8 bg-[#dfb76c]" />
              <span className="text-xs uppercase tracking-[0.25em] text-[#dfb76c] font-semibold">
                Our Philosophy
              </span>
            </div>

            {/* Main Section Heading */}
            <h2 className="font-cormorant text-4xl sm:text-5xl lg:text-6xl font-semibold text-white leading-tight mb-6">
              More Than Photographs.{' '}
              <span className="italic gold-gradient-text block">
                We Create Memories.
              </span>
            </h2>

            {/* Narrative Copy */}
            <div className="space-y-4 text-zinc-300 text-sm sm:text-base leading-relaxed font-light mb-8">
              <p>
                At <span className="text-white font-medium">Youngs Films</span>, we believe a wedding is not a sequence of staged poses, but a rich tapestry of genuine emotions, tender family rituals, stolen glances, and euphoric dance.
              </p>
              <p>
                We blend editorial fashion aesthetics with intimate documentary filmmaking. Whether it is the quiet tear in a father’s eyes during the Kanyadaan, the majestic procession of a palace baraat, or an intimate sunset vows exchange on a cliffside, we capture the soul of your story so you can relive it forever.
              </p>
            </div>

            {/* 4 Core Pillars Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 mb-8">
              {pillars.map((pillar, idx) => {
                const Icon = pillar.icon;
                return (
                  <div
                    key={idx}
                    className="p-4 rounded-xl bg-zinc-900/60 border border-zinc-800/80 hover:border-[#dfb76c]/40 transition-colors"
                  >
                    <div className="flex items-center gap-3 mb-2">
                      <div className="w-8 h-8 rounded-lg bg-[#dfb76c]/15 text-[#dfb76c] flex items-center justify-center">
                        <Icon className="w-4 h-4" />
                      </div>
                      <h4 className="text-xs sm:text-sm font-semibold text-white tracking-wide">
                        {pillar.title}
                      </h4>
                    </div>
                    <p className="text-xs text-zinc-400 leading-normal">
                      {pillar.description}
                    </p>
                  </div>
                );
              })}
            </div>

            {/* Director Quote & CTA */}
            <div className="p-5 rounded-xl bg-gradient-to-r from-zinc-900/90 to-zinc-900/40 border-l-2 border-[#dfb76c] mb-8">
              <p className="font-cormorant text-base sm:text-lg italic text-zinc-200 mb-2">
                "{STUDIO_CONFIG.directorQuote.quote}"
              </p>
              <div className="flex items-center justify-between">
                <div>
                  <span className="text-xs font-semibold text-white tracking-wider block">
                    {STUDIO_CONFIG.directorQuote.author}
                  </span>
                  <span className="text-[11px] text-[#dfb76c]">
                    {STUDIO_CONFIG.directorQuote.role}
                  </span>
                </div>
              </div>
            </div>

            {/* CTA Button */}
            <div>
              <LuxuryButton
                onClick={() => onOpenBooking()}
                size="md"
                showArrow={true}
              >
                Plan Your Wedding Story
              </LuxuryButton>
            </div>

          </Reveal>
        </div>
      </div>
    </section>
  );
};
