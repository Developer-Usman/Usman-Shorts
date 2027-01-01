// What does the Shorts feed serve right now? Run in the built-in browser's javascript_tool on https://www.youtube.com/shorts.
// Run it TWICE in the same tab, without reloading:
//   1st run: starts noting every Short that appears. Then front the tab (tabs_select) and press the Down key (computer, action key) about 12 times, 4 s apart.
//            In a background tab, or faster, the feed stops after one step (tested 2027-01-02).
//   2nd run: returns views, age, views per day, likes and channel size of each one, fastest first.
// Clicking the feed's own "Next video" button from a script does not move it (tested 2027-01-02); the key does.
// The feed is personal to the signed-in account: it shows what YouTube serves here, not a list of the whole world.
const feed = async () => {
  const now = () => (location.pathname.match(/^\/shorts\/([\w-]{11})/) || [])[1];
  if (!window.__feed) {
    window.__feed = new Set(); const note = () => { const id = now(); if (id) window.__feed.add(id) };
    note(); window.__feedTimer = setInterval(note, 300);
    return 'Watching. Press Down 12 times, 4 s apart, then run this again.';
  }
  clearInterval(window.__feedTimer); const ids = [...window.__feed]; delete window.__feed;
  document.querySelectorAll('video').forEach(v => v.pause());
  const num = s => { const m = (s || '').match(/([\d.,]+)\s*(million|thousand|K|M)?/i);
    return m ? parseFloat(m[1].replace(/,/g, '')) * ({million: 1e6, thousand: 1e3, k: 1e3, m: 1e6}[(m[2] || '').toLowerCase()] || 1) : 0 };
  const rows = []; let errors = 0;
  await Promise.all(ids.map(async id => { try {
    const t = await (await fetch('/watch?hl=en&gl=US&v=' + id)).text();
    const p = JSON.parse(t.match(/ytInitialPlayerResponse\s*=\s*(\{.*?\});(?:<\/script>|var )/s)[1]), x = p.videoDetails, m = p.microformat.playerMicroformatRenderer;
    const age = Math.max(1, (Date.now() - new Date(m.publishDate)) / 864e5);
    const subs = num((t.match(/"subscriberCountText":\{[^{}]*(?:\{[^{}]*\{[^{}]*\}[^{}]*\})?[^{}]*"simpleText":"([^"]+)"/) || [])[1]);
    rows.push({title: x.title.slice(0, 80), ch: (m.ownerProfileUrl || '').split('/').pop(), views: +x.viewCount, perDay: Math.round(x.viewCount / age), days: Math.round(age),
      sec: +x.lengthSeconds, subs, likePct: m.likeCount ? +(100 * m.likeCount / x.viewCount).toFixed(1) : null, cat: m.category, id});
  } catch (e) { errors++ } }));
  rows.sort((a, b) => b.perDay - a.perDay);
  return JSON.stringify({seen: ids.length, errors, rows});
};
await feed()
