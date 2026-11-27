import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

// Всё, кроме title, необязательно. Пустое поле на сайте не показывается.
const s = z.string().nullish();
// Decap пишет даты как 2026-12-01 без кавычек, и Astro читает их как Date. Приводим обратно к тексту YYYY-MM-DD.
const day = z.union([z.string(), z.date()]).nullish().transform(v => (v instanceof Date ? v.toISOString().slice(0, 10) : v));
const events = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/events' }),
  schema: z.object({
    title: z.string(),
    eventType: s, format: s,
    status: z.enum(['booking-open', 'fully-booked', 'past']).default('booking-open'),
    cover: s, coverAlt: s,
    start: day, end: day, startTime: s, endTime: s,
    location: s, summary: s,
    gallery: z.array(z.object({ image: z.string(), alt: s })).nullish(),
    prices: z.array(z.object({ label: z.string(), amount: z.string(), note: s })).nullish(),
    bookingLink: s,
    faq: z.array(z.object({ question: z.string(), answer: z.string() })).nullish(),
    policyLink: s,
  }),
});
const reviews = defineCollection({
  loader: glob({ pattern: '**/*.json', base: './src/content/reviews' }),
  schema: z.object({
    title: s, text: s, photoAlt: s,
    name: s, source: s, sourceUrl: s,
    categories: z.array(z.string()).nullish(),
    photo: s,
  }),
});
export const collections = { events, reviews };
