// Project images: the app icon and phone screenshots taken from each project's store pages.
// They live in src/assets/projects/<slug>/ (icon.*, shot-01.*, …). That folder is git-ignored
// until Stefania approves the images, so a build without it simply shows no images.
import type { ImageMetadata } from 'astro';

const files = import.meta.glob<ImageMetadata>('../assets/projects/*/*.{png,jpg,jpeg,webp}', { eager: true, import: 'default' });

export interface ProjectMedia { icon?: ImageMetadata; shots: ImageMetadata[] }

export function mediaFor(slug: string): ProjectMedia {
  const mine = Object.entries(files)
    .filter(([path]) => path.split('/').at(-2) === slug)
    .sort(([a], [b]) => a.localeCompare(b));
  const name = (path: string) => path.split('/').at(-1) ?? '';
  return {
    icon: mine.find(([p]) => name(p).startsWith('icon'))?.[1],
    shots: mine.filter(([p]) => name(p).startsWith('shot')).map(([, img]) => img),
  };
}

// Talk pictures: src/assets/talks/<id>/card.* (the event's speaker card), agenda.* (the event's
// programme poster) and slide-NN.* (slide previews).
const talkFiles = import.meta.glob<ImageMetadata>('../assets/talks/*/*.{png,jpg,jpeg,webp}', { eager: true, import: 'default' });

export interface TalkMedia { card?: ImageMetadata; agenda?: ImageMetadata; slides: ImageMetadata[] }

export function talkMediaFor(id: string): TalkMedia {
  const mine = Object.entries(talkFiles)
    .filter(([path]) => path.split('/').at(-2) === id)
    .sort(([a], [b]) => a.localeCompare(b));
  const name = (path: string) => path.split('/').at(-1) ?? '';
  return {
    card: mine.find(([p]) => name(p).startsWith('card'))?.[1],
    agenda: mine.find(([p]) => name(p).startsWith('agenda'))?.[1],
    slides: mine.filter(([p]) => name(p).startsWith('slide')).map(([, img]) => img),
  };
}
