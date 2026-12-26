import styles from './MoveFlow.module.css';
import Rat from './Rat';
import TileIcon from './TileIcon';

// Numbers in the game's icon sheet
const FLOOR = 0;
const WALL = 1;
const RED_GATE = 2;
const BATTERY_1 = 47;
const BATTERY_0 = 48;
const BELT_RIGHT = 58;

const layers = {
  White: [FLOOR, FLOOR, BATTERY_1, RED_GATE, FLOOR],
  Red: [WALL, WALL, WALL, BELT_RIGHT, FLOOR],
};

interface Step {
  name: string;
  text: string;
  /** What the picture shows, for a screen reader */
  alt: string;
  code: string;
  layer: keyof typeof layers;
  at: number;
  red?: boolean;
  /** Tile the game is checking, with a see-through rat on it */
  ghost?: number;
  /** The rat left the battery, so it's at 0 and a wall */
  left?: boolean;
}

const steps: Step[] = [
  {
    name: 'Press right',
    text: 'The rat already went right twice, and it’s standing on a one-charge battery.',
    alt: 'A white rat on a battery with one charge, with a red firewall to its right.',
    code: `on arrow(dir):
    wait until the last move is done`,
    layer: 'White',
    at: 2,
  },
  {
    name: 'Predict',
    text: 'Three times right makes red, and red can go through the firewall. Any other colour would bump into it and stop here.',
    alt: 'A see-through red rat on the firewall, while the white rat is still on the battery.',
    code: `    colour = predictColour(moves + dir)
    if not canEnter(nextTile, colour):
        bump()
        return  // nothing to undo`,
    layer: 'White',
    at: 2,
    ghost: 3,
  },
  {
    name: 'Walk',
    text: 'That was the battery’s only charge, so it’s a wall once the rat is off it.',
    alt: 'The rat, still white, is on the firewall. The battery behind it is dark, with no charge.',
    code: `    walk(dir)
    leave(oldTile)  // battery -> wall`,
    layer: 'White',
    at: 3,
    left: true,
  },
  {
    name: 'Change colour and land',
    text: 'Now the rat is really red. If the tile does something, like change your colour again, it does it here. Then the move is saved for undo.',
    alt: 'The rat on the firewall is red.',
    code: `    changeColour(colour)
    land(newTile)
    saveForUndo()`,
    layer: 'White',
    at: 3,
    red: true,
    left: true,
  },
  {
    name: 'Dive',
    text: 'This level has a red layer, so the rat drops to the same spot there. It lands again, this time on a conveyor.',
    alt: 'The red rat is on the red layer, in the same column, on a conveyor pointing right.',
    code: `    while the rat is alive:
        if its colour has another layer:
            dive()`,
    layer: 'Red',
    at: 3,
    red: true,
    left: true,
  },
  {
    name: 'Get carried',
    text: 'No more dives, so the conveyor gets its turn. This repeats until nothing moves the rat.',
    alt: 'The red rat is one tile further right on the red layer, on plain floor.',
    code: `        else if on a conveyor or portal:
            carry()
        else:
            break
        land(newTile)
        add this to the same undo entry`,
    layer: 'Red',
    at: 4,
    red: true,
    left: true,
  },
  {
    name: 'Undo, if you want',
    text: 'The game checks if you’re stuck and takes the next key. If that’s undo, the rat is back on the battery in one press.',
    alt: 'The white rat is back on the battery on the white layer.',
    code: `    check if the player is stuck
    take the next key`,
    layer: 'White',
    at: 2,
  },
];

function Board({ alt, layer, at, red, ghost, left }: Step) {
  return (
    <div role="img" aria-label={alt} className={styles.board}>
      {(Object.keys(layers) as (keyof typeof layers)[]).map((name) => (
        <div key={name} className={name === layer ? styles.layer : styles.off}>
          <span>{name} layer</span>
          <div className={styles.tiles}>
            {layers[name].map((icon, i) => (
              <div key={i} className={styles.tile}>
                <TileIcon index={left && icon === BATTERY_1 ? BATTERY_0 : icon} chapter={1} />
                {name === layer && i === at && (
                  <span className={red ? styles.red : styles.white}>
                    <Rat />
                  </span>
                )}
                {name === layer && i === ghost && (
                  <span className={styles.ghost}>
                    <Rat />
                  </span>
                )}
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}

/** One key press, step by step: the board next to the pseudocode that runs */
export default function MoveFlow() {
  return (
    <ol className={styles.flow}>
      {steps.map((step) => (
        <li key={step.name}>
          <h3>{step.name}</h3>
          <p>{step.text}</p>
          <div className={styles.pair}>
            <Board {...step} />
            <pre tabIndex={0} aria-label={`Pseudocode: ${step.name}`}>
              <code>{step.code}</code>
            </pre>
          </div>
        </li>
      ))}
    </ol>
  );
}
