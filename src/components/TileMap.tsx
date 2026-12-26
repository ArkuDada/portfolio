import Rat from './Rat';
import TileIcon from './TileIcon';
import styles from './TileMap.module.css';

/** Number of each tile in the game's icon sheet: wall, floor, start, exit, red tile, white tile, red firewall */
const icons: Record<string, number> = { '#': 1, '.': 0, S: 0, G: 9, R: 12, W: 10, F: 2 };

export interface Layer {
  caption: string;
  alt: string;
  rows: string[];
}

/** Layers of a level next to each other, drawn from its tiles */
export default function TileMap({ layers }: { layers: Layer[] }) {
  return (
    <div className={styles.maps}>
      {layers.map(({ caption, alt, rows }) => (
        <figure key={caption}>
          <div
            role="img"
            aria-label={alt}
            className={styles.map}
            style={{ gridTemplateColumns: `repeat(${rows[0].length}, 1fr)` }}
          >
            {[...rows.join('')].map((tile, i) => (
              <div key={i} className={styles.tile}>
                <TileIcon index={icons[tile]} chapter={1} />
                {tile === 'S' && <Rat />}
              </div>
            ))}
          </div>
          <figcaption>{caption}</figcaption>
        </figure>
      ))}
    </div>
  );
}
