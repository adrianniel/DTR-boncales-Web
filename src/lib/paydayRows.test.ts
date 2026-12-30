import { expect, test } from 'vitest';
import type { PaydayPerson } from '../types/owner';
import { paydayRows } from './paydayRows';

const person = (name: string, minutes: number, amount: number) =>
  ({
    name,
    dailyRate: 500,
    since: '2026-12-21',
    days: 1,
    minutes,
    overtimeMinutes: 0,
    amount,
  }) as PaydayPerson;

test('one line per employee and an exact total', () => {
  const rows = paydayRows([person('Ana', 381, 396.88), person('Juan', 480, 500.1)]);
  expect(rows[1]).toEqual(['Ana', 500, '2026-12-21', 1, 6.35, 0, 396.88]);
  expect(rows.at(-1)?.at(-1)).toBe(896.98);
});
