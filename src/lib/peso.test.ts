import { expect, test } from 'vitest';
import { peso, rateText } from './peso';

test('money in pesos', () => {
  expect(peso(2408.33)).toBe('₱2,408.33');
  expect(rateText(500)).toBe('₱500');
  expect(rateText(533.5)).toBe('₱533.50');
});
