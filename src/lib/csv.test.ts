import { expect, test } from 'vitest';
import { toCsv } from './csv';

test('commas and quotes stay inside their cell', () => {
  expect(toCsv([['Lopez, Ana', 'say "hi"', 480.5, null]])).toBe('"Lopez, Ana","say ""hi""",480.5,');
});

test('a name cannot run as an Excel formula', () => {
  expect(toCsv([['=1+1', -250]])).toBe("'=1+1,-250");
});
