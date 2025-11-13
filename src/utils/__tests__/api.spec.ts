import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';

describe('apiUrl + getJson', () => {
  beforeEach(() => {
    // @ts-ignore
    globalThis.fetch = vi.fn();
  });
  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('passes through absolute urls', async () => {
    const { apiUrl } = await import('@/utils/api');
    expect(apiUrl('https://example.com/x')).toBe('https://example.com/x');
  });

  it('prefixes with /api by default', async () => {
    const { apiUrl } = await import('@/utils/api');
    expect(apiUrl('dogs')).toBe('/api/dogs');
    expect(apiUrl('/dogs')).toBe('/api/dogs');
  });

  it('getJson ok', async () => {
    const { getJson } = await import('@/utils/api');
    // @ts-ignore
    fetch.mockResolvedValueOnce({ ok: true, json: () => Promise.resolve({ a: 1 }) });
    const data = await getJson<{ a: number }>('dogs');
    expect(data.a).toBe(1);
  });

  it('getJson error contains status and url', async () => {
    const { getJson } = await import('@/utils/api');
    // @ts-ignore
    fetch.mockResolvedValueOnce({ ok: false, status: 404, statusText: 'Not Found', text: () => Promise.resolve('missing') });
    await expect(getJson('dogs')).rejects.toThrowError(/GET \/api\/dogs failed: 404 Not Found - missing/);
  });
});

