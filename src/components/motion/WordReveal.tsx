import React from 'react';
import { motion } from 'motion/react';

interface WordRevealProps {
  text: string;
  className?: string;
  delay?: number;
  stagger?: number;
  /** Trigger on scroll (true) or immediately on mount (false, for hero). */
  onScroll?: boolean;
}

/** Each word slides up out of a mask, like OMK's headline reveals. */
export const WordReveal: React.FC<WordRevealProps> = ({
  text,
  className = '',
  delay = 0,
  stagger = 0.08,
  onScroll = false,
}) => {
  const trigger = onScroll
    ? { whileInView: 'show', viewport: { once: true, amount: 0.6 } }
    : { animate: 'show' };

  return (
    <motion.span
      className={`inline-block ${className}`}
      initial="hidden"
      aria-label={text}
      variants={{ hidden: {}, show: { transition: { staggerChildren: stagger, delayChildren: delay } } }}
      {...trigger}
    >
      {text.split(' ').map((word, i) => (
        <span key={i} aria-hidden className="inline-block overflow-hidden align-bottom pb-[0.12em] -mb-[0.12em] pr-[0.08em] -mr-[0.08em]">
          <motion.span
            className="inline-block"
            variants={{
              hidden: { y: '115%', rotate: 4 },
              show: { y: '0%', rotate: 0, transition: { duration: 1, ease: [0.22, 1, 0.36, 1] } },
            }}
          >
            {word}
            {i < text.split(' ').length - 1 ? '\u00A0' : ''}
          </motion.span>
        </span>
      ))}
    </motion.span>
  );
};
