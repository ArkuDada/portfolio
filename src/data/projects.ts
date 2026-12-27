import type { CSSProperties, ReactNode } from 'react';
import { comboMatch, spellQueue } from './code';

export interface Figure {
  /** File name inside public/images/projects */
  src: string;
  width: number;
  height: number;
  alt: string;
  caption?: string;
}

export interface Code {
  /** What the excerpt does, shown above it */
  caption: string;
  source: string;
  /** Where the whole file can be read, if it is public */
  url?: string;
}

export interface Section {
  heading?: string;
  text: string[];
  figures?: Figure[];
  /** Something drawn on the page itself, beside the text */
  visual?: ReactNode;
  code?: Code;
}

export interface Project {
  slug: string;
  title: string;
  year: string;
  /** One or two sentences: what you do in the game */
  summary: string;
  /** What Da did, and in which engine */
  credit: string;
  award?: string;
  /** Background taken from the game's own art, and a text colour that is readable on it */
  color: string;
  ink: string;
  still: Figure;
  /** Out on Steam: the home page gives it a banner, and both pages show Steam's store box */
  steam?: { appId: number; demoAppId: number; released: string; banner: Figure };
  /** Has public/videos/<slug>.mp4, with <slug>-title.jpg as its poster */
  video?: boolean;
  /** Heading of a second video, public/videos/<slug>-2.mp4 with <slug>-2.jpg as its poster */
  secondVideo?: string;
  /** Label of the link to the project page */
  more: string;
  links: { label: string; url: string }[];
  sections: Section[];
  /** Public or unlisted YouTube video ID of a longer gameplay video */
  youtubeId?: string;
}

/** Style for an element with the class `in-colour` */
export const inColour = ({ color, ink }: Project) => ({ '--game': color, '--game-ink': ink }) as CSSProperties;

