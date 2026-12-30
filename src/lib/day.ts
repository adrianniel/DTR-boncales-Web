const MANILA_OFFSET_MS = 8 * 3_600_000;
const DAY_MS = 86_400_000;

const utc = (day: string) => new Date(`${day}T00:00:00Z`);
const iso = (date: Date) => date.toISOString().slice(0, 10);
const format = (day: string, options: Intl.DateTimeFormatOptions) =>
  new Intl.DateTimeFormat('en-US', { timeZone: 'UTC', ...options }).format(utc(day));

/** Now in the Philippines, also when the phone is set to another place. */
export function manilaNow(now = new Date()): { day: string; minute: number } {
  const text = new Date(now.getTime() + MANILA_OFFSET_MS).toISOString();
  return {
    day: text.slice(0, 10),
    minute: Number(text.slice(11, 13)) * 60 + Number(text.slice(14, 16)),
  };
}

export const addDays = (day: string, days: number) =>
  iso(new Date(utc(day).getTime() + days * DAY_MS));

/** All days from the first to the last. */
export function daysBetween(from: string, to: string): string[] {
  const days = [];
  for (let day = from; day <= to; day = addDays(day, 1)) days.push(day);
  return days;
}

/** Monday to Sunday of the week that holds this day; -1 is the week before. */
export function weekOf(day: string, shift = 0): { from: string; to: string } {
  const sinceMonday = (utc(day).getUTCDay() + 6) % 7;
  const from = addDays(day, shift * 7 - sinceMonday);
  return { from, to: addDays(from, 6) };
}

/** "Monday, December 28" */
export const longDay = (day: string) =>
  format(day, { weekday: 'long', month: 'long', day: 'numeric' });
/** "December 28" */
export const monthDay = (day: string) => format(day, { month: 'long', day: 'numeric' });
/** "Mon 28" */
export const shortDay = (day: string) =>
  `${format(day, { weekday: 'short' })} ${format(day, { day: 'numeric' })}`;
export const weekdayShort = (day: string) => format(day, { weekday: 'short' });
export const dayNumber = (day: string) => format(day, { day: 'numeric' });

/** "December 21 to 27", or "December 28 to January 3" */
export function rangeText(from: string, to: string): string {
  if (from === to) return monthDay(from);
  return from.slice(0, 7) === to.slice(0, 7)
    ? `${monthDay(from)} to ${dayNumber(to)}`
    : `${monthDay(from)} to ${monthDay(to)}`;
}
