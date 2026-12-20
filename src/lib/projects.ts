import { getCollection, type CollectionEntry } from 'astro:content';

export type Project = CollectionEntry<'projects'>;

export const PLATFORM_LABEL: Record<string, string> = {
  ios: 'iOS', android: 'Android', web: 'Web', desktop: 'Desktop', mac: 'Mac',
};
export const TYPE_LABEL: Record<string, string> = { work: 'Work', personal: 'Personal', academic: 'Academic' };

export const LINK_LABEL: Record<string, string> = {
  appStore: 'App Store', playStore: 'Google Play', huawei: 'Huawei AppGallery', web: 'Website',
  github: 'GitHub', gist: 'Gist', behance: 'Behance', medium: 'Medium', desktop: 'Download',
  archived: 'Archived site',
};

/** Pinned projects first (in pin order), then the rest newest first. */
export async function allProjects(): Promise<Project[]> {
  const list = await getCollection('projects');
  return list.sort((a, b) => {
    const pa = a.data.pinned ?? 99, pb = b.data.pinned ?? 99;
    if (pa !== pb) return pa - pb;
    return (b.data.end ?? b.data.start).localeCompare(a.data.end ?? a.data.start);
  });
}

/** Apps that are live in a store right now: every project with an App Store, Google Play or Huawei link. */
export async function liveAppCount(): Promise<number> {
  return (await getCollection('projects')).filter((p) => ['appStore', 'playStore', 'huawei'].some((k) => p.data.links?.[k])).length;
}

/** Apps made at work (phone, tablet, web or Mac), counted from the projects section. */
export async function productionAppCount(): Promise<number> {
  const apps = ['ios', 'android', 'web', 'mac'];
  return (await getCollection('projects')).filter((p) => p.data.types.includes('work') && p.data.platforms.some((x) => apps.includes(x))).length;
}

/** Fills {apps} and {live} in a text with the counts from the projects section. */
export async function withAppCounts(text: string): Promise<string> {
  const [apps, live] = await Promise.all([productionAppCount(), liveAppCount()]);
  return text.replaceAll('{apps}', String(apps)).replaceAll('{live}', String(live));
}

export async function pinnedProjects(): Promise<Project[]> {
  return (await allProjects()).filter((p) => p.data.pinned);
}

/** The stack, without platform names (the bookmarks already show where an app runs). */
const PLATFORM_WORDS = new Set(['ios', 'android', 'web', 'desktop', 'mac', 'macos']);
export const stackOf = (p: Project) => p.data.tech.filter((t) => !PLATFORM_WORDS.has(t.toLowerCase()));

export const projectUrl = (p: Project) => `/work/${p.id}`;

/** Programming languages a project uses, read from its tech list (v3's rule: Flutter means Dart). */
const LANGUAGE_OF: [RegExp, string][] = [
  [/^(dart|flutter.*)$/i, 'Dart'], [/^(javascript|p5\.js|react.*)$/i, 'JavaScript'], [/^typescript$/i, 'TypeScript'],
  [/^java( swing)?$/i, 'Java'], [/^c#$/i, 'C#'], [/^t?sql$/i, 'SQL'], [/^html$/i, 'HTML'], [/^css$/i, 'CSS'], [/^scratch$/i, 'Scratch'],
];
export function languagesOf(p: Project): string[] {
  const out = new Set<string>();
  for (const t of p.data.tech) for (const [re, lang] of LANGUAGE_OF) if (re.test(t)) out.add(lang);
  return [...out];
}

/** Roles worth filtering by (v3 left "Artist" out). */
export const rolesOf = (p: Project) => p.data.roles.filter((r) => r !== 'Artist');

/** A value as a URL- and attribute-safe word: "Team Lead" → "team-lead", "C#" → "csharp". */
export const slugify = (v: string) => v.toLowerCase().replace(/#/g, 'sharp').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
