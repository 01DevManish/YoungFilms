import React, { useEffect, useRef } from 'react';
import { animate, useInView } from 'motion/react';

interface CounterProps {
  /** e.g. "500+", "5+ Years", "100%" — the leading number is animated. */
  value: string;
  className?: string;
  duration?: number;
}

/** Numbers roll up from 0 when scrolled into view. */
export const Counter: React.FC<CounterProps> = ({ value, className, duration = 2.2 }) => {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.6 });
  const match = value.match(/^(\d+)(.*)$/);

  useEffect(() => {
    if (!inView || !match || !ref.current) return;
    const target = parseInt(match[1], 10);
    const suffix = match[2];
    const controls = animate(0, target, {
      duration,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (v) => {
        if (ref.current) ref.current.textContent = `${Math.round(v)}${suffix}`;
      },
    });
    return () => controls.stop();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [inView]);

  // Initial render shows "0" + suffix so there is no flash of the final value.
  return (
    <span ref={ref} className={className}>
      {match ? `0${match[2]}` : value}
    </span>
  );
};
