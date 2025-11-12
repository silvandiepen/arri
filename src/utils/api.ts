const API_BASE = (import.meta as any).env?.VITE_API_BASE || '/api';

export function apiUrl(path: string): string {
  if (/^https?:\/\//i.test(path)) return path;
  const base = String(API_BASE).replace(/\/$/, '');
  const p = String(path).replace(/^\//, '');
  return `${base}/${p}`;
}

export async function getJson<T>(path: string, init?: RequestInit): Promise<T> {
  const url = apiUrl(path);
  const res = await fetch(url, {
    headers: {
      'Accept': 'application/json',
    },
    ...init,
  });
  if (!res.ok) {
    const text = await res.text().catch(() => '');
    throw new Error(`GET ${url} failed: ${res.status} ${res.statusText}${text ? ` - ${text}` : ''}`);
  }
  return res.json() as Promise<T>;
}

