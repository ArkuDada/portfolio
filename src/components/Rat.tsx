/** The player character of Anonymized, redrawn from anonymized_character_pixel.png in the press kit. */
const rows = [
  '......##.......',
  '.....#aa#......',
  '.....#aa#......',
  '......##.......',
  '..##########...',
  '.#bbbb##bbbb#..',
  '.#bbcbbbbccb#..',
  '.#ccddbbdddc#..',
  '.#dddddddddd#..',
  '.#dddddddddd#..',
  '..##d#dd#dd#...',
  '....d#dd#d#....',
  '....#dddd#.....',
  '.....#dd#......',
  '......##.......',
];

const fills: Record<string, string> = {
  '#': '#000',
  a: '#ff7e70',
  b: 'color-mix(in srgb, currentColor 85%, #fff)',
  c: 'color-mix(in srgb, currentColor 70%, #000)',
  d: 'currentColor',
};

/** Takes the text colour of its parent, the way the rat takes a colour in the game. */
export default function Rat() {
  return (
    <svg viewBox="0 0 15 15" shapeRendering="crispEdges" aria-hidden="true">
      {rows.flatMap((row, y) =>
        [...row].map((cell, x) =>
          cell === '.' ? null : (
            <rect key={`${x},${y}`} x={x} y={y} width="1" height="1" fill={fills[cell]} />
          ),
        ),
      )}
    </svg>
  );
}
