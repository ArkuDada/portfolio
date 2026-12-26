import IconPicker from '@/components/IconPicker';
import MoveFlow from '@/components/MoveFlow';
import TileMap from '@/components/TileMap';
import { layerPreview, moveResult, undoMove } from './code';
import type { Section } from './projects';

export interface DevlogEntry {
  /** Slug of the game it is about */
  project: string;
  slug: string;
  title: string;
  summary: string;
  /** When the system was made, as it reads after "Built" */
  built: string;
  sections: Section[];
}

/** In reading order: each page links to the next one of the same game */
export const devlog: DevlogEntry[] = [
  {
    project: 'anonymized',
    slug: 'one-step',
    title: 'What happens in one step',
    summary: 'Pressing an arrow moves the rat, and it’s also how you change colour. Almost every rule in the game goes through that one step, so the order it does things in matters.',
    built: 'from the jam in January 2026, and reworked many times since',
    sections: [
      {
        heading: 'One key press',
        text: [
          'Here is one press of the right arrow, on a made-up level with a white and a red layer. The code next to it is pseudocode, and it leaves out combo recording, goals and timed tiles.',
          'It’s a busy example on purpose. On a plain floor tile most of this has nothing to do, and you just see the rat walk.',
          'The part that’s easy to get wrong is a dive and a conveyor in the same move. The dive goes first. If the rat steps on a belt and turns into a colour that has its own layer, it drops to that layer and the belt never carries it.',
        ],
        visual: <MoveFlow />,
      },
      {
        heading: 'Colour first, then the wall',
        text: [
          'In the first level, three steps right turn you red. The third one is also the step into the red firewall, and it has to work.',
          'So the game works out your next colour before it looks at the tile. It adds the new arrow to your moves, sees what colour that makes you, and checks the firewall with that one.',
          'This can also stop you. If you’re already red and the step into a red firewall would turn you blue, you can’t go in.',
        ],
        figures: [
          { src: 'anonymized-start.jpg', width: 1600, height: 900, alt: 'The first level. Two red shapes show the rat’s next steps right, the second of them on the red firewall', caption: 'The third step right turns you red inside the firewall' },
        ],
      },
      {
        heading: 'Decide, then move',
        text: [
          'The game decides how a step ends before anything moves. You can walk, change colour, go through a firewall, or go through one while changing colour. The rest are ways to be stopped.',
          'The animation is picked from that result, and your position and colour change when it finishes. The automated tests have no animation, so there it all happens at once and they can play through levels quickly.',
        ],
        code: moveResult,
      },
      {
        heading: 'Landing',
        text: [
          'Then the tile you landed on gets its turn, and the order counts there as well. Colour tiles go before the tile that records a combo, because the recording needs to know the colour you ended up with.',
          'The step is saved for undo right after. If a dive or a conveyor moves you later in the same move, it’s added to the same entry.',
        ],
      },
      {
        heading: 'Pressing faster than the rat',
        text: [
          'You can type a combo faster than the rat can walk it. Arrows pressed during a step wait in a queue, and the animations speed up to catch up. Undo empties the queue, so it always takes back the step you can see.',
          'A normal reset waits in the queue as well. Holding R does a hard reset, and that one can come in the middle of a step. It raises a counter, and a step that lands with an old number is thrown away, so it can’t move you after the level has gone back to the start.',
        ],
      },
      {
        heading: 'One rule for walls',
        text: [
          'Conveyors move you without a key press, and the game also checks ahead to tell you when you’re stuck. Both have to agree with a normal step about which tiles you can enter.',
          'So that rule lives in one function that only takes plain facts about a tile and a colour, and all of them call it.',
        ],
      },
    ],
  },
  {
    project: 'anonymized',
    slug: 'undo',
    title: 'One press, one undo',
    summary: 'In a puzzle game you undo all the time. One press should always take back one move, even when that move set off a lot of other things.',
    built: 'from February 2026, and extended as new tiles came in',
    sections: [
      {
        heading: 'A list of moments',
        text: [
          'The first version went in a week after the jam. After every move, the game saves where the rat is and what colour it has. Undo throws away the last entry and puts the rat back to the one before.',
          'The list of recent arrows has to go back too. Your moves are how you change colour, so a leftover arrow could finish a combo you never typed.',
        ],
      },
      {
        heading: 'Tiles that change',
        text: [
          'Then we added tiles that change when you use them. A battery tile loses charge when you step on it, and when you walk off an empty one it turns into a wall. Putting the rat back isn’t enough if the floor behind it is gone.',
          'So each saved move also carries a list of the things it changed. A tile that can change has its own Undo(), and adds itself to the move that changed it. The undo code doesn’t need to know what a battery is.',
        ],
        figures: [
          { src: 'anonymized-batteries.jpg', width: 1280, height: 720, alt: 'A green level where the rat is surrounded by battery tiles, some charged and some empty', caption: 'Battery tiles. The dark ones are used up.' },
        ],
      },
      {
        heading: 'When one move is really two',
        text: [
          'Stepping on a mixing tile is saved as two entries: the step, and entering mix mode. To the player that was one key press, so undoing the second entry calls undo again for the first.',
          'Conveyors go the other way. A belt can carry you across half the level, and every tile you land on still does its thing. All of that is folded into the entry of the step that got you onto the belt, so one undo puts you back in front of it.',
        ],
        code: undoMove,
      },
      {
        heading: 'Undoing a reset',
        text: [
          'Reset used to reload the level, which also wiped the undo list. Pressing R by accident could cost you a long solution.',
          'Now a reset inside a level runs the undo steps back to the start and remembers what it took back. Press undo right after it and you get everything back.',
        ],
      },
    ],
  },
  {
    project: 'anonymized',
    slug: 'layers',
    title: 'Levels stacked in layers',
    summary: 'Some levels are several boards on top of each other, one per colour. Change colour and you drop to the board that matches, on the same spot.',
    built: 'from March to July 2026',
    sections: [
      {
        heading: 'Same spot, other board',
        text: [
          'Here is the first level of chapter 10. You start on the white layer, and the exit is on it too. Step on the round red tile and the rat turns red, so it drops to the red layer, on the same square.',
          'The white tile at the bottom right of the red layer turns you white again. That brings you back up on the other side, two steps from the exit.',
          'Diving doesn’t check whether the square below is free, so you can land inside a wall. That’s part of the puzzle, and it’s why you need to see a layer before you go there.',
        ],
        visual: (
          <TileMap
            layers={[
              {
                caption: 'White layer. The rat is at the start, and the exit is on the right.',
                alt: 'White layer. The start is at the top, with a red tile below it on the left and a red firewall to its right. The exit is on the right.',
                rows: ['#.S..F#', '#.###.G', '#R.##.#'],
              },
              {
                caption: 'Red layer. The two round white tiles turn you white again.',
                alt: 'Red layer. A path runs from under the red tile across to the right and down to a white tile. Another white tile is under the start.',
                rows: ['##W####', '##....#', '#..##W#'],
              },
            ]}
          />
        ),
      },
      {
        heading: 'Changing layer',
        text: [
          'Every layer is its own tilemap, kept in a dictionary by colour. Only the one you’re on is switched on, so the movement code only ever deals with one board.',
          'The swap happens in the middle of an animation. The new colour is stored first, and an event in the animation does the actual switch. Undo skips the animation and switches straight away.',
        ],
      },
      {
        heading: 'Looking before you jump',
        text: [
          'You can flip through the other layers with Q and E without moving. The layer you’re looking at moves to a second camera that draws over the board with its own effects, and the layer you’re standing on is pushed back.',
          'Pressing an arrow closes the preview and makes the move at the same time, so looking around never costs you an extra press.',
        ],
        code: layerPreview,
      },
    ],
  },
  {
    project: 'anonymized',
    slug: 'icon-picker',
    title: 'Picking tile icons by sight',
    summary: 'A small tool inside Unity for whoever sets up a tile. You choose its minimap icon from a grid of pictures, and it’s right in every chapter.',
    built: 'in September 2026',
    sections: [
      {
        heading: 'Click the picture',
        text: [
          'Every tile has an icon for the minimap, and some have several: a battery has one for each charge, and a conveyor has one for each direction.',
          'In Unity’s inspector, each of those shows as the icon itself, its number and a button. The button opens all 66 icons in a grid. You click one, the grid closes, and that’s it.',
        ],
        figures: [
          { src: 'anonymized-inspector.png', width: 720, height: 848, alt: 'Unity’s inspector showing a conveyor tile. Its up, down, left and right icons each have a preview, a number and a Change button, and a grid of tile icons is open under the last one', caption: 'A conveyor tile in Unity, with the picker open for its right icon' },
        ],
      },
      {
        heading: 'One choice, four chapters',
        text: [
          'Tiles used to point straight at a picture. That stopped working when each chapter got its own colours, because the same tile is used in all of them.',
          'The four chapters’ sheets are laid out the same way, so icon 12 is the same shape in each. Now a tile only stores the number, and the minimap looks it up in the sheet of the chapter you’re in.',
          'A number is easy for the game and awful for a person, which is why the picker exists. The designer never has to know that icon 12 is the red colour tile.',
        ],
        visual: <IconPicker />,
      },
      {
        heading: 'When the artist changes a sheet',
        text: [
          'All four sheets are listed in one asset with a “Rebuild From Sheets” button. It reads the icons again and sorts them by the number in their name. New icons then show up in the picker, and the old numbers still mean the same thing.',
        ],
      },
      {
        heading: 'Empty has to look empty',
        text: [
          'Unity fills a new field with zero, and zero would also be the first icon. A tile nobody had set up would have shown a wrong icon that looked fine.',
          'So the saved number is one higher than the one you see, and zero means “not picked yet”. A menu command goes through every prefab and lists the icons that are still missing. It also catches lists that are too short, like a battery without an icon for every charge.',
        ],
      },
    ],
  },
];

export const devlogOf = (project: string) => devlog.filter((entry) => entry.project === project);
