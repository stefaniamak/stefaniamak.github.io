// Every outside link on the site, in one place.
export const EMAIL = 'stefania.makrygiannaki@gmail.com';
export const STEFCODED_EMAIL = 'hello.stefcoded@gmail.com';

export const links = {
  email: `mailto:${EMAIL}`,
  talkEmail: `mailto:${EMAIL}?subject=${encodeURIComponent('Talk or workshop')}`,
  linkedin: 'https://www.linkedin.com/in/stefaniamak/',
  github: 'https://github.com/stefaniamak',
  behance: 'https://www.behance.net/stefaniamak',
  medium: 'https://medium.com/@stefaniamak',
  cvProfessional: 'https://resume.io/r/WQh2S2C0O',
  cvAcademic: 'https://resume.io/r/MczLrDcym',
  instagram: 'https://www.instagram.com/stefcoded/',
  tiktok: 'https://www.tiktok.com/@stefcoded',
  youtube: 'https://www.youtube.com/@stefcoded',
  stefcodedEmail: `mailto:${STEFCODED_EMAIL}`,
  linktreeDev: 'https://linktr.ee/stefania.makrygiannaki',
  linktreeArt: 'https://linktr.ee/stefaniamak',
} as const;

export const sameAs = [links.linkedin, links.github, links.behance, links.medium, links.instagram, links.youtube, links.tiktok];
