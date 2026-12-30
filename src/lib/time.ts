const DAY = 1440;

/** Minutes from midnight as the clock shows it: 485 is "8:05 AM". */
export function clockTime(minute: number): string {
  const inDay = minute % DAY;
  const hour = Math.floor(inDay / 60);
  const text = `${hour % 12 || 12}:${String(inDay % 60).padStart(2, '0')} ${hour < 12 ? 'AM' : 'PM'}`;
  return minute >= DAY ? `${text}, next day` : text;
}

/** A length of time: 492 is "8 h 12 m". */
export function hoursText(minutes: number): string {
  const size = Math.abs(minutes);
  const text = `${Math.floor(size / 60)} h ${String(size % 60).padStart(2, '0')} m`;
  return minutes < 0 ? `-${text}` : text;
}

/** For the browser's own time field, which uses 24 hours: 1020 is "17:00". */
export const toTimeField = (minute: number | null | undefined): string =>
  minute === null || minute === undefined
    ? ''
    : `${String(Math.floor((minute % DAY) / 60)).padStart(2, '0')}:${String(minute % 60).padStart(2, '0')}`;

/** Minutes from midnight, or null when the field is empty. */
export function fromTimeField(text: string): number | null {
  const match = /^(\d{2}):(\d{2})/.exec(text);
  return match ? Number(match[1]) * 60 + Number(match[2]) : null;
}

/** "15 minutes", "1 hour", "1 hour 30 minutes". */
export function lengthText(minutes: number): string {
  const hours = Math.floor(minutes / 60);
  const rest = minutes % 60;
  const parts = [
    hours && `${hours} hour${hours === 1 ? '' : 's'}`,
    (rest || !hours) && `${rest} minute${rest === 1 ? '' : 's'}`,
  ];
  return parts.filter(Boolean).join(' ');
}
