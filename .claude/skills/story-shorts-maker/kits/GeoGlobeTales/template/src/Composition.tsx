import React from "react";
import { Audio } from "@remotion/media";
import { AbsoluteFill, Composition, interpolate, Sequence, staticFile } from "remotion";
import { FallsScene } from "./Falls";
import geo from "./geo.json";
import { go, Ground, Key, Land, lin, ll, P, pathOf, pop, useT, viewAt } from "./Map";
import { Captions, Tag } from "./Overlay";
import { Arrow, Boat, Chancellor, Elephant, Face, Flag, Handshake, Pin, Put } from "./Stickers";

const END = 1728;
export const MyComposition = () => <Composition id="Short" component={CapriviShort} durationInFrames={END} fps={24} width={1080} height={1920} />;
const G = { ...geo.lands, borders: geo.borders, river: geo.river } as unknown as Record<keyof typeof geo.lands | "borders", P[][]> & { river: P[] };
const RED = "#e0452f", GOLD = "#ffc42e", DARK = "#3b3f4d", BRIT = "#cf2f3a";

/** The camera for the whole video: second, longitude, latitude, degrees across, tilt, turn. */
const CAMERA: Key[] = [
  [0, 22, 8, 88, 0, -4], [1.35, 17.6, -21.5, 21, 14, 0], [3.4, 17.8, -21.5, 19, 14, 0], [4.5, 19.8, -20.6, 16.5, 20, 0], [7.4, 20, -20.4, 15.5, 20, 3], [8.4, 23.1, -18.2, 6.6, 34, -5], [12.7, 23.3, -18.2, 5.8, 34, 5], [13.7, 16, 14, 74, 6, 0], [14.6, 10.3, 50.4, 18, 12, 0], [15.6, 10.3, 50.4, 16, 12, 2],
  [15.6, 25, -16, 62, 0, 0], [17.4, 26, -15, 48, 6, 0], [23.0, 26, -14.5, 44, 8, 0], [24.6, 29.5, -17.5, 24, 20, 0], [29.1, 32, -17.6, 20, 20, 3],
  [29.1, 3.5, 52, 30, 8, 0], [31.3, 3.5, 52, 25, 8, 0],
  [31.3, 38.4, -7, 17, 12, 0], [33.55, 38.9, -6.6, 12, 12, 0],
  [33.55, 6.5, 53, 22, 8, 0], [35.6, 7.4, 53.7, 13, 8, 0],
  [35.6, 21, -19.4, 15, 22, 0], [38.2, 23.4, -18.1, 7, 34, 0], [40.4, 24.7, -17.9, 5.2, 36, -3], [42.5, 32.5, -17.6, 13, 26, 0], [43.3, 34.4, -18.3, 11, 26, 0], [44.5, 25.4, -18.05, 3.8, 34, 0], [46.95, 25.6, -18.05, 3, 34, 3],
  [55.95, 25, -15, 52, 6, 0], [58.5, 25, -15, 46, 6, 0], [59.6, 20.5, -20.2, 16, 20, 0], [60.4, 20.7, -20, 15, 20, 0], [61.2, 23, -18.2, 6.8, 32, 0], [62.6, 23.2, -18.2, 6.3, 32, 4], [63.6, 23.2, -17.5, 8, 24, 0], [67.3, 23.2, -17.5, 7.2, 24, -2], [72, 23.2, -17.5, 7, 24, -2],
];
const N = (t: number, a: number, b: number) => t >= a && t < b;
/** point along the river, u = 0 at the strip, 1 at the ocean */
const riverAt = (u: number): P => { const i = Math.max(0, Math.min(G.river.length - 1.001, u * (G.river.length - 1))), k = Math.floor(i), f = i - k, a = G.river[k], b = G.river[k + 1]; return [a[0] + (b[0] - a[0]) * f, a[1] + (b[1] - a[1]) * f]; };
const FALLS_U = G.river.reduce((best, p, i) => (Math.hypot(p[0] - 25.857, p[1] - ll(0, -17.925)[1]) < Math.hypot(G.river[best][0] - 25.857, G.river[best][1] - ll(0, -17.925)[1]) ? i : best), 0) / (G.river.length - 1);

