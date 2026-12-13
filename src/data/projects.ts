export interface Project {
  slug: string;
  title: string;
  year: string;
  tagline: string;
  description: string;
  image: string;
  engine: string;
  technologies: string[];
  roles: string[];
  team?: string;
  teamSize?: string;
  achievement?: string;
  /** Private/unlisted YouTube video ID — set when trailer is uploaded */
  youtubeId?: string;
  /** Videos hosted on Google Drive (Resume_Share > Portfolio Videos), shown in order */
  videos?: { label: string; driveId: string }[];
  links: {
    label: string;
    url: string;
  }[];
  highlights: {
    title: string;
    detail: string;
  }[];
}

export const projects: Project[] = [
  {
    slug: 'anonymized',
    title: 'Anonymized',
    year: '2026',
    tagline: 'Colour-shifting puzzle game, GGJ 2026 winner, demo on Steam',
    description:
      'A grid-based puzzle game where you play a digital rat hacking through a retro-futuristic cyberspace. Directional input combos switch the rat between three primary colours, and you can only pass firewalls that match your colour. It won 1st place at Global Game Jam 2026 at Bangkok Game Dev Hub, and afterwards the team decided to make it a commercial game. I lead the project and I am the only programmer.',
    image: '/images/projects/anonymized.jpg',
    engine: 'Unity 6',
    technologies: ['Unity 6', 'C#', 'FMOD', 'Steamworks', 'Unity Localization', 'Git'],
    roles: ['Project Lead / Producer', 'Sole Programmer'],
    team: 'Serious Rodents',
    achievement: '1st Place, Global Game Jam 2026 @ Bangkok Game Dev Hub',
    links: [
      { label: 'Demo on Steam', url: 'https://store.steampowered.com/app/4765400/ANONYMIZED_Demo/' },
      { label: 'Jam version on itch.io', url: 'https://arkudada.itch.io/anonymized' },
    ],
    highlights: [
      {
        title: 'From jam build to commercial game',
        detail:
          'Took our 48-hour jam build to a commercial Steam project. I set the scope and schedule and wrote all of the gameplay code.',
      },
      {
        title: 'Colour-shift combo input',
        detail:
          'Wrote the system that reads directional input sequences and switches the rat\'s colour. Every puzzle in the game is built on it.',
      },
      {
        title: 'Data-driven tile and level systems',
        detail:
          'Wrote the tile behaviours (firewalls, hazards, exits and others) and the level flow, including a multi-phase boss fight and in-engine cutscenes.',
      },
      {
        title: 'Steam and release work',
        detail:
          'Added Steamworks achievements, save data and FMOD audio, plus an editor tool that pulls localisation tables from a spreadsheet.',
      },
      {
        title: 'Awards and shows',
        detail:
          'Finalist for the Thailand Rising Star Award 2026. Shown at Thailand Game Festival 2026.',
      },
    ],
  },
  {
    slug: 'skew-it-up',
    title: 'Skew It Up',
    year: '2026',
    tagline: 'First-person zero-G cooking game',
    description:
      'A first-person cooking game in a zero-gravity space kitchen. Ingredients float out of a portal. You cook and slice them with a laser, put them on a skewer, and serve them to floating alien customers. If the kitchen gets too full, the airlock opens and everything gets sucked into space. It was a course project with six people, and I was the lead gameplay programmer. We tried VR and other control schemes before going with PC on keyboard, mouse and gamepad.',
    image: '/images/projects/skew-it-up.svg',
    engine: 'Unity 6 (URP)',
    technologies: ['Unity 6', 'C#', 'URP', 'Input System', 'Unity Test Framework', 'Git'],
    roles: ['Lead Gameplay Programmer'],
    teamSize: '6-person course team',
    links: [],
    highlights: [
      {
        title: 'Code split into testable layers',
        detail:
          'Data, Model, Gameplay and UI each live in their own assembly. Scoring, HP, combos and the day state are plain C# classes with EditMode and PlayMode tests.',
      },
      {
        title: 'Event channels, no singletons',
        detail:
          'Systems send messages through ScriptableObject event channels, and each event has one owner. The UI only listens. It never calls gameplay code.',
      },
      {
        title: 'Laser, skewer and hit feedback',
        detail:
          'Built the laser (cook, cut and water modes) and the skewer arm. Added hit stop, a rim flash, squash and stretch, and screen shake that doesn\'t move your aim.',
      },
      {
        title: 'Behaviour as data',
        detail:
          'Each ingredient reaction is a rule asset (a trigger and an effect), and one runner handles all of them. New ingredients are set up in the Inspector without new code.',
      },
      {
        title: 'Controls and accessibility',
        detail:
          'Prototyped VR and other control schemes. The game has full gamepad support, a setting to swap which hand holds which tool, and doneness colours that stay readable for colour-blind players.',
      },
    ],
  },
  {
    slug: 'wxr',
    title: 'World X Recipe',
    year: '2025',
    tagline: 'Arcade alien abduction game, Global Game Jam 2025',
    description:
      'An arcade alien abduction game made with Team Byte.bak in 48 hours for Global Game Jam 2025. The jam theme was "Bubble".',
    image: '/images/projects/wxr.jpg',
    engine: 'Unity 3D',
    technologies: ['Unity 3D', 'C#', 'Git'],
    roles: ['Gameplay Programmer', 'Technical Designer'],
    team: 'Team Byte.bak',
    videos: [
      { label: 'Gameplay', driveId: '1y0WofFzD0jWJ5dFewClcf0hBBjQHSJae' },
    ],
    links: [{ label: 'Play on itch.io', url: 'https://arkudada.itch.io/wxr' }],
    highlights: [
      {
        title: 'Prototyping during the jam',
        detail:
          'Kept a playable build going for the whole 48 hours so the team could test ideas as we went.',
      },
      {
        title: 'Player controller and AI',
        detail:
          'Wrote the abduction controller and the AI for the people you abduct.',
      },
      {
        title: 'Spawning system',
        detail:
          'Wrote the object spawning system, set up so we could rebalance spawns quickly.',
      },
      {
        title: 'Git and asset setup',
        detail:
          'Set up Git and the asset pipeline, split up the technical tasks, and fixed merge conflicts.',
      },
    ],
  },
  {
    slug: 'jj',
    title: 'Jiggly Jam',
    year: '2025',
    tagline: 'Asymmetric VR/PC multiplayer dungeon battle',
    description:
      'An asymmetric multiplayer game. One player in VR is the dungeon master, and four players on PC fight their way to the centre of the dungeon to take them down. Networking uses Unity Netcode for GameObjects.',
    image: '/images/projects/jj.jpg',
    engine: 'Unity 3D',
    technologies: ['Unity 3D', 'C#', 'Netcode for GameObjects', 'VR', 'GitHub'],
    roles: ['Gameplay Programmer', 'Tools Programmer'],
    team: 'Team Ink inc.',
    videos: [
      { label: 'Trailer (work in progress)', driveId: '1ghzZXqvu5ke10inQL2DtPCU1oIMEo4dB' },
    ],
    links: [{ label: 'itch.io profile', url: 'https://arkudada.itch.io/' }],
    highlights: [
      {
        title: 'VR and PC multiplayer',
        detail:
          'Wrote the networked systems that let VR and PC players share one game in real time.',
      },
      {
        title: 'Editor tools for designers',
        detail:
          'Made IMGUI editor tools so designers could set up spells and try new abilities without code.',
      },
      {
        title: 'Custom inspectors',
        detail:
          'Wrote custom inspectors that show spell stats and spawn settings as tables.',
      },
      {
        title: 'Scene view gizmos',
        detail:
          'Gizmos read the gameplay values directly, so designers see ranges and effect areas change in the scene view as they edit.',
      },
      {
        title: 'VR input',
        detail:
          'Wrote the VR input for the dungeon master, who plays differently from everyone else.',
      },
    ],
  },
  {
    slug: 'unpuzzled',
    title: 'Unpuzzled Business',
    year: '2024',
    tagline: 'UE5 escape room with a ghost companion',
    description:
      'A 3D escape room game made in Unreal Engine 5. You escape a haunted house with a ghost companion who hints at solutions by where it moves and what it looks at, without giving the answer away.',
    image: '/images/projects/unpuzzled.jpg',
    engine: 'Unreal Engine 5',
    technologies: ['Unreal Engine 5', 'C++', 'Blueprints', 'Behavior Trees'],
    roles: ['Gameplay Programmer', 'Technical Director'],
    team: 'Team Haunted Mind',
    videos: [
      { label: 'Gameplay', driveId: '11vNVcZ38d2JPzk2zw_h2JH3Xiw5eTb1i' },
    ],
    links: [{ label: 'itch.io profile', url: 'https://arkudada.itch.io/' }],
    highlights: [
      {
        title: 'Ghost AI with Behavior Trees',
        detail:
          'Built the ghost\'s AI with Behavior Trees. It moves toward and looks at things that help with the current puzzle.',
      },
      {
        title: 'Event components',
        detail:
          'Wrote an event system that lets designers attach triggers to any actor and chain interactions together.',
      },
      {
        title: 'Interactable base components',
        detail:
          'Made base components for interactable objects, so new puzzles reuse the same pieces.',
      },
      {
        title: 'Working with design and audio',
        detail:
          'Set up how puzzles got built and reviewed with the design and audio teams.',
      },
    ],
  },
  {
    slug: 'wow',
    title: "Will O' Witch",
    year: '2023',
    tagline: 'Turn-based witch battles on a custom C++ engine',
    description:
      "A turn-based witch battle game made in our own C++ engine on OpenGL. We wrote every system from scratch, from the state machine to the animation curves. The designer tools were built separately with Unity's IMGUI.",
    image: '/images/projects/wow.jpg',
    engine: 'Custom C++ Engine',
    technologies: ['C++', 'OpenGL', 'Custom Engine', 'IMGUI'],
    roles: ['Gameplay Programmer', 'Producer'],
    videos: [
      { label: 'Gameplay', driveId: '1T_Z4SreZjWdYqWKSSeipUckmbIuXawjQ' },
      { label: 'Showcase', driveId: '1MHM-vvevdollOsD0G1Cmc46JkzyW-BWI' },
    ],
    links: [{ label: 'Play on itch.io', url: 'https://arkudada.itch.io/wow' }],
    highlights: [
      {
        title: 'Gameplay on a custom engine',
        detail:
          'Wrote the game manager state machine, enemy AI and spell system in our C++/OpenGL engine.',
      },
      {
        title: 'Action list system',
        detail:
          'Wrote an action list that queues up gameplay actions and plays them in order each turn.',
      },
      {
        title: 'Event callback system',
        detail:
          'Wrote the input and UI event layer that handles keyboard and interface callbacks.',
      },
      {
        title: 'Animation curves',
        detail:
          'Wrote an animation system that moves, scales and rotates objects along easing curves.',
      },
      {
        title: 'Designer tooling',
        detail:
          'Made a spell and config editor that saves, loads and checks data, so designers never had to edit raw files.',
      },
    ],
  },
  {
    slug: 'bumpboon',
    title: 'Bumpboon',
    year: '2022',
    tagline: 'Pinball roguelike, Game Talent Showcase Thailand finalist',
    description:
      'A pinball roguelike made in Unity. You aim and launch a ball, and the angle, bounces and obstacles decide how much damage it does. A 12-person team made it, and it was a finalist at Game Talent Showcase Thailand 2022.',
    image: '/images/projects/bumpboon.jpg',
    engine: 'Unity 2D',
    technologies: ['Unity 2D', 'C#', 'GitLab'],
    roles: ['Gameplay Programmer', 'Producer'],
    teamSize: '12-member team',
    achievement: 'Finalist, Game Talent Showcase Thailand 2022',
    videos: [
      { label: 'Gameplay', driveId: '1OXbVpbFus6OXtGdfVOTe7E_lKqkS6DXa' },
      { label: 'Showcase', driveId: '1vgocyQ8GnfXup9j774uonbyMDElBTRyi' },
    ],
    links: [{ label: 'itch.io profile', url: 'https://arkudada.itch.io/' }],
    highlights: [
      {
        title: 'Turn-based physics combat',
        detail:
          'Designed the core loop, where launch angle, bounces and obstacles decide the damage.',
      },
      {
        title: 'Ball physics',
        detail:
          'Tuned friction, gravity and bounce until the ball felt right to launch.',
      },
      {
        title: 'Items and upgrades',
        detail:
          'Built buffs, multi-ball and explosive hits, plus upgrades that carry over between runs.',
      },
      {
        title: 'Led a 12-person team',
        detail:
          'Ran Agile production for the programmers, designers, artists and audio people, and built the asset pipeline.',
      },
    ],
  },
];

export function getProject(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}
