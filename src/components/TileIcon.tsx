import { asset } from '@/lib/asset';
import styles from './TileIcon.module.css';

// Squares of the sheet in icon order. Four are blank, and the last icon fills an older gap.
const blank = [28, 29, 31, 38, 39];
export const squares = [...Array.from({ length: 70 }, (_, i) => i).filter((i) => !blank.includes(i)), 28];

/** The image is the four chapter sheets on top of each other, each 10 by 7 icons */
export default function TileIcon({ index, chapter }: { index: number; chapter: number }) {
  const x = squares[index] % 10;
  const y = Math.floor(squares[index] / 10) + (chapter - 1) * 7;
  return (
    <span
      className={styles.icon}
      style={{
        backgroundImage: `url(${asset('/images/projects/anonymized-tile-icons.png')})`,
        backgroundPosition: `${(x / 9) * 100}% ${(y / 27) * 100}%`,
      }}
    />
  );
}
