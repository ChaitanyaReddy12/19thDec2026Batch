import { test, expect } from '@playwright/test';

export function isAnagram(first: string, second: string): boolean {
  const normalize = (value: string): string[] =>
    value
      .toLowerCase()
      .replace(/[^a-z]/g, '')
      .split('')
      .sort();

  return normalize(first).join('') === normalize(second).join('');
}

test.describe('Anagram Program', () => {
  test('Verify anagram matching behavior', () => {
    expect(isAnagram('listen', 'silent')).toBe(true);
    expect(isAnagram('hello', 'world')).toBe(false);
    expect(isAnagram('Dormitory', 'dirty room')).toBe(true);
    expect(isAnagram('A gentleman', 'Elegant man')).toBe(true);
    expect(isAnagram('abc', 'abcd')).toBe(false);
  });
});
