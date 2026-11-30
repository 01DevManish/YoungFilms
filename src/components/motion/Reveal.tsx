import React from 'react';
import { motion } from 'motion/react';

interface RevealProps {
  children: React.ReactNode;
  className?: string;
  id?: string;
  delay?: number;
  y?: number;
  x?: number;
  duration?: number;
}

/** Fade + rise into view once, as the element enters the viewport. */
export const Reveal: React.FC<RevealProps> = ({
  children,
  className,
  id,
  delay = 0,
  y = 40,
  x = 0,
  duration = 0.9,
}) => (
  <motion.div
    id={id}
    className={className}
    initial={{ opacity: 0, y, x }}
    whileInView={{ opacity: 1, y: 0, x: 0 }}
    viewport={{ once: true, amount: 0.15, margin: '0px 0px -60px 0px' }}
    transition={{ duration, delay, ease: [0.22, 1, 0.36, 1] }}
  >
    {children}
  </motion.div>
);
