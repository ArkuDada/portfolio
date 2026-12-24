'use client';

import { useEffect, useState } from 'react';
import styles from './ThemeButton.module.css';

/** The theme itself is set before first paint by the script in layout.tsx, and CSS draws the switch from it. */
export default function ThemeButton() {
  const [dark, setDark] = useState(false);

  useEffect(() => setDark(document.documentElement.dataset.theme === 'dark'), []);

  const toggle = () => {
    const theme = dark ? 'light' : 'dark';
    document.documentElement.dataset.theme = theme;
    setDark(!dark);
    try {
      localStorage.setItem('theme', theme);
    } catch {
      // Storage blocked: the choice lasts until the page is reloaded
    }
  };

  return (
    <button
      type="button"
      role="switch"
      aria-checked={dark}
      aria-label="Night mode"
      title="Night mode"
      className={styles.switch}
      onClick={toggle}
    >
      <span className={styles.track}>
        <svg className={styles.knob} viewBox="0 0 9 9" shapeRendering="crispEdges" aria-hidden="true">
          <path className={styles.sun} d="M3 3h3v3h-3zM4 1h1v1h-1zM4 7h1v1h-1zM1 4h1v1h-1zM7 4h1v1h-1zM2 2h1v1h-1zM6 2h1v1h-1zM2 6h1v1h-1zM6 6h1v1h-1z" />
          <path className={styles.moon} d="M3 1h2v1h-1v3h1v1h3v1h-1v1h-4v-1h-1v-1h-1v-3h1v-1h1z" />
        </svg>
      </span>
    </button>
  );
}
