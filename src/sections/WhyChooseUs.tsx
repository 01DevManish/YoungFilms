import React from 'react';
import {
  Sparkles,
  Award,
  Film,
  Heart,
  Sliders,
  Compass,
  UserCheck,
  CheckCircle2,
} from 'lucide-react';
import { STUDIO_CONFIG, WHY_CHOOSE_PILLARS } from '../data/config';
import { Reveal } from '../components/motion/Reveal';
import { Counter } from '../components/motion/Counter';

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  Sparkles,
  Award,
  Film,
  Heart,
  Sliders,
  Compass,
  UserCheck,
  CheckCircle2,
};

export const WhyChooseUs: React.FC = () => {
  return (
    <section id="why-us" className="theme-light py-16 sm:py-24 lg:py-32 bg-[#0a0a0e] relative overflow-hidden border-t border-zinc-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <Reveal className="text-center max-w-3xl mx-auto mb-16 sm:mb-20">
          <div className="inline-flex items-center gap-2 mb-3">
            <span className="h-[1px] w-6 bg-[#dfb76c]" />
            <span className="text-xs uppercase tracking-[0.25em] text-[#dfb76c] font-semibold">
              The Youngs Distinction
            </span>
            <span className="h-[1px] w-6 bg-[#dfb76c]" />
          </div>
          <h2 className="font-cormorant text-4xl sm:text-5xl lg:text-6xl font-semibold text-white tracking-tight mb-4">
            Why Discerning Couples Choose Us
          </h2>
          <p className="text-sm sm:text-base text-zinc-400 font-light max-w-2xl mx-auto">
            We operate not as a commercial vendor, but as dedicated visual artisans committed to capturing your legacy with reverence, cinematic artistry, and discretion.
          </p>
        </Reveal>

        {/* Stats Row */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 mb-20">
          {STUDIO_CONFIG.stats.map((stat, index) => (
            <Reveal key={index} delay={index * 0.1}>
            <div
              className="h-full p-6 rounded-2xl bg-[#0f0f15] border border-zinc-800 hover:border-[#dfb76c]/40 transition-all duration-300 text-center relative group"
            >
              <div className="font-cormorant text-4xl sm:text-5xl lg:text-6xl font-bold gold-gradient-text mb-2">
                <Counter value={stat.value} />
              </div>
              <h4 className="text-xs sm:text-sm font-semibold uppercase tracking-wider text-white mb-1">
                {stat.label}
              </h4>
              <p className="text-xs text-zinc-500 font-light">
                {stat.sublabel}
              </p>
              {/* Subtle bottom line */}
              <div className="w-12 h-[2px] bg-[#dfb76c]/30 mx-auto mt-4 group-hover:w-20 group-hover:bg-[#dfb76c] transition-all duration-300" />
            </div>
            </Reveal>
          ))}
        </div>

        {/* 8 Feature Pillars Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {WHY_CHOOSE_PILLARS.map((pillar, pIdx) => {
            const Icon = iconMap[pillar.iconName] || Sparkles;
            return (
              <Reveal key={pillar.id} delay={(pIdx % 4) * 0.1} className="h-full">
              <div
                id={`pillar-${pillar.id}`}
                className="h-full p-6 rounded-2xl bg-[#0d0d12] border border-zinc-800/80 hover:border-[#dfb76c]/50 transition-all duration-300 flex flex-col justify-between group hover:-translate-y-1 shadow-lg"
              >
                <div>
                  {/* Top Icon & Tag */}
                  <div className="flex items-center justify-between mb-5">
                    <div className="w-11 h-11 rounded-xl bg-[#dfb76c]/15 text-[#dfb76c] flex items-center justify-center group-hover:scale-110 group-hover:bg-[#dfb76c] group-hover:text-black transition-all duration-300">
                      <Icon className="w-5 h-5" />
                    </div>
                    <span className="text-[10px] uppercase font-semibold tracking-wider px-2.5 py-1 rounded-full bg-zinc-900 text-zinc-400 border border-zinc-800">
                      {pillar.tag}
                    </span>
                  </div>

                  {/* Title & Description */}
                  <h3 className="font-cormorant text-2xl font-bold text-white group-hover:text-[#dfb76c] transition-colors mb-2.5">
                    {pillar.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-zinc-400 font-light leading-relaxed">
                    {pillar.description}
                  </p>
                </div>
              </div>
              </Reveal>
            );
          })}
        </div>

      </div>
    </section>
  );
};
