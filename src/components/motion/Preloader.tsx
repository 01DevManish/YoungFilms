import React, { useEffect, useState } from 'react';
import { animate, motion } from 'motion/react';

interface PreloaderProps {
  onReveal: () => void; // curtain starts lifting (start hero animations)
  onDone: () => void;   // curtain gone (unmount)
}

/** Count-up curtain shown once per session. */
export const Preloader: React.FC<PreloaderProps> = ({ onReveal, onDone }) => {
  const [count, setCount] = useState(0);
  const [exit, setExit] = useState(false);

  useEffect(() => {
    const prev = document.documentElement.style.overflow;
    document.documentElement.style.overflow = 'hidden';
    const controls = animate(0, 100, {
      duration: 1.9,
      ease: [0.65, 0, 0.35, 1],
      onUpdate: (v) => setCount(Math.round(v)),
      onComplete: () => {
        setExit(true);
        onReveal();
      },
    });
    return () => {
      controls.stop();
      document.documentElement.style.overflow = prev;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <motion.div
      aria-hidden
      className="fixed inset-0 z-[200] bg-[#050507] flex flex-col items-center justify-center"
      initial={{ y: 0 }}
      animate={{ y: exit ? '-100%' : 0 }}
      transition={{ duration: 1, ease: [0.76, 0, 0.24, 1], delay: exit ? 0.15 : 0 }}
      onAnimationComplete={() => exit && onDone()}
    >
      <motion.p
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: exit ? 0 : 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="text-[11px] sm:text-xs uppercase tracking-[0.45em] text-[#dfb76c] mb-6"
      >
        Youngs Films
      </motion.p>
      <div className="font-cormorant font-semibold gold-gradient-text text-[28vw] sm:text-[18vw] lg:text-[14vw] leading-none tabular-nums">
        {count}
      </div>
      <div className="mt-8 h-px w-48 sm:w-72 bg-zinc-800 overflow-hidden">
        <div className="h-full bg-[#dfb76c]" style={{ width: `${count}%` }} />
      </div>
    </motion.div>
  );
};
