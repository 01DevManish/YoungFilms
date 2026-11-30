import React from 'react';
import { motion, useScroll, useSpring } from 'motion/react';

/** Thin gold progress bar pinned to the top of the viewport. */
export const ScrollProgress: React.FC = () => {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 28, mass: 0.3 });
  return (
    <motion.div
      aria-hidden
      className="fixed top-0 left-0 right-0 h-[2px] z-[60] origin-left bg-gradient-to-r from-[#c49746] via-[#fce9b8] to-[#dfb76c]"
      style={{ scaleX }}
    />
  );
};
