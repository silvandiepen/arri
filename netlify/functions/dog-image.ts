// Redirects to a deterministic dog placeholder image for reliable rendering.
// Usage: /api/dog-image?id=123&breed=Beagle&width=640&height=420

type Event = {
  rawQuery?: string;
  queryStringParameters?: Record<string, string | undefined>;
};

type Response = {
  statusCode: number;
  headers?: Record<string, string>;
  body: string;
};

export const handler = async (event: Event): Promise<Response> => {
  const sp = getSearchParams(event);
  const id = sp.get('id') ?? '0';
  const breedRaw = (sp.get('breed') || 'dog').toLowerCase();

  try {
    const path = toDogCeoPath(breedRaw);
    const api = path
      ? `https://dog.ceo/api/breed/${encodeURI(path)}/images/random`
      : `https://dog.ceo/api/breeds/image/random`;

    const res = await fetch(api, { headers: { 'Accept': 'application/json' } });
    if (!res.ok) throw new Error(`dog.ceo ${res.status}`);
    const data = await res.json();
    const url = data?.message as string | undefined;
    if (!url) throw new Error('No image in response');
    return redirect(url);
  } catch (e) {
    // Fallback to place.dog
    return redirect(`https://place.dog/640/420?lock=${encodeURIComponent(id)}`);
  }
};

function getSearchParams(event: Event): URLSearchParams {
  if (event.rawQuery) return new URLSearchParams(event.rawQuery);
  const sp = new URLSearchParams();
  const q = event.queryStringParameters || {};
  Object.entries(q).forEach(([k, v]) => { if (v != null) sp.set(k, String(v)); });
  return sp;
}

function clampInt(v: string | null): number | null {
  if (v == null || v === '') return null;
  const n = Number(v);
  if (!Number.isFinite(n) || n <= 0) return null;
  return Math.floor(n);
}

function redirect(target: string): Response {
  return {
    statusCode: 302,
    headers: {
      Location: target,
      'Cache-Control': 'public, max-age=86400',
      'Access-Control-Allow-Origin': '*',
    },
    body: '',
  };
}

// Map common breed names from our dataset to dog.ceo breed paths.
// If unknown, return null to use random.
function toDogCeoPath(breed: string): string | null {
  const key = breed.replace(/[^a-z]/g, '');
  const map: Record<string, string> = {
    labradorretriever: 'labrador',
    siberianhusky: 'husky',
    irishterrier: 'terrier/irish',
    poodle: 'poodle/standard',
    poodletoy: 'poodle/toy',
    poodleminiature: 'poodle/miniature',
    beagle: 'beagle',
    cardiganwelshcorgi: 'corgi/cardigan',
    pembrokewelshcorgi: 'corgi/pembroke',
    boxer: 'boxer',
    goldenretriever: 'retriever/golden',
    australianshepherd: 'australian/shepherd',
    shihtzu: 'shihtzu',
    dobermanpinscher: 'doberman',
    cockerspaniel: 'spaniel/cocker',
    newfoundland: 'newfoundland',
    pug: 'pug',
    germanshepherddog: 'germanshepherd',
    dalmatian: 'dalmatian',
    whippet: 'whippet',
    bordercollie: 'collie/border',
    yorkshireterrier: 'terrier/yorkshire',
    samoyed: 'samoyed',
    australiankelpie: 'kelpie',
    jackrussellterrier: 'terrier/russell',
    cavalierkingcharlesspaniel: 'spaniel/cavalier',
    italiangreyhound: 'greyhound/italian',
    keeshond: 'keeshond',
    alaskanmalamute: 'malamute',
    bernesemountaindog: 'mountain/bernese',
    rottweiler: 'rottweiler',
    germanshorthairedpointer: 'pointer/german',
    englishpointer: 'pointer/english',
    bloodhound: 'bloodhound',
    englishsetter: 'setter/english',
    akita: 'akita',
    pomeranian: 'pomeranian',
    greaterswissmountaindog: 'mountain/swiss',
    brittany: 'spaniel/brittany',
    entlebuchermountaindog: 'mountain/entlebucher',
    englishmastiff: 'mastiff/english',
    westhighlandwhiteterrier: 'terrier/westhighland',
    chowchow: 'chow',
    bouvierdesflandres: 'bouvier',
    softcoatedwheatenterrier: 'terrier/wheaten',
    greatdane: 'dane/great',
    dandiedinmontterrier: 'terrier/dandie',
    flatcoatedretriever: 'retriever/flatcoated',
    shetlandsheepdog: 'sheepdog/shetland',
    bostonterrier: 'boston',
    australianterrier: 'terrier/australian',
    blackandtancoonhound: 'coonhound/blacktan',
    borderterrier: 'terrier/border',
    airedaleterrier: 'terrier/airedale',
    irishwaterspaniel: 'spaniel/irish',
    miniaturepinscher: 'pinscher/miniature',
    belgianmalinois: 'malinois',
    papillon: 'papillon',
    greatpyrenees: 'pyrenees',
    cairnterrier: 'terrier/cairn',
    shibainu: 'shiba',
    bedlingtonterrier: 'terrier/bedlington',
    dachshund: 'dachshund',
    havanese: 'havanese',
    otterhound: 'otterhound',
    roughcollie: 'collie/rough',
    pekingese: 'pekinese',
    australiancattledog: 'cattledog/australian',
    leonberger: 'leonberg',
    norfolkterrier: 'terrier/norfolk',
    welshspringerspaniel: 'spaniel/welsh',
    staffordshirebullterrier: 'staffordshire/bullterrier',
    norwichterrier: 'terrier/norwich',
    chesapeakebayretriever: 'retriever/chesapeake',
    puli: 'puli',
    greyhound: 'greyhound',
    giantschnauzer: 'schnauzer/giant',
    foxterrier: 'terrier/fox',
    norwegianelkhound: 'elkhound/norwegian',
    komondor: 'komondor',
    irishsetter: 'setter/irish',
    bergamasco: 'bergamasco',
    lakelandterrier: 'terrier/lakeland',
    welshterrier: 'terrier/welsh'
  } as Record<string, string>;

  if (map[key]) return map[key];
  // Try removing common words
  const compact = breed.replace(/\s+/g, '');
  if (map[compact]) return map[compact];
  return null;
}
