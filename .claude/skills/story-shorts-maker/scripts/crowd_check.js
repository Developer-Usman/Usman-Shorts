// How crowded is a story on YouTube Shorts? Run in the built-in browser's javascript_tool on any youtube.com page.
// Edit the list: [search words, pattern that a matching title contains]. About 20 stories per run.
const C = [['Nek Chand rock garden secret', 'nek chand|rock garden'], ['Anthony Omari hammer orphanage', 'omari|orphan']];
const views = s => { const m = s.match(/([\d.,]+)\s*(million|thousand|billion)?\s*views/i);
  return m ? parseFloat(m[1].replace(/,/g, '')) * ({million: 1e6, thousand: 1e3, billion: 1e9}[(m[2] || '').toLowerCase()] || 1) : 0 };
const out = [];
for (const [q, re] of C) {
  const t = await (await fetch('/results?search_query=' + encodeURIComponent(q) + '&sp=EgIQCQ%253D%253D')).text();
  const m = t.match(/ytInitialData = (\{.*?\});<\/script>/s); if (!m) { out.push(q + ' ?'); continue }
  const v = []; const walk = o => { if (!o || typeof o !== 'object') return;
    if (o.shortsLockupViewModel) v.push((o.shortsLockupViewModel.accessibilityText || '').replace(/ . play Short/, ''));
    for (const k in o) walk(o[k]) }; walk(JSON.parse(m[1]));
  const h = v.slice(0, 20).filter(x => new RegExp(re, 'i').test(x)).sort((a, b) => views(b) - views(a));
  out.push(`${q} | last month: ${h.filter(x => /(minute|hour|day|week)s? ago/.test(x)).length} of ${h.length} | top: ${h.slice(0, 2).join(' || ')}`);
}
out.join('\n')
