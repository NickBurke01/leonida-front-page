/**
 * Visual style per page type (chosen 2026-11-26):
 *   'a' = Broadsheet (classic newspaper: condensed all-caps headlines, serif reading text, cream paper panels)
 *   'b' = Night Desk (modern news network: crisp, normal-case headlines, clean sans text)
 *
 * The top bar, ticker and footer always use CHROME, so the brand feels the same on every page.
 * Change a value here to restyle that whole type of page.
 */
export type Style = 'a' | 'b';

export const CHROME: Style = 'a';

export const PAGE_STYLE = {
  /** The home page */
  home: 'a',
  /** Lists: vehicles/weapons/characters/missions hubs, tier lists, checklist, compare, guides & news lists */
  hub: 'a',
  /** Single database entries: a vehicle, weapon, character or mission */
  entry: 'b',
  /** Reading pages: a guide or a news article */
  article: 'b',
  /** Brand pages: channels, about, privacy, 404, thank-you */
  page: 'a',
} as const satisfies Record<string, Style>;

export type PageKind = keyof typeof PAGE_STYLE;

/**
 * Background scene per tab (the Vice Sunset look, drawn in src/components/Backdrop.astro).
 * Every scene turns from sunset to night as you scroll. First matching path wins.
 *   home     palms, striped sun, ocean
 *   map      glowing chart grid, pins and routes over the sea
 *   guides   skyline with neon $ signs and drifting cash
 *   news     newsprint dots and police lights at the horizon
 *   channels an ON AIR billboard with TV scanlines
 *   road     a highway with light trails (vehicles, weapons, tier lists)
 *   calm     just the sky, sun and sea (about, privacy and other info pages)
 */
export type Scene = 'home' | 'map' | 'guides' | 'news' | 'channels' | 'road' | 'calm';
export const SCENES: [RegExp, Scene][] = [
  [/^\/$/, 'home'],
  [/^\/map\//, 'map'],
  [/^\/guides\//, 'guides'],
  [/^\/news\//, 'news'],
  [/^\/channels\//, 'channels'],
  [/^\/(vehicles|weapons|tier-lists)\//, 'road'],
  [/^\/(characters|missions|checklist)\//, 'home'],
];
export const sceneFor = (path: string): Scene => SCENES.find(([re]) => re.test(path.endsWith('/') ? path : `${path}/`))?.[1] ?? 'calm';
