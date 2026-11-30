import React from 'react';

interface ImageMarqueeProps {
  images: { src: string; alt: string }[];
  speed?: number;
  reverse?: boolean;
}

/** Infinite horizontal strip of photos (OMK-style client reel). Pauses on hover. */
export const ImageMarquee: React.FC<ImageMarqueeProps> = ({ images, speed = 60, reverse = false }) => {
  const row = (
    <div className="flex shrink-0 gap-4 sm:gap-6 pr-4 sm:pr-6" aria-hidden>
      {images.map((img, i) => (
        <div key={i} className="shrink-0 h-44 sm:h-60 lg:h-72 aspect-[4/5] rounded-2xl overflow-hidden border border-zinc-800 bg-zinc-900">
          <img
            src={img.src}
            alt={img.alt}
            loading="lazy"
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover grayscale hover:grayscale-0 hover:scale-105 transition-all duration-700"
          />
        </div>
      ))}
    </div>
  );
  return (
    <div className="group flex overflow-hidden select-none" role="presentation">
      <div
        className="marquee-track flex shrink-0 group-hover:[animation-play-state:paused]"
        style={{ animationDuration: `${speed}s`, animationDirection: reverse ? 'reverse' : 'normal' }}
      >
        {row}{row}{row}
      </div>
    </div>
  );
};
