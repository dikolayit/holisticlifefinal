import { getCollection } from 'astro:content';

export const statusLabel = { 'booking-open': 'Booking open', 'fully-booked': 'Fully booked', past: 'Past event' } as const;
export const formatLabel: Record<string, string> = { online: 'Online', 'in-person': 'In person' };

export async function allEvents() {
  const list = await getCollection('events');
  return list.sort((a, b) => (a.data.start || '9999').localeCompare(b.data.start || '9999'));
}
export async function upcomingEvents() {
  return (await allEvents()).filter(e => e.data.status !== 'past');
}

// Даты хранятся как YYYY-MM-DD; читаем как UTC, чтобы число не «съезжало».
const fmt = new Intl.DateTimeFormat('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });
export function dateRange(start?: string | null, end?: string | null, st?: string | null, et?: string | null): string {
  if (!start) return '';
  const a = fmt.format(new Date(start));
  if (!end || end === start) return `${a}${st ? ', ' + st : ''}${et ? ' – ' + et : ''}`;
  return `${a}${st ? ', ' + st : ''} – ${fmt.format(new Date(end))}${et ? ', ' + et : ''}`;
}
export function typeLine(d: { eventType?: string | null; format?: string | null }): string {
  return [d.eventType, d.format ? formatLabel[d.format] : ''].filter(Boolean).join(' · ');
}
