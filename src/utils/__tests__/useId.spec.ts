import { describe, it, expect } from 'vitest';
import { useId } from '@/utils/useId';

describe('useId', () => {
  it('generates unique ids with prefix', () => {
    const id1 = useId('dog');
    const id2 = useId('dog');
    expect(id1).toMatch(/^dog-\d+-[a-z0-9-]{4,}$/i);
    expect(id2).toMatch(/^dog-\d+-[a-z0-9-]{4,}$/i);
    expect(id1).not.toBe(id2);
  });
});

