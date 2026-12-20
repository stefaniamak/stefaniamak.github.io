// Structured data (schema.org JSON-LD) shared by the pages. Every page points at the same Person
// by its @id, so search engines and AI tools tie the talks, projects and profile to one person.
import { sameAs, EMAIL } from '../data/links';

export const SITE = 'https://stefaniamak.github.io';
export const PERSON_ID = `${SITE}/#person`;
export const personRef = { '@type': 'Person', '@id': PERSON_ID, name: 'Stefania Makrygiannaki', url: `${SITE}/` };

export const person = {
  '@type': 'Person',
  '@id': PERSON_ID,
  name: 'Stefania Makrygiannaki',
  jobTitle: 'Senior Flutter engineer',
  description: 'Senior Flutter engineer in Lyngby, Denmark, who builds Flutter apps for iOS, Android and the web and speaks about them.',
  url: `${SITE}/`,
  email: `mailto:${EMAIL}`,
  image: `${SITE}/og.jpg`,
  homeLocation: { '@type': 'Place', name: 'Lyngby, Denmark' },
  address: { '@type': 'PostalAddress', addressLocality: 'Lyngby', addressCountry: 'DK' },
  alumniOf: { '@type': 'CollegeOrUniversity', name: 'International Hellenic University', url: 'https://www.ihu.gr/' },
  knowsAbout: ['Flutter', 'Dart', 'Flutter Web', 'Mobile app development', 'CustomPainter', 'Isolates'],
  sameAs,
};

export const website = {
  '@type': 'WebSite',
  '@id': `${SITE}/#website`,
  url: `${SITE}/`,
  name: 'Stefania Makrygiannaki',
  inLanguage: 'en',
  publisher: personRef,
};

/** Wraps nodes in one @graph with the shared @context. */
export const graph = (...nodes: Record<string, unknown>[]) => ({ '@context': 'https://schema.org', '@graph': nodes });

/** A meta description Google shows whole: cut at a word, under 160 characters. */
export function metaDescription(text: string, max = 158): string {
  const clean = text.replace(/\s+/g, ' ').trim();
  if (clean.length <= max) return clean;
  return clean.slice(0, max - 1).replace(/[\s,;:.–-]+\S*$/, '') + '…';
}

/** A page title with the name after it, unless that makes it too long for search results. */
export const pageTitle = (name: string) => {
  const full = `${name} · Stefania Makrygiannaki`;
  return full.length <= 62 ? full : name;
};
