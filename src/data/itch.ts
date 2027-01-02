export const itchProfile = 'https://arkudada.itch.io/';

/** Games on Da's itch.io page. Each one gets a short link: /itch/<name> */
const ownGames = [
  'anonymized',
  'skew-it-up',
  'brake',
  'bumpboon',
  'wow',
  'wxr',
  'rot',
  'proj-navi',
  'dgdg',
  'peritoneum',
  'little-light',
  'stool-steal',
  'thunder',
  'retiles',
  'muramachi',
  'mtm',
  'yasdg',
  'questmaster',
  '2escape',
  'cybertrove',
];

/** Short link name to full address. The last three are hosted on teammates' accounts. */
export const itchGames: Record<string, string> = {
  ...Object.fromEntries(ownGames.map((name) => [name, itchProfile + name])),
  'push-pray-please': 'https://rpppddt.itch.io/push-pray-please',
  'push-pray-please-2': 'https://rpppddt.itch.io/push-pray-please-2',
  unloading: 'https://ballfun.itch.io/unloading',
};
