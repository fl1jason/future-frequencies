// Radio show settings. The Listen Live page and the "on air" indicators read from here.
//
// Working assumptions (Dec 2026): the show will run for 2 hours on Friday evenings on Vibe25 Radio.
// The exact start time and first show date are not confirmed yet.

export const radio = {
  station: 'Vibe25 Radio',
  stationUrl: 'https://www.vibe25radio.com/',
  scheduleUrl: 'https://www.vibe25radio.com/schedule.php',
  // Vibe25 publishes past shows here.
  listenAgainUrl: 'https://www.mixcloud.com/Vibe25Radio/',

  // TODO(client): confirm the show's name.
  showName: 'The Sound Man Show',

  // 0 = Sunday … 5 = Friday
  dayOfWeek: 5,
  // 24-hour UK time. TODO(client): placeholder until the slot is confirmed.
  startTime: '20:00',
  durationMinutes: 120,
  timeZone: 'Europe/London',

  // 'YYYY-MM-DD' of the first show. While null the page shows "coming soon" instead of a countdown.
  firstShowDate: null as string | null,

  // Direct audio stream (e.g. an Icecast/Shoutcast .mp3 or .aac URL from the station).
  // While empty, the live state links listeners to the Vibe25 website instead of playing in-page.
  streamUrl: '',
};

export type RadioState = 'live' | 'scheduled' | 'coming-soon';

export interface RadioStatus {
  state: RadioState;
  /** Start of the current (if live) or next show, in ms since epoch. Null when no date is set. */
  start: number | null;
  end: number | null;
}

const DAY_MS = 24 * 60 * 60 * 1000;

/** Wall-clock parts for an instant in a given time zone. */
function zonedParts(ts: number, timeZone: string) {
  const fmt = new Intl.DateTimeFormat('en-GB', {
    timeZone,
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hourCycle: 'h23',
  });
  const parts = Object.fromEntries(fmt.formatToParts(new Date(ts)).map((p) => [p.type, p.value]));
  return {
    year: Number(parts.year),
    month: Number(parts.month),
    day: Number(parts.day),
    hour: Number(parts.hour),
    minute: Number(parts.minute),
    second: Number(parts.second),
  };
}

/** Converts a wall-clock date and time in `timeZone` to an epoch timestamp (DST-aware). */
function zonedTimeToUtc(year: number, month: number, day: number, time: string, timeZone: string) {
  const [hour, minute] = time.split(':').map(Number);
  const guess = Date.UTC(year, month - 1, day, hour, minute);
  const p = zonedParts(guess, timeZone);
  const offset = Date.UTC(p.year, p.month - 1, p.day, p.hour, p.minute, p.second) - guess;
  return guess - offset;
}

export function getRadioStatus(now: number = Date.now()): RadioStatus {
  const { dayOfWeek, startTime, durationMinutes, timeZone, firstShowDate } = radio;
  const duration = durationMinutes * 60 * 1000;

  if (!firstShowDate) {
    return { state: 'coming-soon', start: null, end: null };
  }

  const [fy, fm, fd] = firstShowDate.split('-').map(Number);
  const firstStart = zonedTimeToUtc(fy, fm, fd, startTime, timeZone);

  if (now < firstStart) {
    return { state: 'scheduled', start: firstStart, end: firstStart + duration };
  }

  return getWeeklySlot(now);
}

/** The current or next weekly slot, ignoring the first-show date. */
export function getWeeklySlot(now: number = Date.now()): RadioStatus {
  const { dayOfWeek, startTime, durationMinutes, timeZone } = radio;
  const duration = durationMinutes * 60 * 1000;
  // Look from yesterday forward a week for the first show that hasn't finished yet.
  const today = zonedParts(now, timeZone);
  for (let offset = -1; offset <= 7; offset++) {
    const d = new Date(Date.UTC(today.year, today.month - 1, today.day) + offset * DAY_MS);
    if (d.getUTCDay() !== dayOfWeek) continue;
    const start = zonedTimeToUtc(d.getUTCFullYear(), d.getUTCMonth() + 1, d.getUTCDate(), startTime, timeZone);
    const end = start + duration;
    if (end <= now) continue;
    return { state: now >= start ? 'live' : 'scheduled', start, end };
  }

  return { state: 'coming-soon', start: null, end: null };
}

/** Human-readable slot, e.g. "Fridays, 8–10pm UK time". */
export function formatSlot(): string {
  const days = ['Sundays', 'Mondays', 'Tuesdays', 'Wednesdays', 'Thursdays', 'Fridays', 'Saturdays'];
  const [h, m] = radio.startTime.split(':').map(Number);
  const endTotal = h * 60 + m + radio.durationMinutes;
  const fmt = (hour: number, minute: number, withSuffix: boolean) => {
    const h12 = ((hour + 11) % 12) + 1;
    const suffix = withSuffix ? (hour % 24 < 12 ? 'am' : 'pm') : '';
    return `${h12}${minute ? `:${String(minute).padStart(2, '0')}` : ''}${suffix}`;
  };
  const endH = Math.floor(endTotal / 60) % 24;
  const sameHalf = h < 12 === endH < 12;
  return `${days[radio.dayOfWeek]}, ${fmt(h, m, !sameHalf)}–${fmt(endH, endTotal % 60, true)} UK time`;
}
