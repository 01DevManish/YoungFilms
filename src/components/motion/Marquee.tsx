import React from 'react';

interface MarqueeProps {
  items: string[];
  speed?: number; // seconds for one full loop
  reverse?: boolean;
  className?: string;
}

/** Infinite horizontal text ticker; pauses on hover. */
export const Marquee: React.FC<MarqueeProps> = ({ items, speed = 40, reverse = false, className = '' }) => {
  const row = (
    <div className="flex shrink-0 items-center" aria-hidden>
      {items.map((item, i) => (
        <React.Fragment key={i}>
          <span className="px-8 sm:px-12 whitespace-nowrap">{item}</span>
          <span className="text-[#dfb76c] text-2xl sm:text-4xl">✦</span>
        </React.Fragment>
      ))}
    </div>
  );

  return (
    <div className={`group relative flex overflow-hidden select-none ${className}`} role="presentation">
      <div
        className="marquee-track flex shrink-0 group-hover:[animation-play-state:paused]"
        style={{ animationDuration: `${speed}s`, animationDirection: reverse ? 'reverse' : 'normal' }}
      >
        {row}
        {row}
        {row}
        {row}
      </div>
    </div>
  );
};
