import { expect, test } from 'vitest';
import { daysBetween, longDay, manilaNow, rangeText, shortDay, weekOf } from './day';

test('the day in the Philippines, whatever the phone is set to', () => {
  expect(manilaNow(new Date('2026-12-28T16:05:00Z'))).toEqual({ day: '2026-12-29', minute: 5 });
});

test('a week is Monday to Sunday', () => {
  const week = { from: '2026-12-28', to: '2027-01-03' };
  expect(weekOf('2026-12-28')).toEqual(week);
  expect(weekOf('2027-01-03')).toEqual(week);
  expect(weekOf('2026-12-28', -1)).toEqual({ from: '2026-12-21', to: '2026-12-27' });
});

test('days in words', () => {
  expect(longDay('2026-12-28')).toBe('Monday, December 28');
  expect(shortDay('2026-12-28')).toBe('Mon 28');
  expect(rangeText('2026-12-21', '2026-12-27')).toBe('December 21 to 27');
  expect(rangeText('2026-12-28', '2027-01-03')).toBe('December 28 to January 3');
  expect(daysBetween('2026-12-30', '2027-01-01')).toHaveLength(3);
});
