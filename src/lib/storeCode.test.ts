import { expect, test } from 'vitest';
import { codeFromScan, storeLink } from './storeCode';

test('the printed code is read back', () => {
  expect(codeFromScan(storeLink('Ab3-xY_9kQ2mZ7Lp', 'https://dtr.example'))).toBe(
    'Ab3-xY_9kQ2mZ7Lp',
  );
});

test('other QR codes are not ours', () => {
  expect(codeFromScan('https://example.com/menu')).toBeNull();
  expect(codeFromScan('WIFI:S:Store;T:WPA;P:secret;;')).toBeNull();
});
