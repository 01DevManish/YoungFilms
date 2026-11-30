import type Lenis from 'lenis';

let instance: Lenis | null = null;

export const setLenis = (lenis: Lenis | null) => {
  instance = lenis;
};

/** Smooth-scroll to an element (Lenis if active, native fallback otherwise). */
export const scrollToElement = (target: Element | string | null, offset = 0) => {
  const el = typeof target === 'string' ? document.querySelector(target) : target;
  if (!el) return;
  if (instance) {
    instance.scrollTo(el as HTMLElement, { offset, duration: 1.4 });
  } else {
    el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
};

export const scrollToTop = () => {
  if (instance) instance.scrollTo(0, { duration: 1.6 });
  else window.scrollTo({ top: 0, behavior: 'smooth' });
};
