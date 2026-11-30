import React from 'react';
import { MessageSquare, CalendarCheck, Camera, Sparkles, CheckCircle } from 'lucide-react';
import { PROCESS_STEPS } from '../data/config';
import { Reveal } from '../components/motion/Reveal';

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  MessageSquare,
  CalendarCheck,
  Camera,
  Sparkles,
};

interface ProcessProps {
  onOpenBooking: () => void;
}

export const Process: React.FC<ProcessProps> = ({ onOpenBooking }) => {
  return (
    <section id="process" className="py-16 sm:py-24 lg:py-32 bg-[#08080a] relative overflow-hidden">
      {/* Background ambient lighting */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-96 h-96 bg-[#dfb76c]/5 blur-[200px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <Reveal className="text-center max-w-3xl mx-auto mb-20 sm:mb-24">
          <div className="inline-flex items-center gap-2 mb-3">
            <span className="h-[1px] w-6 bg-[#dfb76c]" />
            <span className="text-xs uppercase tracking-[0.25em] text-[#dfb76c] font-semibold">
              The Journey
            </span>
            <span className="h-[1px] w-6 bg-[#dfb76c]" />
          </div>
          <h2 className="font-cormorant text-4xl sm:text-5xl lg:text-6xl font-semibold text-white tracking-tight mb-4">
            How We Immortalize Your Day
          </h2>
          <p className="text-sm sm:text-base text-zinc-400 font-light max-w-2xl mx-auto">
            From our initial intimate conversation to the delivery of your signature 4K cinema master and heirloom albums, our process is seamless and stress-free.
          </p>
        </Reveal>

        {/* 4-Step Process Timeline */}
        <div className="relative">
          {/* Connecting Line (Desktop) */}
          <div className="hidden lg:block absolute top-1/2 left-12 right-12 h-[1px] bg-gradient-to-r from-transparent via-[#dfb76c]/40 to-transparent -translate-y-12 z-0" />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 relative z-10">
            {PROCESS_STEPS.map((step, idx) => {
              const Icon = iconMap[step.iconName] || Sparkles;
              return (
                <Reveal key={step.stepNumber} delay={(idx % 4) * 0.12} className="h-full">
                <div
                  id={`process-step-${idx + 1}`}
                  className="h-full relative p-7 rounded-2xl bg-[#0e0e14] border border-zinc-800 hover:border-[#dfb76c]/60 transition-all duration-300 flex flex-col justify-between group hover:-translate-y-1.5 shadow-xl"
                >
                  {/* Top Step Badge & Icon */}
                  <div>
                    <div className="flex items-center justify-between mb-6">
                      <span className="font-cormorant text-4xl font-bold text-zinc-600 group-hover:text-[#dfb76c] transition-colors">
                        {step.stepNumber}
                      </span>
                      <div className="w-12 h-12 rounded-xl bg-zinc-900 border border-zinc-800 group-hover:border-[#dfb76c] text-[#dfb76c] flex items-center justify-center transition-all duration-300 group-hover:scale-110">
                        <Icon className="w-5 h-5" />
                      </div>
                    </div>

                    <span className="text-[11px] uppercase tracking-widest text-[#dfb76c] font-semibold block mb-1">
                      {step.title}
                    </span>
                    <h3 className="font-cormorant text-2xl font-bold text-white mb-3">
                      {step.headline}
                    </h3>
                    <p className="text-xs sm:text-sm text-zinc-400 font-light leading-relaxed mb-6">
                      {step.description}
                    </p>
                  </div>

                  {/* Deliverable Footnote */}
                  <div className="pt-4 border-t border-zinc-800/80">
                    <span className="text-[10px] uppercase tracking-wider text-zinc-500 font-medium block mb-1">
                      Deliverable Outcome
                    </span>
                    <div className="flex items-center gap-1.5 text-xs text-zinc-300 font-medium">
                      <CheckCircle className="w-3.5 h-3.5 text-[#dfb76c] shrink-0" />
                      <span className="leading-tight">{step.deliverable}</span>
                    </div>
                  </div>
                </div>
                </Reveal>
              );
            })}
          </div>
        </div>

        {/* Bottom Booking Trigger */}
        <div className="text-center mt-16">
          <button
            onClick={() => onOpenBooking()}
            type="button"
            className="px-8 py-3.5 rounded-full text-xs font-semibold uppercase tracking-widest text-black bg-[#dfb76c] hover:bg-[#eac47f] transition-all shadow-xl shadow-[#dfb76c]/20"
          >
            Start Step 01 — Schedule A Call
          </button>
        </div>

      </div>
    </section>
  );
};
