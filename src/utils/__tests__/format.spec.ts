import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { formatBytes, formatTimeAgo, formatElapsedTime } from '@/utils/format';

describe('formatBytes', () => {
  it('formats zero', () => {
    expect(formatBytes(0)).toBe('0 B');
  });
  it('formats bytes < KB', () => {
    expect(formatBytes(512)).toBe('512 B');
  });
  it('formats KB', () => {
    expect(formatBytes(1024)).toBe('1 KB');
    expect(formatBytes(1536)).toBe('1.5 KB');
  });
  it('formats MB and GB', () => {
    expect(formatBytes(1024 * 1024)).toBe('1 MB');
    expect(formatBytes(5 * 1024 * 1024 * 1024)).toBe('5 GB');
  });
});

describe('time helpers', () => {
  const now = new Date('2024-01-01T12:00:00Z');
  beforeEach(() => {
    vi.useFakeTimers();
    vi.setSystemTime(now);
  });
  afterEach(() => {
    vi.useRealTimers();
  });

  it('formatTimeAgo - just now and minutes/hours/days', () => {
    expect(formatTimeAgo(new Date('2024-01-01T11:59:40Z'))).toBe('Just now');
    expect(formatTimeAgo(new Date('2024-01-01T11:45:00Z'))).toBe('15m ago');
    expect(formatTimeAgo(new Date('2024-01-01T10:00:00Z'))).toBe('2h ago');
    expect(formatTimeAgo(new Date('2023-12-30T12:00:00Z'))).toBe('2d ago');
  });

  it('formatElapsedTime - seconds/minutes/hours', () => {
    expect(formatElapsedTime('2024-01-01T11:59:50Z', now.getTime())).toBe('10s');
    expect(formatElapsedTime('2024-01-01T11:30:10Z', now.getTime())).toBe('29m 50s');
    expect(formatElapsedTime('2024-01-01T09:10:00Z', now.getTime())).toBe('2h 50m');
  });
});

