// Netlify Function (TypeScript): /api/dogs -> /.netlify/functions/dogs
// Provides search, filter, sort, and pagination over a local JSON dataset.

import fs from 'node:fs';
import path from 'node:path';
// Avoid import.meta/url in CJS builds; resolve via known dev/serve locations.

type Event = {
  rawQuery?: string;
  multiValueQueryStringParameters?: Record<string, string[] | undefined>;
  queryStringParameters?: Record<string, string | undefined>;
  headers?: Record<string, string | undefined>;
};

type Response = {
  statusCode: number;
  headers?: Record<string, string>;
  body: string;
};

export const handler = async (event: Event): Promise<Response> => {
  try {
    // Resolve dataset path in common Netlify dev/serve/build locations
    const candidates = [
      // Netlify dev compiled function folder
      path.resolve(process.cwd(), '.netlify/functions-serve/dogs/data/dogs.json'),
      // Source repo location
      path.resolve(process.cwd(), 'netlify/functions/data/dogs.json'),
      // Public fallback (dev only)
      path.resolve(process.cwd(), 'public/api/dogs.json'),
    ];
    const dataPath = candidates.find((p) => fs.existsSync(p));
    if (!dataPath) {
      return json({ error: 'Dataset not found', tried: candidates }, 500);
    }
    const raw = fs.readFileSync(dataPath, 'utf-8');
    const dogs: any[] = JSON.parse(raw);

    const params = getSearchParams(event);

    let results = dogs.slice();

    const q = params.get('q');
    if (q && q.trim()) {
      const term = q.trim().toLowerCase();
      results = results.filter((d) => {
        const hay = `${d.name} ${d.bio} ${d.character} ${d.behaviour} ${(d.breeds||[]).join(' ')}`.toLowerCase();
        return hay.includes(term);
      });
    }

    const breedParams = params.getAll('breed');
    if (breedParams.length) {
      const set = new Set(breedParams.map((b) => (b || '').toLowerCase()));
      results = results.filter((d) => Array.isArray(d.breeds) && d.breeds.some((b: string) => set.has((b || '').toLowerCase())));
    }

    const isPurebred = params.get('isPurebred');
    if (isPurebred === 'true' || isPurebred === 'false' || isPurebred === 'null') {
      const val = isPurebred === 'null' ? null : isPurebred === 'true';
      results = results.filter((d) => d.isPurebred === val);
    }

    const energyParams = params.getAll('energyLevel');
    if (energyParams.length) {
      const allowed = new Set(energyParams);
      results = results.filter((d) => allowed.has(d.energyLevel));
    }

    (['goodWithKids','goodWithDogs','goodWithCats'] as const).forEach((key) => {
      const v = params.get(key);
      if (v === 'true' || v === 'false' || v === 'null') {
        const val = v === 'null' ? null : v === 'true';
        results = results.filter((d) => d[key] === val);
      }
    });

    const hasBirthDate = params.get('hasBirthDate');
    if (hasBirthDate === 'true' || hasBirthDate === 'false') {
      const want = hasBirthDate === 'true';
      results = results.filter((d) => Boolean(d.birthDate) === want);
    }

    // Sorting
    const sortBy = params.get('sortBy');
    const order = params.get('order') === 'asc' ? 1 : -1;
    if (sortBy === 'name') {
      results.sort((a, b) => a.name.localeCompare(b.name) * order);
    } else if (sortBy === 'intakeDate') {
      results.sort((a, b) => (a.intakeDate < b.intakeDate ? -1 : a.intakeDate > b.intakeDate ? 1 : 0) * order);
    }

    // Map images to reliable proxy URLs and enrich data
    const mapped = results.map((d) => ({
      ...d,
      image: ensureImageUrl(d, event),
      timeline: buildTimeline(d),
    }));

    const total = mapped.length;
    const limit = clampInt(params.get('limit')) ?? total;
    const offset = clampInt(params.get('offset')) ?? 0;
    const slice = mapped.slice(offset, offset + limit);

    return json(slice, 200, { 'X-Total-Count': String(total) });
  } catch (e) {
    return json({ error: 'Failed to serve dogs', details: String(e) }, 500);
  }
};

