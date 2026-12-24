'use client';

import { useEffect, useState } from 'react';
import Rat from './Rat';
import styles from './GameTrack.module.css';

export interface Stop {
  id: string;
  label: string;
  color: string;
}

/** Row of tiles that sticks to the top: one per section, with the rat on the one you are reading. */
export default function GameTrack({ stops }: { stops: Stop[] }) {
  const [target, setTarget] = useState(0);
  const [at, setAt] = useState(0);
  const [facing, setFacing] = useState(1);
  const [playing, setPlaying] = useState(false);
  const [pointed, setPointed] = useState<number | null>(null);

  useEffect(() => {
    setPlaying(!matchMedia('(prefers-reduced-motion: reduce)').matches);

    // Only the section crossing the middle of the screen intersects this zero-height line
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setTarget(stops.findIndex((s) => s.id === entry.target.id));
        }
      },
      { rootMargin: '-50% 0px -50% 0px' },
    );
    for (const { id } of stops) observer.observe(document.getElementById(id)!);
    return () => observer.disconnect();
  }, [stops]);

  // One tile at a time, as in the game
  useEffect(() => {
    if (at === target) return;
    const step = Math.sign(target - at);
    const timer = setTimeout(() => {
      setFacing(step);
      setAt(at + step);
    }, 110);
    return () => clearTimeout(timer);
  }, [at, target]);

  useEffect(() => {
    if (!playing) return;
    const clips = document.querySelectorAll<HTMLVideoElement>('video[data-clip]');
    // Watch the whole strip: the entrances clip and move the video itself, which would count as leaving
    const observer = new IntersectionObserver(
      (entries) => {
        for (const { target: el, isIntersecting } of entries) {
          const clip = el.querySelector<HTMLVideoElement>('video[data-clip]')!;
          // A browser that refuses autoplay leaves the screenshot showing
          if (isIntersecting) clip.play().catch(() => {});
          else clip.pause();
        }
      },
      { threshold: 0.2 },
    );
    clips.forEach((clip) => observer.observe(clip.closest('article')!));
    return () => {
      observer.disconnect();
      clips.forEach((clip) => clip.pause());
    };
  }, [playing]);

  return (
    <div className={styles.track}>
      <nav aria-label="Jump to a game">
        {stops.map((stop, i) => (
          <a
            key={stop.id}
            href={`#${stop.id}`}
            aria-label={stop.label}
            onPointerEnter={() => setPointed(i)}
            onPointerLeave={() => setPointed(null)}
            onFocus={() => setPointed(i)}
            onBlur={() => setPointed(null)}
            aria-current={i === target ? 'true' : undefined}
            style={i < at ? { background: stop.color } : undefined}
          />
        ))}
        <span
          className={styles.rat}
          style={{
            color: stops[at].color,
            transform: `translateX(${at * 100}%) rotate(${facing * -90}deg)`,
          }}
        >
          <Rat />
        </span>
      </nav>
      <span className={styles.label} aria-hidden="true">
        {stops[pointed ?? at].label}
      </span>
      <button type="button" onClick={() => setPlaying(!playing)}>
        {playing ? 'Pause clips' : 'Play clips'}
      </button>
    </div>
  );
}
