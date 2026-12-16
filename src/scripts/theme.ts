// The site's light/dark theme: the system's choice unless the visitor picked one with the toggle.
export type ThemeChoice = 'system' | 'light' | 'dark';
const media = matchMedia('(prefers-color-scheme: dark)');

export function choice(): ThemeChoice {
  const t = document.documentElement.dataset.theme;
  return t === 'light' || t === 'dark' ? t : 'system';
}
export const isDark = () => (choice() === 'system' ? media.matches : choice() === 'dark');

export function setChoice(c: ThemeChoice) {
  const root = document.documentElement;
  root.classList.add('theme-switching');
  requestAnimationFrame(() => requestAnimationFrame(() => root.classList.remove('theme-switching')));
  if (c === 'system') { delete document.documentElement.dataset.theme; try { localStorage.removeItem('theme'); } catch {} }
  else { document.documentElement.dataset.theme = c; try { localStorage.setItem('theme', c); } catch {} }
  window.dispatchEvent(new CustomEvent('themechange'));
}

/** Calls back whenever the look changes: the toggle, or the system setting. */
export function onThemeChange(cb: () => void) {
  window.addEventListener('themechange', cb);
  media.addEventListener('change', cb);
}