function json(body: unknown, status = 200, extra: Record<string, string> = {}): Response {
  return {
    statusCode: status,
    headers: {
      'Content-Type': 'application/json',
      'Access-Control-Allow-Origin': '*',
      ...extra,
    },
    body: JSON.stringify(body),
  };
}

function clampInt(v: string | null): number | null {
  if (v == null || v === '') return null;
  const n = Number(v);
  if (Number.isNaN(n) || n < 0) return null;
  return Math.floor(n);
}

function getSearchParams(event: Event): URLSearchParams {
  const rawQuery = event.rawQuery || '';
  if (rawQuery) return new URLSearchParams(rawQuery);
  const mv = event.multiValueQueryStringParameters || {};
  const sp = new URLSearchParams();
  const keys = Object.keys(mv);
  if (keys.length) {
    keys.forEach((k) => {
      (mv[k] || []).forEach((v) => sp.append(k, String(v)));
    });
    return sp;
  }
  const q = event.queryStringParameters || {};
  Object.entries(q).forEach(([k, v]) => {
    if (v != null) sp.set(k, String(v));
  });
  return sp;
}

function ensureImageUrl(d: any, event: Event): string {
  // Always serve via our image proxy for reliability
  const id = d?.id ?? Math.floor(Math.random() * 1e6);
  const breed = Array.isArray(d?.breeds) && d.breeds.length ? String(d.breeds[0]) : 'dog';
  const params = new URLSearchParams();
  params.set('id', String(id));
  params.set('breed', breed);
  params.set('width', '640');
  params.set('height', '420');
  const base = getFunctionsBaseUrl(event);
  return `${base}/dog-image?${params.toString()}`;
}

type TimelineEntry = {
  date: string;
  action: string;
};

function buildTimeline(d: any): TimelineEntry[] {
  if (Array.isArray(d?.timeline)) {
    return normalizeTimelineEntries(d.timeline);
  }
  const entries: TimelineEntry[] = [];
  const name = String(d?.name || 'This dog');
  const birthDate = normalizeDate(d?.birthDate);
  if (birthDate) {
    entries.push({
      date: birthDate,
      action: `${name} was born.`,
    });
  }
  const intake = normalizeDate(d?.intakeDate) || todayISO();
  const rescueDate = shiftDate(intake, -1);
  entries.push({
    date: rescueDate,
    action: `${name} was rescued by volunteers after being spotted in the neighborhood.`,
  });
  entries.push({
    date: intake,
    action: `${name} arrived at the shelter and settled into a quiet kennel.`,
  });
  entries.push({
    date: shiftDate(intake, 2),
    action: `Veterinary team completed a full health and behavior assessment for ${name}.`,
  });
  entries.push({
    date: shiftDate(intake, 7),
    action: `${name} was photographed and published on the adoption portal.`,
  });
  return entries.sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());
}

function normalizeTimelineEntries(entries: any[]): TimelineEntry[] {
  return entries
    .map((entry) => {
      const date = normalizeDate(entry?.date);
      const action = entry?.action ? String(entry.action) : '';
      return date && action
        ? { date, action }
        : null;
    })
    .filter((entry): entry is TimelineEntry => Boolean(entry))
    .sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());
}

function normalizeDate(value: any): string | null {
  if (!value) return null;
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return null;
  return date.toISOString().slice(0, 10);
}

function shiftDate(baseISO: string, days: number): string {
  const base = new Date(baseISO);
  if (Number.isNaN(base.getTime())) return baseISO;
  base.setDate(base.getDate() + days);
  return base.toISOString().slice(0, 10);
}

function todayISO(): string {
  return new Date().toISOString().slice(0, 10);
}

function getFunctionsBaseUrl(event: Event): string {
  const headers = Object.fromEntries(
    Object.entries((event as any).headers || {}).map(([k, v]) => [k.toLowerCase(), v as string || ''])
  );
  const proto = headers['x-forwarded-proto'] || 'http';
  const host = headers['x-forwarded-host'] || headers['host'] || 'localhost:8888';
  return `${proto}://${host}/.netlify/functions`;
}
