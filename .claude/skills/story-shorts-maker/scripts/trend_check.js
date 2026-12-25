// Which story Shorts are people watching NOW? Run in the built-in browser's javascript_tool on any youtube.com page (about a minute).
// Returns Shorts published in the last DAYS days, most views per day first, with channel size and like rate.
// Q: story searches; change a few every run and add the user's theme. CH: story channels that are always looked at.
// Channels behind the hits are found and looked at automatically.
const DAYS = 45, MIN = 20000, KEEP = 40;
const Q = ['true story animation', 'animated true story', 'unbelievable true story', 'true story history animated', 'revenge true story', 'they laughed at him true story',
  'survival true story', 'escape true story', 'forgotten history story', 'kindness true story', 'real life hero story', 'love story true animated', 'genius trick true story', 'animal saved true story'];
const CH = ['@ZelvaStudio', '@LoreKonnect', '@gustales3200'];
const json = (t, n) => { const m = t.match(new RegExp(n + '\\s*=\\s*(\\{.*?\\});(?:</script>|var )', 's')); return m ? JSON.parse(m[1]) : null };
const walk = (o, k, out = []) => { if (o && typeof o === 'object') { if (o[k]) out.push(o[k]); for (const x in o) walk(o[x], k, out) } return out };
const num = s => { const m = (s || '').match(/([\d.,]+)\s*(million|thousand|billion|K|M|B)?/i);
  return m ? parseFloat(m[1].replace(/,/g, '')) * ({million: 1e6, thousand: 1e3, billion: 1e9, k: 1e3, m: 1e6, b: 1e9}[(m[2] || '').toLowerCase()] || 1) : 0 };
const page = async u => (await fetch(u)).text();
const inGroups = async (a, n, f) => { for (let i = 0; i < a.length; i += n) await Promise.all(a.slice(i, i + n).map(f)) };
const seen = {}, rows = [], log = {empty: [], errors: 0}, looked = new Set();
const add = (d, n) => { const v = walk(d, 'shortsLockupViewModel').slice(0, n), fresh = [];
  for (const x of v) { const id = (x.entityId || '').slice(-11), t = x.accessibilityText || '';
    const views = num((t.match(/[\d.,]+\s*(?:million|thousand|billion)?\s*views/i) || [''])[0]);
    if (id.length === 11 && !seen[id] && views >= MIN) fresh.push(seen[id] = {id, views}) }
  return [v.length, fresh] };
const open = v => page('/watch?hl=en&gl=US&v=' + v.id).then(t => {
  const p = json(t, 'ytInitialPlayerResponse'), x = p.videoDetails, m = p.microformat.playerMicroformatRenderer;
  const age = Math.max(1, (Date.now() - new Date(m.publishDate)) / 864e5); if (age > DAYS || +x.lengthSeconds < 25) return;
  const subs = num((t.match(/"subscriberCountText":\{[^{}]*(?:\{[^{}]*\{[^{}]*\}[^{}]*\})?[^{}]*"simpleText":"([^"]+)"/) || [])[1]);
  rows.push({title: x.title.slice(0, 80), ch: (m.ownerProfileUrl || '').split('/').pop(), views: +x.viewCount, perDay: Math.round(x.viewCount / age), days: Math.round(age), sec: +x.lengthSeconds,
    subs, likePct: m.likeCount ? +(100 * m.likeCount / x.viewCount).toFixed(1) : null, about: x.shortDescription.replace(/\s+/g, ' ').slice(0, 110), id: v.id});
}).catch(() => log.errors++);
const channel = async (c, n) => { if (looked.has(c)) return; looked.add(c);
  try { const [k, f] = add(json(await page('/' + c + '/shorts?hl=en&gl=US'), 'ytInitialData'), n); if (!k) log.empty.push(c); await inGroups(f, 6, open) } catch (e) { log.errors++ } };
await inGroups(Q, 4, async q => { try {                          // EgQIBBAJ = Shorts uploaded this month
  const [k, f] = add(json(await page('/results?hl=en&gl=US&search_query=' + encodeURIComponent(q) + '&sp=EgQIBBAJ'), 'ytInitialData'), 40);
  if (!k) log.empty.push(q); await inGroups(f, 6, open) } catch (e) { log.errors++ } });
const found = [...new Set(rows.sort((a, b) => b.perDay - a.perDay).map(r => r.ch))].filter(c => c.startsWith('@')).slice(0, 12);
for (const c of CH) await channel(c, 30);
await inGroups(found, 3, c => channel(c, 12));
rows.sort((a, b) => b.perDay - a.perDay);
JSON.stringify({log, opened: Object.keys(seen).length, recent: rows.length, channels: [...looked], rows: rows.slice(0, KEEP)})
