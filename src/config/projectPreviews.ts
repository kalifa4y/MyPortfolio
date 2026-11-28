// Static mapping of curated live project WebP previews under public/screenshots/
const PROJET_ZOU_PREVIEWS = [
  './screenshots/projet-zou/1.webp',
  './screenshots/projet-zou/2.webp',
  './screenshots/projet-zou/3.webp'
];

const LEARN_SYMFONY_PREVIEWS = [
  './screenshots/learn-symfony/1.webp',
  './screenshots/learn-symfony/2.webp',
  './screenshots/learn-symfony/3.webp'
];

export const PROJECT_PREVIEWS: Record<string, string[]> = {
  oshunwebstudio: [
    './screenshots/oshunwebstudio/1.webp',
    './screenshots/oshunwebstudio/2.webp',
    './screenshots/oshunwebstudio/3.webp'
  ],
  malice: [
    './screenshots/malice/1.webp',
    './screenshots/malice/2.webp',
    './screenshots/malice/3.webp'
  ],
  ferewari: [
    './screenshots/ferewari/1.webp',
    './screenshots/ferewari/2.webp',
    './screenshots/ferewari/3.webp'
  ],
  postboy: [
    './screenshots/postboy/1.webp',
    './screenshots/postboy/2.webp',
    './screenshots/postboy/3.webp'
  ],
  donkai: [
    './screenshots/donkai/1.webp',
    './screenshots/donkai/2.webp',
    './screenshots/donkai/3.webp'
  ],
  nekawari: [
    './screenshots/nekawari/1.webp',
    './screenshots/nekawari/2.webp',
    './screenshots/nekawari/3.webp'
  ],
  'projet-zou': PROJET_ZOU_PREVIEWS,
  'kansaye froid services': PROJET_ZOU_PREVIEWS,
  'learn-symfony': LEARN_SYMFONY_PREVIEWS,
  'learn symfony': LEARN_SYMFONY_PREVIEWS
};

/** Returns curated WebP preview paths for a repository or display name. */
export function getProjectPreviews(repoName: string): string[] {
  const key = repoName.trim().toLowerCase();
  return Object.prototype.hasOwnProperty.call(PROJECT_PREVIEWS, key)
    ? PROJECT_PREVIEWS[key]
    : [];
}
