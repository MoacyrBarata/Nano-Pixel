import { describe, it, expect } from 'vitest';
import { cn } from './utils';

describe('cn utility', () => {
  it('merges tailwind classes correctly', () => {
    const result = cn('px-2 py-2', 'px-4');
    expect(result).toBe('py-2 px-4');
  });

  it('handles conditional classes', () => {
    const isActive = true;
    const result = cn('base', isActive && 'active', !isActive && 'hidden');
    expect(result).toBe('base active');
  });

  it('handles undefined and null values', () => {
    const result = cn('base', undefined, null, false, 'extra');
    expect(result).toBe('base extra');
  });
});
