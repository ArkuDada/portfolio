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
    tagline: 'Award-winning colour-shifting puzzle game — demo on Steam',
    description:
      'A grid-based logic puzzle game where you play as a digital rat hacking your way through a retro-futuristic cyberspace. Directional input combos shift the rat between three primary colours, letting it pass through matching firewalls on the way to each exit node. It started as a Global Game Jam 2026 entry that took 1st place at Bangkok Game Dev Hub, and I carried it on to a Steam release as the project lead and the only programmer on the team.',
    image: '/images/projects/anonymized.jpg',
    engine: 'Unity 6',
    technologies: ['Unity 6', 'C#', 'FMOD', 'Steamworks', 'Unity Localization', 'Git'],
    roles: ['Project Lead / Producer', 'Sole Programmer'],
    team: 'Serious Rodents',
    achievement: '1st Place — Global Game Jam 2026 @ Bangkok Game Dev Hub',
    links: [
      { label: 'Demo on Steam', url: 'https://store.steampowered.com/app/4765400/ANONYMIZED_Demo/' },
      { label: 'Jam version on itch.io', url: 'https://arkudada.itch.io/anonymized' },
    ],
    highlights: [
      {
        title: 'Jam prototype to Steam release',
        detail:
          'Led the team from a 48-hour jam build to a Steam demo and release, owning scope, schedule and every line of gameplay code.',
      },
      {
        title: 'Colour-shift combo input',
        detail:
          'Built the directional combo system that reads input sequences and switches the player between colours, the core verb every puzzle is built around.',
      },
      {
        title: 'Data-driven tile and level systems',
        detail:
          'Wrote the tile behaviours (firewalls, hazards, exits and more) and the level flow, including a multi-phase boss fight and in-engine cutscenes.',
      },
      {
        title: 'Shipping features',
        detail:
          'Integrated Steamworks achievements, save data, FMOD audio, game-feel feedback, and an editor tool that syncs localisation tables from a spreadsheet.',
      },
      {
        title: 'Recognition',
        detail:
          'Finalist for the Thailand Rising Star Award 2026 and showcased at Thailand Game Festival 2026.',
      },
    ],
  },
  {
    slug: 'skew-it-up',
    title: 'Skew It Up',
    year: '2026',
    tagline: 'First-person zero-G cooking game',
    description:
      'A casual first-person cooking game set in a zero-gravity space kitchen. Ingredients tumble out of a portal; you cook and slice them with a laser, spear them on a skewer arm, and serve floating alien customers before the kitchen overfills and the airlock vents everything into space. A six-person course project where I was lead gameplay programmer. We also explored VR and alternate control schemes before settling on PC with keyboard, mouse and gamepad.',
    image: '/images/projects/skew-it-up.svg',
    engine: 'Unity 6 (URP)',
    technologies: ['Unity 6', 'C#', 'URP', 'Input System', 'Unity Test Framework', 'Git'],
    roles: ['Lead Gameplay Programmer'],
    teamSize: '6-person course team',
    links: [],
    highlights: [
      {
        title: 'Layered, testable architecture',
        detail:
          'Split the code into Data, Model, Gameplay and UI assemblies. Scoring, HP, combos and day state are plain C#, covered by EditMode and PlayMode tests.',
      },
      {
        title: 'Event channels instead of singletons',
        detail:
          'Systems talk through ScriptableObject event channels with a single owner per event, so the UI only listens and never calls gameplay directly.',
      },
      {
        title: 'Physics tools and game feel',
        detail:
          'Built the laser (cook, cut, water) and skewer arm, plus hit stop, rim flash, squash-and-stretch springs and screen shake that never disturbs aim.',
      },
      {
        title: 'Behaviour as data',
        detail:
          'Ingredient reactions are trigger-to-effect rule assets run by one generic runner, so designers add new ingredients in the Inspector, not in code.',
      },
      {
        title: 'Control exploration and accessibility',
        detail:
          'Prototyped VR and alternate control schemes, then shipped full gamepad support, swappable left/right tool arms and a colour-blind-safe doneness palette.',
      },
    ],
  },
  {
    slug: 'wxr',
    title: 'World X Recipe',
    year: '2025',
    tagline: 'Arcade alien abduction — Global Game Jam 2025',
    description:
      'An arcade-inspired alien abduction game created for Global Game Jam 2025 under the "Bubble" theme. Built in 48 hours with Team Byte.bak, focusing on fast iteration and clean, modular systems that survived jam-speed development.',
    image: '/images/projects/wxr.jpg',
    engine: 'Unity 3D',
    technologies: ['Unity 3D', 'C#', 'Git'],
    roles: ['Gameplay Programmer', 'Technical Designer'],
    team: 'Team Byte.bak',
    links: [{ label: 'Play on itch.io', url: 'https://arkudada.itch.io/wxr' }],
    highlights: [
      {
        title: 'Rapid prototyping under jam constraints',
        detail:
          'Drove iterative development across the 48-hour jam, keeping the build playable at every stage.',
      },
      {
        title: 'Player controller & AI behavior',
        detail:
          'Implemented the core abduction controller and reactive AI behaviors for abductees.',
      },
      {
        title: 'Modular spawning architecture',
        detail:
          'Designed an object spawning system flexible enough to rebalance the game in minutes, not hours.',
      },
      {
        title: 'Technical leadership',
        detail:
          'Set up Git workflow and asset pipeline, coordinating the team to avoid integration bottlenecks.',
      },
    ],
  },
  {
    slug: 'jj',
    title: 'Jiggly Jam',
    year: '2025',
    tagline: 'Asymmetric VR/PC multiplayer dungeon battle',
    description:
      'An asymmetric multiplayer game pitting one VR dungeon master against four PC players fighting their way to the center of the dungeon. Built with Unity Netcode for GameObjects with real-time cross-device synchronization.',
    image: '/images/projects/jj.jpg',
    engine: 'Unity 3D',
    technologies: ['Unity 3D', 'C#', 'Netcode for GameObjects', 'VR', 'GitHub'],
    roles: ['Gameplay Programmer', 'Tools Programmer'],
    team: 'Team Ink inc.',
    links: [{ label: 'itch.io profile', url: 'https://arkudada.itch.io/' }],
    highlights: [
      {
        title: 'Cross-device networked multiplayer',
        detail:
          'Built networked systems enabling VR and PC clients to play together with real-time synchronization.',
      },
      {
        title: 'Custom Unity editor tooling',
        detail:
          'Developed IMGUI-based editor tools for spell configuration and ability prototyping, cutting designer iteration time.',
      },
      {
        title: 'Designer-friendly inspectors',
        detail:
          'Created custom inspectors that surface complex ability data in readable table formats.',
      },
      {
        title: 'Live gizmo visualization',
        detail:
          'Engineered gizmo systems linked to gameplay variables so designers see ranges and triggers update live in the scene view.',
      },
      {
        title: 'VR input for asymmetric play',
        detail:
          'Implemented VR input systems supporting the dungeon master’s unique interaction model.',
      },
    ],
  },
  {
    slug: 'unpuzzled',
    title: 'Unpuzzled Business',
    year: '2024',
    tagline: 'UE5 escape room with an AI ghost companion',
    description:
      'A 3D escape room game built in Unreal Engine 5 where you escape a haunted house with a ghost companion. The ghost guides players through subtle movement and visual focus — helping without ever spoiling the puzzle.',
    image: '/images/projects/unpuzzled.jpg',
    engine: 'Unreal Engine 5',
    technologies: ['Unreal Engine 5', 'C++', 'Blueprints', 'Behavior Trees'],
    roles: ['Gameplay Programmer', 'Technical Director'],
    team: 'Team Haunted Mind',
    links: [{ label: 'itch.io profile', url: 'https://arkudada.itch.io/' }],
    highlights: [
      {
        title: 'AI companion via Behavior Trees',
        detail:
          'Implemented an intelligent ghost that nudges players toward solutions through movement and gaze — assistance without answers.',
      },
      {
        title: 'Component-based event architecture',
        detail:
          'Developed a flexible event system letting designers bind triggers to any actor and orchestrate dynamic interactions.',
      },
      {
        title: 'Extensible interaction framework',
        detail:
          'Created base components for interactable objects, standardizing puzzle mechanics and shrinking the cost of new content.',
      },
      {
        title: 'Cross-discipline pipelines',
        detail:
          'Established puzzle implementation and feedback pipelines with the design and audio departments.',
      },
    ],
  },
  {
    slug: 'wow',
    title: "Will O' Witch",
    year: '2023',
    tagline: 'Turn-based witch battles on a custom C++ engine',
    description:
      "A turn-based witch battle game made entirely with a custom C++ engine built on OpenGL. Every system — from the state machine to the animation curves — was written from scratch, plus external designer tooling built with Unity's IMGUI.",
    image: '/images/projects/wow.jpg',
    engine: 'Custom C++ Engine',
    technologies: ['C++', 'OpenGL', 'Custom Engine', 'IMGUI'],
    roles: ['Gameplay Programmer', 'Producer'],
    links: [{ label: 'Play on itch.io', url: 'https://arkudada.itch.io/wow' }],
    highlights: [
      {
        title: 'Custom engine gameplay stack',
        detail:
          'Implemented the game manager state machine, enemy AI, and spell system on top of a from-scratch C++/OpenGL engine.',
      },
      {
        title: 'Action list system',
        detail:
          'Built an action list architecture for sequencing gameplay actions cleanly across turns.',
      },
      {
        title: 'Event callback system',
        detail:
          'Wrote the input and UI event layer handling keyboard and interface callbacks engine-wide.',
      },
      {
        title: 'Animation with interpolation curves',
        detail:
          'Created an animation system driving object transformations with configurable easing curves.',
      },
      {
        title: 'Designer tooling',
        detail:
          'Shipped a spell/config editor with serialization, deserialization, and error checking so designers never touched raw data files.',
      },
    ],
  },
  {
    slug: 'bumpboon',
    title: 'Bumpboon',
    year: '2022',
    tagline: 'Pinball roguelike — Game Talent Showcase Thailand finalist',
    description:
      'A pinball-inspired roguelike built in Unity where players launch a ball strategically, weighing angles, bounces, and obstacles to maximize damage. Finalist at Game Talent Showcase Thailand 2022, built by a 12-person team using Agile.',
    image: '/images/projects/bumpboon.jpg',
    engine: 'Unity 2D',
    technologies: ['Unity 2D', 'C#', 'GitLab'],
    roles: ['Gameplay Programmer', 'Producer'],
    teamSize: '12-member team',
    achievement: 'Finalist — Game Talent Showcase Thailand 2022',
    links: [{ label: 'itch.io profile', url: 'https://arkudada.itch.io/' }],
    highlights: [
      {
        title: 'Turn-based physics combat',
        detail:
          'Designed the core loop where launch angle, bounce, and obstacles decide damage — strategy expressed through physics.',
      },
      {
        title: 'Tuned physics feel',
        detail:
          'Tuned friction, gravity, and bounce mechanics until ball movement felt satisfying every single launch.',
      },
      {
        title: 'Items, power-ups & persistent upgrades',
        detail:
          'Built the buff, multi-ball, and explosive-impact systems plus roguelike persistent progression.',
      },
      {
        title: 'Led a 12-person team',
        detail:
          'Ran Agile production across programmers, designers, artists, and audio; built the asset pipeline that kept integration friction low.',
      },
    ],
  },
];

export function getProject(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}
