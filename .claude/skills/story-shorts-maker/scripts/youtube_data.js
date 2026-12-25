// SEO data for one Short. Run in the built-in browser's javascript_tool on any youtube.com page (no sign-in needed).
// 1. Edit SEEDS: 3-6 phrases a real person would type, from exact (the person, the place) to broad (the kind of story).
// 2. Edit ABOUT: a pattern that marks videos about the same subject.
const SEEDS = ['nek chand', 'rock garden chandigarh', 'secret garden true story', 'animated true story'];
const ABOUT = /nek chand|rock garden/i;

const suggest = q => new Promise(done => {                       // what YouTube's search box offers
  const cb = 'cb' + Math.random().toString(36).slice(2), s = document.createElement('script');
  const end = r => { clearTimeout(t); s.remove(); done(r) }, t = setTimeout(() => end(null), 6000);
  window[cb] = d => end(d[1].map(x => x[0]));
  const u = `https://suggestqueries-clients6.youtube.com/complete/search?client=youtube&ds=yt&hl=en&gl=US&callback=${cb}&q=${encodeURIComponent(q)}`;
  s.src = window.trustedTypes ? trustedTypes.createPolicy(cb, {createScriptURL: x => x}).createScriptURL(u) : u;
  s.onerror = () => end(null); document.head.append(s) });
const num = s => { const m = (s || '').match(/([\d.,]+)\s*(million|thousand|billion|K|M|B)?\s*views/i);
  return m ? parseFloat(m[1].replace(/,/g, '')) * ({million: 1e6, thousand: 1e3, billion: 1e9, k: 1e3, m: 1e6, b: 1e9}[(m[2] || '').toLowerCase()] || 1) : 0 };
const json = (t, name) => { const m = t.match(new RegExp(name + '\\s*=\\s*(\\{.*?\\});(?:</script>|var )', 's')); return m ? JSON.parse(m[1]) : null };
const walk = (o, key, out = []) => { if (o && typeof o === 'object') { if (o[key]) out.push(o[key]); for (const k in o) walk(o[k], key, out) } return out };

const out = {suggestions: {}, shorts: [], thisMonth: [], tagCount: {}, hashtagCount: {}, hashtagsThisMonth: {}};
for (const q of SEEDS) out.suggestions[q] = await suggest(q);
const seen = {};
for (const q of SEEDS) {
  const d = json(await (await fetch('/results?hl=en&search_query=' + encodeURIComponent(q) + '&sp=EgIQCQ%253D%253D')).text(), 'ytInitialData');
  for (const v of walk(d, 'shortsLockupViewModel').slice(0, 20)) {
    const id = (v.entityId || '').slice(-11);
    const t = (v.accessibilityText || '').replace(/ . play Short/, '');
    if (!seen[id]) seen[id] = {id, t, views: num(t), about: ABOUT.test(t), seed: q};
  }
}
const all = Object.values(seen).sort((a, b) => b.views - a.views);
const pick = [...all.filter(v => v.about).slice(0, 10), ...all.filter(v => !v.about).slice(0, 8)];
for (const v of pick) {                                          // open each one for its real tags, hashtags and length
  try {
    const p = json(await (await fetch('/watch?hl=en&v=' + v.id)).text(), 'ytInitialPlayerResponse'), x = p.videoDetails, m = p.microformat.playerMicroformatRenderer;
    const tags = x.keywords || [], hash = ((x.title + ' ' + x.shortDescription).match(/#[\p{L}\p{N}_]+/gu) || []).map(h => h.toLowerCase());
    out.shorts.push({id: v.id, about: v.about, title: x.title, views: +x.viewCount, sec: +x.lengthSeconds, date: (m.publishDate || '').slice(0, 10), cat: m.category, tags: tags.slice(0, 15), hash: [...new Set(hash)].slice(0, 10)});
    for (const t of tags) out.tagCount[t.toLowerCase()] = (out.tagCount[t.toLowerCase()] || 0) + 1;
    for (const h of new Set(hash)) out.hashtagCount[h] = (out.hashtagCount[h] || 0) + 1;
  } catch (e) { out.shorts.push({id: v.id, title: v.t, error: String(e).slice(0, 60)}) }
}
// What is being watched now: Shorts uploaded this month (EgQIBBAJ)
const month = {};
for (const q of SEEDS) {
  const d = json(await (await fetch('/results?hl=en&gl=US&search_query=' + encodeURIComponent(q) + '&sp=EgQIBBAJ')).text(), 'ytInitialData');
  for (const v of walk(d, 'shortsLockupViewModel').slice(0, 25)) {
    const id = (v.entityId || '').slice(-11), t = (v.accessibilityText || '').replace(/ . play Short/, '');
    if (!month[id]) month[id] = {id, views: num(t), about: ABOUT.test(t)};
  }
}
const m = Object.values(month).sort((a, b) => b.views - a.views);
for (const v of [...m.filter(x => x.about).slice(0, 6), ...m.filter(x => !x.about).slice(0, 14)]) {
  try {
    const p = json(await (await fetch('/watch?hl=en&v=' + v.id)).text(), 'ytInitialPlayerResponse'), x = p.videoDetails, f = p.microformat.playerMicroformatRenderer;
    const h = [...new Set(((x.title + ' ' + x.shortDescription).match(/#[\p{L}\p{N}_]+/gu) || []).map(s => s.toLowerCase()))];
    for (const a of h) out.hashtagsThisMonth[a] = (out.hashtagsThisMonth[a] || 0) + 1;
    out.thisMonth.push({id: v.id, about: v.about, title: x.title, views: +x.viewCount, sec: +x.lengthSeconds, date: (f.publishDate || '').slice(0, 10), cat: f.category, hash: h.slice(0, 8)});
  } catch (e) {}
}
const top = o => Object.entries(o).filter(x => x[1] > 1).sort((a, b) => b[1] - a[1]).slice(0, 40);
out.tagCount = top(out.tagCount); out.hashtagCount = top(out.hashtagCount); out.hashtagsThisMonth = top(out.hashtagsThisMonth);
out.found = {aboutSameSubject: all.filter(v => v.about).length, total: all.length, sameSubjectThisMonth: m.filter(x => x.about).length};
JSON.stringify(out)
