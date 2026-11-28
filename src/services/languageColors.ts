export const LANGUAGE_COLORS: Record<string, string> = {
  TypeScript: '#3178c6',
  JavaScript: '#f7df1e',
  Python: '#3572A5',
  Rust: '#dea584',
  Go: '#00ADD8',
  Java: '#b07219',
  'C++': '#f34b7d',
  C: '#555555',
  'C#': '#178600',
  PHP: '#4F5D95',
  Ruby: '#701516',
  HTML: '#e34c26',
  CSS: '#563d7c',
  Shell: '#89e051',
  Vue: '#41b883',
  Svelte: '#ff3e00',
  Dart: '#00B4AB',
  Kotlin: '#A97BFF',
  Swift: '#F05138'
};

export function getLanguageColor(language: string | null | undefined): string {
  if (!language || !Object.prototype.hasOwnProperty.call(LANGUAGE_COLORS, language)) {
    return '#94a3b8';
  }
  return LANGUAGE_COLORS[language];
}