export const projects: Project[] = [
  {
    slug: 'anonymized',
    title: 'Anonymized',
    year: '2026',
    summary:
      'You play a digital rat hacking its way through a retro-futuristic computer. Certain arrow-key combos turn the rat red, blue or yellow, and each colour gets you through the firewalls that match.',
    credit: 'Project Lead and Sole Programmer. Unity 6.',
    award: 'First Place, Global Game Jam 2026 at Game Dev Hub Bangkok. Finalist, Thailand Rising Star Awards 2026.',
    color: '#04167f',
    ink: '#ffffff',
    still: { src: 'anonymized.jpg', width: 1600, height: 900, alt: 'The rat, coloured blue, on a grid of red, blue and yellow firewalls, with the three arrow combos listed on the right' },
    steam: {
      appId: 4548240,
      demoAppId: 4765400,
      released: '30 October 2026',
      banner: { src: 'anonymized-title.jpg', width: 1280, height: 720, alt: 'Anonymized, available now' },
    },
    video: true,
    more: 'About the game',
    links: [
      { label: 'Anonymized on Steam', url: 'https://store.steampowered.com/app/4548240/Anonymized/' },
      { label: 'Free demo', url: 'https://store.steampowered.com/app/4765400/ANONYMIZED_Demo/' },
      { label: 'Jam version on itch.io', url: 'https://arkudada.itch.io/anonymized' },
    ],
    sections: [
      {
        text: [
          'Anonymized is a logic puzzle on a grid. Your moves are also your input: press the right run of arrows and the rat changes colour, which lets it walk through firewalls of that colour. Getting to the exit means planning a route that spells out the combos you need.',
          'Later levels mix the colours, add new kinds of tiles and move to other parts of cyberspace. The full game has over 100 puzzles.',
        ],
        figures: [
          { src: 'anonymized-start.jpg', width: 1600, height: 900, alt: 'The Professor asks the rat to bring the Source Cheese; three steps right lead through a red firewall', caption: 'The first level: move right enough times and you turn red' },
          { src: 'anonymized-mixing.jpg', width: 1600, height: 900, alt: 'A purple rat on a grid with purple, green, blue and yellow firewalls', caption: 'Mixed colours' },
          { src: 'anonymized-later.jpg', width: 1600, height: 904, alt: 'Four later levels: a blue one with arrow tiles, a green one with pipes, a purple one, and a message from the Glitch Rat', caption: 'Later levels' },
        ],
      },
      {
        heading: 'What I built',
        text: [
          'I wrote all of the code: the combo input that changes the rat’s colour, the tiles, the level flow, a boss fight with several phases and the cutscenes.',
          'Some levels are stacked in layers, and you can drop from one to another. Every move can be undone. The game also checks whether the exit can still be reached, following conveyors and portals, and only tells you you’re stuck when you really are.',
          'I also added the Steam achievements, saves and FMOD audio, and an editor tool that pulls translations from a spreadsheet. Tagged commits build and upload to Steam automatically, and 458 automated tests check that nothing broke.',
        ],
      },
      {
        heading: 'Matching a combo',
        text: [
          'After every move, the game compares your latest moves with each colour’s combo. Combos can be different lengths, so each one is checked against its own number of recent moves.',
          'Some mechanics let the same moves match several combos at once. So the function returns every colour that matches, and colour mixing combines them.',
        ],
        code: comboMatch,
      },
      {
        heading: 'From jam to Steam',
        text: [
          'It started at Global Game Jam 2026, where our team, Serious Rodents, won first place at the Bangkok site. We kept going, and the full game came out on Steam on 30 October 2026.',
          'Along the way it was a finalist at the Thailand Rising Star Awards and in Rising Tide 4, and had a booth at Thai Game Festival 2026 and at gamescom asia x Thailand Game Show 2026.',
        ],
        figures: [
          { src: 'anonymized-ggj.jpg', width: 800, height: 450, alt: 'Four people holding a large first place cheque', caption: 'Global Game Jam 2026, Game Dev Hub, Bangkok' },
          { src: 'anonymized-rising-star.jpg', width: 1600, height: 1200, alt: 'Da on stage beside a large screen showing an Anonymized level, seen from the audience', caption: 'On stage at the Rising Star Awards' },
          { src: 'anonymized-tgf.jpg', width: 726, height: 408, alt: 'Four people standing at the Anonymized booth', caption: 'Our booth at Thai Game Festival' },
          { src: 'anonymized-interview.jpg', width: 1200, height: 718, alt: 'Da speaking into a microphone in front of the Anonymized banner', caption: 'Talking about the game at our booth' },
        ],
      },
    ],
  },
  {
    slug: 'skew-it-up',
    title: 'Skew It Up',
    year: '2026',
    summary:
      'You run a kitchen in space with no gravity. Cook and slice floating ingredients with a laser, put them on a skewer and serve them to alien customers.',
    credit: 'Lead Gameplay Programmer on a team of six. Unity 6. Made at the Centre for Digital Media.',
    color: '#ab631b',
    ink: '#ffffff',
    still: { src: 'skew-it-up.jpg', width: 1280, height: 720, alt: 'A full skewer and a laser held up in a space kitchen, with an orange pill-shaped alien customer watching' },
    video: true,
    more: 'How I built it',
    links: [{ label: 'Play it in your browser', url: 'https://arkudada.itch.io/skew-it-up' }],
    sections: [
      {
        text: [
          'Ingredients drift out of a portal. If the kitchen gets too full, the airlock opens and everything gets sucked into space.',
          'I built a PC VR prototype with the tools held in your hands, and we tried a few other ways to control it before settling on PC with keyboard, mouse or gamepad.',
        ],
        figures: [{ src: 'skew-it-up-airlock.jpg', width: 1280, height: 720, alt: 'The kitchen wall has slid open onto black space, with fish, meat and a customer floating in front of it', caption: 'The airlock opening' }],
      },
      {
        heading: 'Laser and skewer',
        text: [
          'I built the laser, which can cook, cut or spray water, and the arm that holds the skewer. Hits have a short freeze, a flash, some squash and stretch, and a screen shake that doesn’t move your aim.',
        ],
        figures: [{ src: 'skew-it-up-laser.jpg', width: 1280, height: 720, alt: 'An orange laser cooks a floating ingredient while a half-full skewer is held up on the left', caption: 'The laser in cook mode' }],
      },
      {
        heading: 'Ingredients without code',
        text: [
          'Each ingredient reaction is a small data file with a trigger and an effect, and one system runs all of them. Designers can set up a new ingredient in the Unity Inspector.',
          'Scoring, health, combos and the day cycle are kept apart from the rest of the game, so they can be tested on their own. I wrote 284 automated tests.',
        ],
      },
      {
        heading: 'Days, money and the tutorial',
        text: [
          'Each day you have a limited number of skewers to earn a set amount of money. Between days you spend what you made on upgrades. I built that loop and the shop, and a tutorial that brings in the kitchen’s tools a few at a time over the first three days.',
        ],
      },
      {
        heading: 'Controls',
        text: ['You can play the whole game on a gamepad and swap which hand holds which tool. The colours that show how cooked something is stay readable for colour-blind players.'],
      },
    ],
  },
  {
    slug: 'unpuzzled',
    title: 'Unpuzzled Business',
    year: '2024',
    summary:
      'An escape room in a haunted house. You are stuck in there with Ghostie, a companion ghost that helps you solve each puzzle.',
    credit: 'Technical Director, leading six programmers on a team of ten. Unreal Engine 5. Made with Team Haunted Mind.',
    color: '#3b1d0e',
    ink: '#ffffff',
    still: { src: 'unpuzzled.jpg', width: 1280, height: 720, alt: 'A glowing green ghost floating through a dark room lit by an oil lamp' },
    video: true,
    more: 'How the ghost works',
    links: [],
    youtubeId: 'rljMJmTHYMU',
    sections: [
      {
        heading: 'Ghostie',
        text: [
          'Ghostie runs on an Unreal Behavior Tree. It wanders the room and drifts towards things that matter, so it can point you at a puzzle without giving the answer away. You can also call it back, have it possess things, and pet it.',
        ],
        figures: [
          { src: 'unpuzzled-tree.jpg', width: 920, height: 560, alt: 'Part of the ghost’s Behavior Tree in Unreal', caption: 'Part of Ghostie’s Behavior Tree' },
          { src: 'unpuzzled-spheres.jpg', width: 1280, height: 720, alt: 'A grey room with large red spheres around the desk', caption: 'Ghostie can’t go through the red spheres' },
        ],
      },
      {
        heading: 'Events and puzzles',
        text: [
          'I wrote the event system as a component. Designers attach it to any actor and use it to trigger things elsewhere in the game.',
          'Everything you can pick up, open or turn shares one base component, so a new puzzle starts from something that already works. I worked with the designers and the audio team on how puzzles get set up and how they give feedback.',
        ],
      },
    ],
  },
  {
    slug: 'wxr',
    title: 'World X Recipe',
    year: '2025',
    summary:
      'Fly a UFO over a field and bubble up cows, chickens and wheat to fill the recipe before the clock runs out.',
    credit: 'Gameplay Programmer and Technical Designer. Unity. Made with Team Byte.bak, a team of 12, for Global Game Jam 2025; the theme was “Bubble”.',
    color: '#0e6b50',
    ink: '#ffffff',
    still: { src: 'wxr.jpg', width: 1280, height: 720, alt: 'A UFO over a green field with animals, crates and falling meteors, framed like an arcade cabinet' },
    video: true,
    more: 'What I did in the jam',
    links: [{ label: 'Play it on itch.io', url: 'https://arkudada.itch.io/wxr' }],
    sections: [
      {
        text: [
          'I got a rough playable version running early so we could test the idea, then kept changing it as the team gave feedback.',
          'In the finished game I wrote the UFO controls, the object spawning and the AI. I also set up our Git repository, split the programming tasks between us and sorted out the merge conflicts.',
        ],
        figures: [
          { src: 'wxr-bubbles.jpg', width: 1280, height: 720, alt: 'The UFO hovers over the field with animals floating in bubbles beneath it', caption: 'Bubbling up animals' },
          { src: 'wxr-recipe.jpg', width: 1280, height: 720, alt: 'Fireworks burst over three lit ingredient buttons and the UFO', caption: 'A finished recipe' },
        ],
      },
    ],
  },
  {
    slug: 'jj',
    title: 'Jiggly Jam',
    year: '2024',
    summary:
      'One player in VR is the Dungeon Master. The other four, on PC, fight their way to the centre of the dungeon to take them down.',
    credit: 'VR and Tool Programmer. Unity. Made with Team Ink inc.',
    color: '#f0cf45',
    ink: '#141414',
    still: { src: 'jj.jpg', width: 1280, height: 720, alt: 'The VR player looks down into the dungeon while holding a hand of spell cards' },
    video: true,
    secondVideo: 'The spell tools in use',
    more: 'The spell tools I built',
    links: [],
    sections: [
      {
        text: [
          'I wrote the systems that keep the VR player and the PC players in sync, using Unity’s Netcode for GameObjects, and the VR input and interactions for the Dungeon Master.',
          'I also built editor tools. The designers had a lot of spells to add and balance, so I gave them windows inside Unity to do it in.',
        ],
      },
      {
        heading: 'Spell stats in a table',
        text: ['Each spell gets one inspector with damage, cast count and area of effect laid out by tier, so you can read and change a whole spell at once.'],
        figures: [{ src: 'jj-spell.jpg', width: 780, height: 500, alt: 'Unity inspector for the Fireball spell, with a table of stats for tiers 0 to 3' }],
      },
      {
        heading: 'Drawing a passcode',
        text: ['Every spell has a passcode, a pattern of connected dots. Designers click the pattern out on a grid, see it drawn underneath, and can open a test scene to try it.'],
        figures: [{ src: 'jj-passcode.jpg', width: 860, height: 660, alt: 'Unity inspector with a three by three grid and a preview of a triangle pattern' }],
      },
      {
        heading: 'Seeing the range',
        text: ['I also made a gizmo helper that ties shapes in the scene view to gameplay variables. Change a spell’s radius and the circle around it changes too.'],
      },
    ],
  },
  {
    slug: 'wow',
    title: "Will O' Witch",
    year: '2023',
    summary: 'A turn-based duel between witches, running on a custom C++ engine built on OpenGL.',
    credit: 'Lead Programmer and Producer. I wrote the spells, the enemy AI and the state machine that runs the game. Made at King Mongkut’s University of Technology Thonburi.',
    color: '#53b5bd',
    ink: '#0b1416',
    still: { src: 'wow.jpg', width: 1190, height: 670, alt: 'A fire witch casting a pillar of flame at her opponent' },
    video: true,
    secondVideo: 'Gameplay',
    more: 'How the spells work',
    links: [
      { label: 'Play it on itch.io', url: 'https://arkudada.itch.io/wow' },
      { label: 'Source on GitHub', url: 'https://github.com/Arcant-Spell-Producktion/Project-Pentagram' },
    ],
    sections: [
      {
        text: [
          'All of the core game logic is mine. The custom engine had its limits, so I built a few systems to work around them.',
          'The main one is an action list, which queues up things that happen in a turn and plays them one after another or together. I extended it to handle animation as well: moving, scaling and rotating objects along custom curves. I also wrote the event callbacks for keyboard input and UI.',
        ],
      },
      {
        heading: 'A spell as a queue',
        text: [
          'Each spell on screen is a queue of small steps: move, wait, hit, fade out. A step runs every frame until it calls Next(), which resets the timer and starts the one after it.',
          'That keeps a new spell short. The fireball flies across, hits and finishes in three lines.',
        ],
        code: spellQueue,
      },
      {
        heading: 'Spells as data',
        text: ['Spells live in data files, not in code. I made an editor for them that checks for errors, so designers could change a value and save it without opening the codebase.'],
        figures: [
          { src: 'wow-editor.jpg', width: 768, height: 432, alt: 'Spell editor with fields for name, cast time, effect type and damage', caption: 'The spell editor' },
          { src: 'wow-xml.jpg', width: 860, height: 470, alt: 'XML listing values for the Fireball spell', caption: 'Fireball, as the game reads it' },
        ],
      },
    ],
  },
  {
    slug: 'bumpboon',
    title: 'Bumpboon',
    year: '2022',
    summary: 'A roguelike where you are a monkey and you attack by playing pinball.',
    credit: 'Lead Programmer and Producer on a team of 12. Unity.',
    award: 'Finalist, Game Talent Showcase 2022, Thailand.',
    color: '#ffa92e',
    ink: '#1c1206',
    still: { src: 'bumpboon.jpg', width: 1280, height: 672, alt: 'The monkey fights a toucan above a pinball table' },
    video: true,
    secondVideo: 'Gameplay',
    more: 'Making pinball into combat',
    links: [{ label: 'Play it in your browser', url: 'https://arkudada.itch.io/bumpboon' }, { label: 'Source on GitLab', url: 'https://gitlab.com/ArkuDada/bumpboon' }],
    sections: [
      {
        heading: 'Pinball as an attack',
        text: [
          'Battles are turn-based. On your turn you launch a ball, and where it bounces decides how much damage you do. I built the battle system and the ball physics, and spent time on friction, gravity and bounce until it felt right.',
          'I also did the items and power-ups, such as multi-ball and exploding balls, and the enemy AI.',
        ],
        figures: [{ src: 'bumpboon-table.jpg', width: 1280, height: 720, alt: 'A pinball table for one enemy, open in the Unity editor', caption: 'The bat’s table in Unity' }],
      },
      {
        heading: 'Running the team',
        text: ['There were 12 of us: programmers, designers, artists and audio. As Producer I handed out the work, and I set up how art and sound got into the game.'],
        figures: [{ src: 'bumpboon-team.jpg', width: 350, height: 347, alt: 'Five people in monkey onesies in front of the Game Talent Showcase sign', caption: 'Game Talent Showcase 2022. Yes, we dressed up.' }],
      },
    ],
  },
];

export function getProject(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}
