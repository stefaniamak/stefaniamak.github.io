// /llms.txt: a plain-text summary of the site for AI tools (llmstxt.org). Built from the same data
// as the pages, so it never says something the site doesn't.
import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { allProjects, projectUrl, withAppCounts, PLATFORM_LABEL, TYPE_LABEL } from '../lib/projects';
import { offers, bios } from '../data/speaking';
import { links, EMAIL } from '../data/links';
import { SITE } from '../lib/schema';

export const GET: APIRoute = async () => {
  const projects = await allProjects();
  const order = ['weare8', 'atcom', 'smartup', 'gsoc-2020', 'gsoc-2019'];
  const jobs = (await getCollection('experience')).sort((a, b) => order.indexOf(a.id) - order.indexOf(b.id));
  const talks = (await getCollection('talks')).sort((a, b) => b.data.date.localeCompare(a.data.date));
  const education = (await getCollection('education')).filter((e) => e.id !== 'high-school');

  const lines = [
    '# Stefania Makrygiannaki',
    '',
    `> ${await withAppCounts(bios.short)}`,
    '',
    `- Contact: ${EMAIL}`,
    `- Invite her to speak: ${SITE}/speaking#invite`,
    `- LinkedIn: ${links.linkedin}`,
    `- GitHub: ${links.github}`,
    '',
    '## Pages',
    '',
    `- [Home](${SITE}/): who she is, experience, pinned projects, speaking and education`,
    `- [About](${SITE}/about): her story, every job, education and teaching`,
    `- [Projects](${SITE}/work): all ${projects.length} projects, filterable by type, platform and company`,
    `- [Speaking](${SITE}/speaking): talks and workshops she offers, past talks and a speaker kit`,
    `- [Speaker one-sheet (PDF)](${SITE}/speaking/stefania-makrygiannaki-one-sheet.pdf)`,
    '',
    '## Experience',
    '',
    ...jobs.map((j) => `- ${j.data.role} at ${j.data.company} (${j.data.dates}, ${j.data.place}): ${j.data.summary}`),
    '',
    '## Education',
    '',
    ...education.map((e) => `- ${e.data.degree}, ${e.data.school} (${e.data.dates})`),
    '',
    '## Talks given',
    '',
    ...talks.map((t) => `- [${t.data.title}](${SITE}/speaking/${t.id}): ${t.data.format}, ${t.data.event}, ${t.data.date}. ${t.data.summary ?? ''}`.trim()),
    '',
    '## Talks and workshops on offer',
    '',
    ...offers.map((o) => `- [${o.title}](${SITE}/speaking#${o.id}) (${o.kind}${o.subtitle ? `: ${o.subtitle}` : ''}). Audience: ${o.audience}`),
    '',
    '## Projects',
    '',
    ...projects.map((p) => {
      const d = p.data;
      const meta = [d.types.map((x) => TYPE_LABEL[x] ?? x).join(', '), d.platforms.map((x) => PLATFORM_LABEL[x] ?? x).join(', ')].filter(Boolean).join(' · ');
      return `- [${d.name}](${SITE}${projectUrl(p)}) (${meta}): ${d.summary}`;
    }),
    '',
  ];
  return new Response(lines.join('\n'), { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
