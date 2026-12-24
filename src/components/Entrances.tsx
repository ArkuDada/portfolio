'use client';

import { useEffect } from 'react';

/** Runs the entrances in motion.css. Without JavaScript nothing is ever hidden. */
export default function Entrances() {
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const { target, isIntersecting } of entries) {
          if (!isIntersecting) continue;
          (target as HTMLElement).dataset.state = 'entering';
          observer.unobserve(target);
        }
      },
      { rootMargin: '0px 0px -15% 0px' },
    );
    for (const el of document.querySelectorAll<HTMLElement>('[data-enter]')) {
      // What is already on screen stays put
      if (el.getBoundingClientRect().top < innerHeight * 0.85) continue;
      el.dataset.state = 'waiting';
      observer.observe(el);
    }
    return () => observer.disconnect();
  }, []);

  return null;
}
