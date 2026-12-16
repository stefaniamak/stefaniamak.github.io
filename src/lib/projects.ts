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

export async function pinnedProjects(): Promise<Project[]> {
  return (await allProjects()).filter((p) => p.data.pinned);
}

/** The stack, without platform names (the bookmarks already show where an app runs). */
const PLATFORM_WORDS = new Set(['ios', 'android', 'web', 'desktop', 'mac', 'macos']);
export const stackOf = (p: Project) => p.data.tech.filter((t) => !PLATFORM_WORDS.has(t.toLowerCase()));

export const projectUrl = (p: Project) => `/work/${p.id}`;
