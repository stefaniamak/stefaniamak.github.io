import { defineCollection } from 'astro:content';
import { glob, file } from 'astro/loaders';
import { z } from 'astro/zod';

const platform = z.enum(['ios', 'android', 'web', 'desktop', 'mac']);

const projects = defineCollection({
  loader: glob({ pattern: '*.yaml', base: './src/content/projects' }),
  schema: z.object({
    name: z.string(),
    kind: z.string().optional(),
    summary: z.string(),
    description: z.string(),
    period: z.string(),
    start: z.string().regex(/^\d{4}-\d{2}$/),
    end: z.string().regex(/^\d{4}-\d{2}$/).optional(),
    types: z.array(z.enum(['work', 'personal', 'academic'])).min(1),
    platforms: z.array(platform),
    roles: z.array(z.string()),
    teamSize: z.number().optional(),
    /** Says what teamSize counts when it needs saying, e.g. a feature team inside a bigger one. */
    teamNote: z.string().optional(),
    tech: z.array(z.string()),
    company: z.string().optional(),
    status: z.string().optional(),
    pinned: z.number().int().min(1).max(6).optional(),
    pinLine: z.string().optional(),
    bookmark: z.literal('gold').optional(),
    contribution: z.string().optional(),
    approach: z.string().optional(),
    process: z.string().optional(),
    highlights: z.array(z.string()),
    features: z.array(z.string()),
    links: z.record(z.string(), z.url()).optional(),
  }),
});

const experience = defineCollection({
  loader: file('src/data/experience.yaml'),
  schema: z.object({
    company: z.string(), role: z.string(), place: z.string(), dates: z.string(),
    summary: z.string(), details: z.array(z.string()),
    highlights: z.array(z.string()).optional(), url: z.url().optional(),
  }),
});

const education = defineCollection({
  loader: file('src/data/education.yaml'),
  schema: z.object({ school: z.string(), degree: z.string(), dates: z.string(), details: z.array(z.string()), url: z.url().optional() }),
});

const talks = defineCollection({
  loader: file('src/data/talks.yaml'),
  schema: z.object({
    format: z.enum(['Talk', 'Workshop', 'Lightning talk', 'Panel']), title: z.string(), length: z.string().optional(),
    event: z.string(), organiser: z.string().optional(), place: z.string(), date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
    summary: z.string().optional(),
    /** A shorter summary for search results (under 160 characters). */
    metaDescription: z.string().optional(),
    eventAbout: z.string().optional(), eventTime: z.string().optional(), programme: z.array(z.string()).optional(), slot: z.string().optional(),
    url: z.url().optional(), slides: z.string().optional(), video: z.url().optional(), code: z.url().optional(), demo: z.url().optional(),
  }),
});

const teaching = defineCollection({
  loader: file('src/data/teaching.yaml'),
  schema: z.object({ role: z.string(), org: z.string(), dates: z.string(), summary: z.string() }),
});

export const collections = { projects, experience, education, talks, teaching };
