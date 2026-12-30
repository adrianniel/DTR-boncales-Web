import { expect, test } from 'vitest';
import { clockTime, fromTimeField, hoursText, lengthText, toTimeField } from './time';

test('clock times', () => {
  expect([0, 485, 720, 1020, 1439].map(clockTime)).toEqual([
    '12:00 AM',
    '8:05 AM',
    '12:00 PM',
    '5:00 PM',
    '11:59 PM',
  ]);
  expect(clockTime(1500)).toBe('1:00 AM, next day');
});

test('lengths of time', () => {
  expect(hoursText(492)).toBe('8 h 12 m');
  expect(hoursText(-240)).toBe('-4 h 00 m');
  expect([1, 15, 60, 90, 0].map(lengthText)).toEqual([
    '1 minute',
    '15 minutes',
    '1 hour',
    '1 hour 30 minutes',
    '0 minutes',
  ]);
});

test('the time field and back', () => {
  expect(toTimeField(485)).toBe('08:05');
  expect(fromTimeField('17:00')).toBe(1020);
  expect(toTimeField(null)).toBe('');
  expect(fromTimeField('')).toBeNull();
});