const MapPart: React.FC = () => {
  const t = useT(), v = viewAt(CAMERA, t), at = (lon: number, lat: number) => v.at(ll(lon, lat));
  const old = N(t, 15.6, 35.6) ? 1 : 0;
  // the strip springs out of Namibia, again when Germany gets it
  const grow = t < 15.6 ? pop(t, 4.6, 0.55) : t < 35.6 ? 0 : t < 38.35 ? go(t, 36.1, 37.6) : 1;
  const wig = N(t, 5.6, 7.5) ? Math.sin(t * 13) * 0.16 * lin(t, 5.6, 5.9) : 0, y0 = ll(0, -18)[1];
  const strip = G.strip.map((r) => r.map(([x, y]): P => { const e = (x - 21) * grow; return [21 + e, y0 + (y - y0) * Math.min(1, 0.35 + grow * 0.65) + wig * (e / 4.2) ** 2]; }));
  const nam = at(17.2, -21.9), ks = v.px / 62, tipLon = 25.26;
  const river = (u0: number, u1: number, w: number, on: number) => { const n = G.river.length, pts = G.river.slice(Math.floor(u0 * n), Math.max(2, Math.ceil(u1 * n))); const d = pathOf(v, pts, false); return on > 0 && u1 > u0 && <g fill="none" strokeLinecap="round" strokeLinejoin="round" opacity={on}><path d={d} stroke="rgba(4,24,44,.6)" strokeWidth={w * 1.9} /><path d={d} stroke="#37b8ff" strokeWidth={w} /><path d={d} stroke="#d9f5ff" strokeWidth={w * 0.32} strokeDasharray="26 34" strokeDashoffset={-t * 90} /></g>; };
  const namColor = N(t, 15.6, 38.3) ? DARK : t > 55.9 ? RED : RED;
  const lost = lin(t, 57.3, 58.1), colonies = t > 55.9 && t < 58.9;
  const p1 = at(18, -21), p2 = at(34.8, -6.4), route = lin(t, 22.0, 23.0);
  return (
    <>
      <Ground view={v} old={old} clouds={t < 2 ? 1 - go(t, 0.4, 1.5) : 0} />
      <AbsoluteFill>
        <svg width={1080} height={1920}>
          <path d={G.borders.map((l) => pathOf(v, l, false)).join("")} fill="none" stroke={old ? "#5b4630" : "#fff"} strokeOpacity={old ? 0.3 : 0.38} strokeWidth={2.5} strokeLinejoin="round" />
          {/* 1. Namibia and its finger */}
          {(t < 13.6 || N(t, 35.6, 46.95) || t > 58.6) && <>
            {grow > 0 && <Land view={v} rings={strip} fill={GOLD} on={1} alpha={0.82} glow={0.55 + 0.45 * Math.sin(t * 5)} />}
            <Land view={v} rings={G.namibia} fill={namColor} on={t < 13.6 ? lin(t, 0.5, 1.1) : t > 58.6 ? lin(t, 58.6, 59) : 1} glow={t < 1.6 ? 1 - lin(t, 1.1, 1.6) : 0} />
          </>}
          {(N(t, 0.9, 13.4) || N(t, 58.8, 60.55)) && <Put x={nam.x} y={nam.y} s={ks * 1.0 * (t < 13.4 ? pop(t, 0.95) : 1)} r={Math.sin(t * 2) * 2}><Face t={t} mood={t < 4.6 ? "happy" : t < 5.6 ? "wow" : t < 14 ? "confused" : "smug"} look={t < 4.5 ? [0, 0] : [0.9, -0.7]} arms={128} wave={t < 3} /></Put>}
          {N(t, 1.2, 3.5) && <Tag x={at(17.2, -26).x} y={at(17.2, -26).y} on={lin(t, 1.2, 1.5)} size={44}>NAMIBIA</Tag>}
          {N(t, 4.95, 7.6) && <Put x={at(24, -17.3).x} y={at(24, -17.3).y - 8 - Math.abs(Math.sin(t * 6)) * 26} s={pop(t, 4.95) * 0.95} r={14}><Arrow /></Put>}
          {N(t, 8.3, 12.8) && (() => { const a = at(21, -17.05), b = at(tipLon, -16.75), u = go(t, 8.35, 9.2), w = go(t, 10.7, 11.3), c = at(22.55, -17.92), d = at(22.55, -18.2), r = (Math.atan2(b.y - a.y, b.x - a.x) * 180) / Math.PI, m = { x: a.x + (b.x - a.x) * u, y: a.y + (b.y - a.y) * u }; return <g stroke="#fff" strokeWidth={6} strokeLinecap="round">
            <path d={`M${a.x} ${a.y}L${m.x} ${m.y}M${a.x} ${a.y - 22}v44M${m.x} ${m.y - 22}v44`} opacity={lin(t, 8.3, 8.5)} /><Tag x={(a.x + b.x) / 2} y={(a.y + b.y) / 2 - 74} r={r} size={66} color="#ffe14a" on={lin(t, 8.7, 9)} sub="450 km">280 mi</Tag>
            {w > 0 && <path d={`M${c.x - 26} ${c.y}h52M${d.x - 26} ${d.y}h52M${c.x} ${c.y}V${c.y + (d.y - c.y) * w}`} stroke="#12202c" strokeWidth={8} />}<Tag x={at(22.55, -18.98).x} y={at(22.55, -18.98).y} size={62} color="#ffe14a" on={lin(t, 11.1, 11.4)} sub="32 km">20 mi</Tag></g>; })()}
          {/* 2. Germany */}
          {N(t, 13.4, 15.6) && (() => { const p = at(10.4, 50.8), k = v.px / 62; return <><Land view={v} rings={G.germany} fill={DARK} edge={GOLD} on={lin(t, 13.5, 13.9)} alpha={0.88} glow={0.6} /><Put x={p.x} y={p.y} s={k * 1.05 * pop(t, 14.35)}><Face t={t} mood="smug" look={[0.1, 0.9]} arms={118} /></Put><Put x={p.x + 150 * k} y={p.y + 110 * k} s={k * 1.3 * pop(t, 14.55)} r={Math.sin(t * 11) * 9}><g stroke="#14161c" strokeWidth={5} strokeLinejoin="round"><path d="M-14 -120h28v100h-28z" fill="#ffc42e" /><path d="M-14 -138h28v18h-28z" fill="#f08a8a" /><path d="M-14 -20L0 14L14 -20Z" fill="#f6dcb4" /></g></Put></>; })()}
          {/* 3. 1890, two colonies */}
          {(N(t, 15.6, 29.1) || colonies) && <g opacity={colonies ? 1 : 1}>
            <Land view={v} rings={G.namibia} fill={colonies && lost > 0.5 ? "#c9b48a" : DARK} edge={GOLD} on={colonies ? 1 - lin(t, 58.3, 58.7) : lin(t, 17.6, 17.9)} alpha={0.9} glow={colonies ? 0 : 1 - lin(t, 18, 19)} />
            <Land view={v} rings={G.eastAfrica} fill={colonies && lost > 0.5 ? "#c9b48a" : DARK} edge={GOLD} on={colonies ? 1 - lin(t, 58.3, 58.7) : lin(t, 19.2, 19.5)} alpha={0.9} glow={colonies ? 0 : 1 - lin(t, 19.6, 20.6)} />
            {(() => { const fall = colonies ? lost : 0, k = v.px / 24; return <>{(t > 17.8) && <Put x={at(16.2, -24).x} y={at(16.2, -24).y + fall * 60} s={k * 0.72 * (colonies ? 1 - lin(t, 58.2, 58.5) : pop(t, 17.8))} r={fall * 82}><Flag kind="de" /></Put>}{(t > 19.4) && <Put x={at(33.6, -8.3).x} y={at(33.6, -8.3).y + fall * 60} s={k * 0.72 * (colonies ? 1 - lin(t, 58.2, 58.5) : pop(t, 19.4))} r={fall * 82}><Flag kind="de" /></Put>}</>; })()}
            {N(t, 15.6, 24) && <><Tag x={at(9.4, -11).x} y={at(9.4, -11).y} size={38} r={-8} color="#eaf6f6" on={lin(t, 18.4, 18.7) * (1 - lin(t, 23.2, 23.6))}>ATLANTIC</Tag><Tag x={at(44.6, -5.5).x} y={at(44.6, -5.5).y} size={38} color="#eaf6f6" on={lin(t, 19.9, 20.2) * (1 - lin(t, 23.2, 23.6))} sub="OCEAN">INDIAN</Tag><Tag x={540} y={470} size={150} color="#fff3d2" on={lin(t, 15.65, 15.9) * (1 - lin(t, 17.2, 17.6))}>1890</Tag></>}
          </g>}
          {N(t, 21.9, 24.3) && <g opacity={1 - lin(t, 23.9, 24.3)}><path pathLength={1} d={`M${p1.x} ${p1.y}Q${p1.x + 60} ${p2.y + 60} ${p2.x} ${p2.y}`} fill="none" stroke="#fff" strokeWidth={13} strokeLinecap="round" strokeDasharray=".025 .035" mask="url(#reveal)" /><mask id="reveal" maskUnits="userSpaceOnUse" x={0} y={0} width={1080} height={1920}><path pathLength={1} d={`M${p1.x} ${p1.y}Q${p1.x + 60} ${p2.y + 60} ${p2.x} ${p2.y}`} fill="none" stroke="#fff" strokeWidth={40} strokeDasharray="1 1" strokeDashoffset={1 - route} /></mask></g>}
          {N(t, 25.6, 29.1) && <>{river(0, go(t, 25.7, 28.4), 15, 1)}<Tag x={at(30.5, -13.6).x} y={at(30.5, -13.6).y} size={54} color="#d9f5ff" on={lin(t, 25.9, 26.2)}>Zambezi River</Tag>{t > 28.2 && <Put x={at(36.2, -18.8).x} y={at(36.2, -18.8).y} s={pop(t, 28.2) * 1.1}><Pin color="#1c8fe0" /></Put>}</>}
          {/* 4. The deal */}
          {N(t, 29.1, 31.3) && (() => { const g = at(10.4, 50.8), b = at(-1.9, 52.6), h = at(4, 55.6), k = v.px / 62; return <><Land view={v} rings={G.germany} fill={DARK} edge={GOLD} on={1} alpha={0.92} /><Land view={v} rings={G.uk} fill={BRIT} on={1} alpha={0.92} /><Put x={g.x} y={g.y} s={k * 1.5}><Face t={t} mood="smug" look={[-0.8, 0]} arms={90} /></Put><Put x={b.x} y={b.y} s={k * 1.2}><Face t={t + 1} mood="happy" look={[0.8, 0]} arms={90} /></Put><Put x={h.x} y={h.y} s={pop(t, 30.1) * 1.35} r={Math.sin(t * 14) * 5}><Handshake /></Put></>; })()}
          {N(t, 31.3, 33.55) && (() => { const p = at(39.35, -6.1), out = go(t, 32.0, 32.6); return <><Land view={v} rings={G.eastAfrica} fill={DARK} edge={GOLD} on={1} alpha={0.75} /><Land view={v} rings={G.zanzibar} fill={BRIT} on={1} alpha={1} glow={1} /><Put x={p.x} y={p.y + out * -160} s={0.95 * (1 - out)} r={out * 60}><Flag kind="de" /></Put><Put x={p.x} y={p.y} s={0.95 * pop(t, 32.35)}><Flag kind="uk" /></Put><Tag x={p.x + 40} y={p.y + 250} size={56} on={lin(t, 32.2, 32.5)}>Zanzibar</Tag></>; })()}
          {N(t, 33.55, 35.6) && (() => { const p = at(7.89, 54.18); return <><Land view={v} rings={G.germany} fill={DARK} edge={GOLD} on={1} alpha={0.8} /><Land view={v} rings={G.uk} fill={BRIT} on={1} alpha={0.8} /><circle cx={p.x} cy={p.y} r={14 + ((t * 70) % 60)} fill="none" stroke="#ff4a3a" strokeWidth={7} opacity={1 - ((t * 70) % 60) / 60} /><circle cx={p.x} cy={p.y} r={13} fill="#ff4a3a" stroke="#fff" strokeWidth={5} /><Put x={p.x - 16} y={p.y - 22} s={pop(t, 33.85)} r={-24}><Arrow /></Put><Tag x={p.x - 130} y={p.y - 220} size={54} on={lin(t, 34, 34.3)}>Heligoland</Tag></>; })()}
          {/* 5. The boat trip that never was */}
          {N(t, 35.6, 46.95) && river(0, t < 38.35 ? go(t, 37.2, 38.3) : 1, t > 43.5 ? 24 : 18, 1)}
          {N(t, 38.35, 46.95) && (() => { const u = t < 40.2 ? go(t, 38.6, 40.4, 0.0, 0.03) : t < 43.3 ? go(t, 40.4, 42.7, 0.03, 0.98) : go(t, 43.4, 44.4, 0.98, 0.01) + go(t, 44.6, 46.9, 0, FALLS_U * 0.8), b = v.at(riverAt(u)); return <><Put x={b.x} y={b.y - 6 + Math.sin(t * 5) * 5} s={0.95 * pop(t, 38.4)} r={Math.sin(t * 4) * 4}><Boat t={t} /></Put>
            {N(t, 41.2, 43.4) && <Tag x={at(37.6, -20.2).x} y={at(37.6, -20.2).y} size={48} color="#d9f5ff" on={lin(t, 41.6, 41.9)} sub="OCEAN">INDIAN</Tag>}
            {N(t, 43.45, 44.5) && <g fill="#fff" stroke="#0d1a26" strokeWidth={5} strokeLinejoin="round" opacity={lin(t, 43.45, 43.6) * (1 - lin(t, 44.3, 44.5))}>{[430, 540, 650].map((x) => <path key={x} d={`M${x + 46} 640V760L${x - 46} 700Z`} />)}</g>}
            {t > 44.4 && <><Put x={at(25.857, -17.925).x} y={at(25.857, -17.925).y - 26 - Math.abs(Math.sin(t * 6)) * 24} s={pop(t, 45.8) * 1.05}><Arrow /></Put><circle cx={at(25.857, -17.925).x} cy={at(25.857, -17.925).y} r={17} fill="#ff4a3a" stroke="#fff" strokeWidth={6} opacity={lin(t, 44.6, 44.9)} /><Tag x={at(25.5, -18.42).x} y={at(25.5, -18.42).y} size={64} color="#ffe14a" on={lin(t, 44.6, 44.9)} sub="65 km">40 mi</Tag></>}</>; })()}
          {/* 6. Today */}
          {N(t, 60.4, 63.4) && [0, 1, 2].map((i) => { const u = lin(t, 60.5, 63.4), p = at(22.7 + u * 1.9 - i * 0.62, -17.98 - i * 0.04); return <Put key={i} x={p.x} y={p.y + 16} s={[0.95, 0.74, 0.52][i] * pop(t, 60.5 + i * 0.16) * (1 - lin(t, 63, 63.4))}><Elephant t={t + i * 0.4} /></Put>; })}
          {t > 63.4 && (() => { const p = at(23.1, -17.35); return <><Put x={p.x} y={p.y} s={1.5 * pop(t, 63.6)} r={Math.sin(t * 2) * 2}><Chancellor t={t} /></Put><Tag x={at(23.1, -18.95).x} y={at(23.1, -18.95).y} size={74} color="#ffe14a" on={lin(t, 65.7, 65.95)}>CAPRIVI STRIP</Tag><Tag x={p.x} y={p.y - 420} size={50} on={lin(t, 65.6, 65.9)}>Leo von Caprivi</Tag></>; })()}
        </svg>
      </AbsoluteFill>
    </>
  );
};
/** file, second, volume, length in frames */
const SFX: [string, number, number, number?][] = [
  ["whoosh", 0.35, 0.4], ["pop", 0.95, 0.35], ["boing", 4.55, 0.55], ["pop", 4.95, 0.35], ["whoosh", 7.5, 0.35], ["pop", 8.7, 0.3], ["pop", 11.1, 0.3], ["whoosh", 12.9, 0.5], ["pop", 14.35, 0.4], ["stamp", 15.65, 0.6], ["pop", 17.8, 0.35], ["pop", 19.4, 0.35], ["whoosh", 23.3, 0.35], ["pop", 28.2, 0.4], ["whoosh", 29.0, 0.3], ["pop", 30.1, 0.4], ["whoosh", 32.0, 0.35], ["pop", 32.35, 0.35], ["pop", 33.85, 0.35], ["boing", 36.4, 0.4],
  ["toot", 38.5, 0.35], ["whoosh", 40.7, 0.45], ["whoosh", 43.4, 0.55], ["pop", 45.8, 0.35], ["waterfall", 46.95, 0.34, 216], ["boom", 47.0, 0.4], ["pop", 50.8, 0.35], ["whoosh", 54.6, 0.55], ["stamp", 57.4, 0.4], ["elephant", 60.55, 0.35], ["pop", 63.6, 0.4], ["pop", 65.65, 0.35], ["waterfall", 67.3, 0.3, 112], ["toot", 67.45, 0.22], ["whoosh", 70.15, 0.6],
];
export const CapriviShort: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: "#0b2c40" }}>
    <MapPart />
    <Sequence name="Falls" durationInFrames={END} layout="none"><FallsShots /></Sequence>
    <Captions />
    <Audio name="Voice" src={staticFile("vo.wav")} />
    <Audio name="Music" src={staticFile("music.mp3")} volume={(f) => interpolate(f, [0, END - 40, END - 4], [0.17, 0.17, 0], { extrapolateRight: "clamp" })} />
    {SFX.map(([n, at, vol, len], i) => <Audio key={i} name={n} from={Math.round(at * 24)} durationInFrames={len} src={staticFile(n + ".mp3")} volume={vol} />)}
  </AbsoluteFill>
);
const FallsShots: React.FC = () => {
  const t = useT(), svg = (c: React.ReactNode) => <AbsoluteFill><svg width={1080} height={1920}>{c}</svg></AbsoluteFill>;
  if (N(t, 46.95, 52.95)) return <><FallsScene from={46.95} tip={60} drop={70} measure={50.6} />{svg(<><Tag x={540} y={420} size={104} on={lin(t, 47.8, 48.1)}>Victoria Falls</Tag><Tag x={870} y={1180} size={76} color="#ffe14a" on={lin(t, 50.9, 51.2)} sub="107 m">350 ft</Tag></>)}</>;
  if (N(t, 52.95, 55.95)) return <FallsScene close from={52.95} tip={53.6} drop={54.6} />;
  if (t >= 67.3) return <FallsScene close captain from={67.3} tip={68.6} drop={70.1} />;
  return null;
};
