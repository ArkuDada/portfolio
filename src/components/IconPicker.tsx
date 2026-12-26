'use client';

import { useState } from 'react';
import styles from './IconPicker.module.css';
import TileIcon, { squares } from './TileIcon';

/** The Unity icon picker, redrawn: pick from chapter 1's icons and see the same number in every chapter */
export default function IconPicker() {
  const [picked, setPicked] = useState(12);

  return (
    <figure>
      <div className={styles.grid} role="group" aria-label="Tile icons of chapter 1">
        {squares.map((_, i) => (
          <button key={i} type="button" aria-label={`Icon ${i}`} aria-pressed={i === picked} onClick={() => setPicked(i)}>
            <TileIcon index={i} chapter={1} />
          </button>
        ))}
      </div>
      <div className={styles.chapters}>
        {[1, 2, 3, 4].map((chapter) => (
          <div key={chapter}>
            <TileIcon index={picked} chapter={chapter} />
            <p>Chapter {chapter}</p>
          </div>
        ))}
      </div>
      <figcaption aria-live="polite">
        You picked icon {picked}. This copy of the picker is redrawn for the page, with the game’s own icons. Try another one.
      </figcaption>
    </figure>
  );
}
