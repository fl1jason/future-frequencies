// Upcoming appearances and The Show events. Add new events here; past ones drop off automatically
// once their date has passed (events without a confirmed date always show).

export interface Event {
  id: string;
  title: string;
  /** 'YYYY-MM-DD' once confirmed, otherwise null */
  date: string | null;
  /** What to display, e.g. '20 February 2027' or 'February 2027' */
  dateLabel: string;
  time?: string;
  venue?: string;
  location: string;
  description: string;
  ticketUrl?: string;
  infoUrl?: string;
}

export const events: Event[] = [
  {
    id: 'kenilworth-fringe-2027',
    title: 'Kenilworth Fringe Festival',
    date: null, // TODO(client): exact date, venue, set time and ticket link
    dateLabel: 'February 2027',
    location: 'Kenilworth, Warwickshire',
    description:
      'Ess brings deep, organic house and proper sound to Kenilworth Fringe. Full details and tickets to follow.',
  },
];

/** Upcoming events, soonest first. Built at deploy time, so rebuild to drop past events. */
export function getUpcomingEvents(today: Date = new Date()): Event[] {
  const todayStr = today.toISOString().slice(0, 10);
  return events
    .filter((e) => !e.date || e.date >= todayStr)
    .sort((a, b) => (a.date ?? '9999').localeCompare(b.date ?? '9999'));
}
