import React from "react";

export const INK = "#2b1a12";
export type P2 = [number, number];
export const ink = (w = 7) => ({ stroke: INK, strokeWidth: w, strokeLinejoin: "round" as const, strokeLinecap: "round" as const });
export type Who = "susar" | "bahu" | "shohar" | "munna" | "jawan" | "beti" | "karim" | "darzi" | "motu" | "chacha" | "khala";
type Look = { skin: string; dark: string; cloth: string; shade: string; light: string; trim: string; legs: string; hair: string; shine: string; hat?: "fez" | "kalpak" | "cap" | "turban" | "topi" | "dupatta" | "kantop"; hatC?: string; hatD?: string; tache?: "thin" | "thick"; beard?: "full" | "goatee" | "long"; glasses?: boolean; old?: boolean; skirt?: boolean; iris: string;
  /** face: nose length 0.3-1.3, jaw 0-30 (heavier), chin -8..14 (longer), width of the head */ nose?: number; jaw?: number; chin?: number; wide?: number;
  bald?: boolean; woman?: boolean; vest?: string; /** wool shawl over both shoulders */ shawl?: string; shawlD?: string; /** height against a grown man, and the size of the head on it */ size?: number; headK?: number };
/** Everybody in the story. Muted earth colours, one cloth colour per person. */
export const LOOK: Record<Who, Look> = {
  susar: { skin: "#a87149", dark: "#784a2d", cloth: "#b9ac8e", shade: "#8b8067", light: "#d8ccb0", trim: "#8b8067", legs: "#b9ac8e", hair: "#ddd6c8", shine: "#a39b8c", hat: "kantop", hatC: "#5b4a3c", hatD: "#3d3027", beard: "long", tache: "thick", old: true, skirt: true, shawl: "#4c5a4a", shawlD: "#344034", nose: 1.2, chin: 4, wide: 0.98, iris: "#6f8086", size: 0.96 },
  bahu: { skin: "#b98359", dark: "#885738", cloth: "#8a3f45", shade: "#612a31", light: "#b0656a", trim: "#c79a45", legs: "#6d3036", hair: "#2a1d18", shine: "#6d5d55", hat: "dupatta", hatC: "#c98f4e", hatD: "#96652f", woman: true, nose: 0.58, jaw: 3, chin: 1, wide: 0.96, iris: "#4b2c1a", size: 0.92 },
  munna: { skin: "#b98359", dark: "#885738", cloth: "#5a7472", shade: "#3f5452", light: "#83a09d", trim: "#3f5452", legs: "#b9ab8c", hair: "#231916", shine: "#6d5d55", skirt: true, nose: 0.35, jaw: 12, chin: -8, wide: 1.04, iris: "#4b2c1a", size: 0.58, headK: 1.32 },
  jawan: { skin: "#a87149", dark: "#784a2d", cloth: "#b9ac8e", shade: "#8b8067", light: "#d8ccb0", trim: "#8b8067", legs: "#b9ac8e", hair: "#2b1f1a", shine: "#6d5d55", beard: "full", tache: "thick", skirt: true, shawl: "#4c5a4a", shawlD: "#344034", nose: 1.2, chin: 4, wide: 0.98, iris: "#6f8086", size: 1 },
  beti: { skin: "#b98359", dark: "#885738", cloth: "#c79a45", shade: "#8f6b2b", light: "#e0bd78", trim: "#7d3440", legs: "#8f6b2b", hair: "#2a1d18", shine: "#6d5d55", woman: true, nose: 0.35, jaw: 10, chin: -7, wide: 1.03, iris: "#4b2c1a", size: 0.56, headK: 1.32 },
  shohar: { skin: "#ad7850", dark: "#7c4d30", cloth: "#b98a4c", shade: "#8a6330", light: "#d6ad74", trim: "#8a6330", legs: "#d3c8ad", hair: "#231916", shine: "#6d5d55", tache: "thin", skirt: true, nose: 0.7, jaw: 12, iris: "#4b2c1a" },
  karim: { skin: "#94603c", dark: "#694126", cloth: "#c4b490", shade: "#958663", light: "#dfd2b3", trim: "#958663", legs: "#c4b490", hair: "#2b1f1a", shine: "#6d5d55", hat: "turban", hatC: "#8c3b2c", hatD: "#5f261d", tache: "thick", vest: "#4a4238", skirt: true, nose: 1.2, jaw: 26, wide: 1.09, iris: "#4b2c1a", size: 1.04 },
  darzi: { skin: "#b98359", dark: "#885738", cloth: "#75506b", shade: "#50364a", light: "#99748e", trim: "#50364a", legs: "#c8bda2", hair: "#3b241a", shine: "#7a5a48", glasses: true, tache: "thin", skirt: true, nose: 0.9, chin: 12, wide: 0.95, iris: "#4b2c1a" },
  motu: { skin: "#b57d57", dark: "#865638", cloth: "#a8672f", shade: "#7b481f", light: "#c98a50", trim: "#7b481f", legs: "#d6cbb2", hair: "#231916", shine: "#6d5d55", beard: "full", vest: "#5d3a2a", skirt: true, nose: 0.8, jaw: 30, wide: 1.13, iris: "#4b2c1a", size: 0.98 },
  chacha: { skin: "#94603c", dark: "#694126", cloth: "#8d8570", shade: "#665f4d", light: "#b3aa92", trim: "#665f4d", legs: "#8d8570", hair: "#5a5048", shine: "#8f8577", hat: "turban", hatC: "#c9bea4", hatD: "#9a8f76", beard: "goatee", old: true, skirt: true, nose: 1.3, chin: 6, iris: "#4b2c1a", size: 0.98 },
  khala: { skin: "#a87149", dark: "#784a2d", cloth: "#7d3440", shade: "#57222d", light: "#a55562", trim: "#c79a45", legs: "#5c2833", hair: "#8f8577", shine: "#b5ab9c", hat: "dupatta", hatC: "#a8672f", hatD: "#7b481f", woman: true, old: true, nose: 0.95, jaw: 20, wide: 1.05, iris: "#4b2c1a", size: 0.9 },
};
/** lid 0 open, 1 shut; brow: "calm" | "worry" | "stern" | "up" */
export type Face = { who: Who; lid?: number; look?: number; lookY?: number; mouth?: number; mood?: "calm" | "smile" | "sad" | "awe"; brow?: "calm" | "worry" | "stern" | "up"; tear?: number; wild?: boolean };

const HAIR = "M-56 -98 L-92 -112 Q-124 -200 -82 -272 Q-10 -330 66 -296 Q104 -270 93 -212 Q62 -240 22 -232 Q-8 -224 -10 -186 L-16 -138 L-40 -140 Q-50 -120 -56 -98Z";
const FRINGE = "M-56 -98 L-90 -108 Q-116 -166 -98 -226 L-70 -232 Q-40 -200 -44 -140 Q-50 -120 -56 -98Z";
const WILD = "M-56 -90 L-98 -96 L-86 -122 L-128 -148 L-100 -172 L-140 -214 L-104 -224 L-122 -276 L-78 -274 L-70 -326 L-28 -302 L6 -348 L30 -306 L78 -330 L82 -284 L122 -266 L93 -208 Q62 -236 22 -228 Q-8 -220 -10 -186 L-16 -138 L-40 -140 Q-50 -120 -56 -90Z";
/** Head three quarters to the right. Collar at 0,0, chin near 0, crown near -310, hat to -375. */
export const Head: React.FC<Face> = ({ who, lid = 0.18, look = 0, lookY = 0, mouth = 0, mood = "calm", brow = "calm", tear = 0, wild }) => {
  const L = LOOK[who], n = L.nose ?? 1, jw = L.jaw ?? 0, ch = L.chin ?? 0, glad = mood === "smile" || mood === "awe", hairC = L.hair;
  const kid = (L.size ?? 1) < 0.7, soft = kid || (L.woman && !L.old);
  const eye = (cx: number, rx: number, ry0: number, k: number) => {
    const ry = ry0 * (kid ? 1.35 : L.woman ? 1.12 : 1);
    const top = -146 - ry, cut = -146 - ry + lid * ry * 1.75, id = `e${who}${cx}`, shut = lid > 0.9;
    return <g key={cx}>
      {shut ? <path d={`M${cx - rx} -142 Q${cx} ${-126} ${cx + rx} -143`} fill="none" {...ink(5.5)} /> : <>
        <clipPath id={id}><path d={`M${cx - rx} -143 Q${cx - rx * 0.4} ${top - 3} ${cx + rx * 0.2} ${top} Q${cx + rx * 0.9} ${top + 4} ${cx + rx} -144 Q${cx + rx * 0.2} ${-146 + ry + 4} ${cx - rx} -143Z`} /></clipPath>
        <g clipPath={`url(#${id})`}><rect x={cx - 40} y="-190" width="80" height="90" fill="#eae1ce" /><g transform={`translate(${cx + look * rx * 0.42} ${-146 + lookY * 7}) scale(${k} 1)`}><circle r="11.5" fill={L.iris} /><circle r="6" fill="#120b08" /><circle cx="3.5" cy="-4" r="3" fill="#fff" /></g>
          <rect x={cx - 40} y="-200" width="80" height={cut + 200} fill={L.dark} /></g>
        <path d={`M${cx - rx} -143 Q${cx - rx * 0.4} ${top - 3} ${cx + rx * 0.2} ${top} Q${cx + rx * 0.9} ${top + 4} ${cx + rx} -144 Q${cx + rx * 0.2} ${-146 + ry + 4} ${cx - rx} -143Z`} fill="none" {...ink(3.2)} />
        <path d={`M${cx - rx - 3} ${Math.max(-146, cut) + (lid > 0.4 ? 0 : 4)} Q${cx} ${cut - (lid > 0.4 ? 3 : 6)} ${cx + rx + 2} ${Math.max(-148, cut)}`} fill="none" {...ink(5.5)} /></>}
      {soft ? null : <path d={`M${cx - rx * 0.8} -120 Q${cx} -112 ${cx + rx * 0.75} -121`} fill="none" stroke={INK} strokeWidth="2.6" opacity=".45" strokeLinecap="round" />}
    </g>;
  };
  const b = { calm: [0, 0], worry: [10, -10], stern: [-8, 12], up: [-12, -10] }[brow], hatD = L.hatD, hat = L.hatC;
  return <g transform={`scale(${L.wide ?? 1} 1)`}>
    {L.hat === "turban" ? <path d="M-70 -250 Q-128 -200 -118 -40 L-78 -30 Q-84 -150 -40 -230Z" fill={L.hatD} {...ink()} /> : null}
    <path d="M-80 -110 L-76 6 Q-34 34 6 8 L-2 -40 L-6 -130Z" fill={L.dark} {...ink()} />{L.woman && L.hat !== "dupatta" ? <g><path d="M-60 -200 Q-150 -190 -132 -110 Q-160 -70 -130 -36 Q-156 4 -124 40 Q-140 80 -112 112 L-88 108 Q-78 70 -92 40 Q-64 0 -90 -36 Q-62 -70 -84 -112Z" fill={L.hair} {...ink(6)} /><path d="M-134 -104 L-88 -84 M-134 -34 L-90 -10 M-126 40 L-92 58" {...ink(4)} opacity=".6" /><path d="M-122 104 L-82 100 L-70 150 L-100 134 L-128 154Z" fill="#a13f36" {...ink(5)} /></g> : null}
    {L.bald ? <path d="M-92 -190 Q-104 -312 0 -318 Q92 -314 92 -226Z" fill={L.skin} {...ink()} /> : null}
    <path d={`M-62 -232 L88 -238 Q97 -196 90 -168 Q86 -146 ${90 + 2 * n} -130 L${91 + 22 * n} -90 Q${91 + 31 * n} -64 ${90 + 9 * n} -56 Q88 -52 81 -57 L80 -38 Q84 ${-12 + ch} 58 ${-2 + ch} Q18 ${10 + ch + jw * 0.2} ${-16 - jw * 0.5} ${-14 + ch * 0.6 + jw * 0.4} L-55 ${-58 + jw} L-62 -100Z`} fill={L.skin} {...ink()} />
    {L.bald ? <path d="M-56 -238 H84 V-216 H-56Z" fill={L.skin} /> : null}
    {/* soft shadow under the hair, along the jaw and beside the nose */}
    <path d="M-58 -100 L-52 -60 L-14 -16 Q18 6 56 -5 Q30 -22 4 -40 Q-22 -62 -30 -112Z" fill={L.dark} opacity=".5" /><path d="M-10 -228 L88 -234 L90 -212 Q40 -222 -8 -190Z" fill={L.dark} opacity=".55" /><ellipse cx="30" cy="-96" rx="24" ry="16" fill="#a8482f" opacity=".16" />
    <path d="M56 -140 Q66 -118 60 -98" fill="none" stroke={L.dark} strokeWidth="5" opacity=".8" strokeLinecap="round" />
    <path d="M81 -57 Q66 -54 62 -68 Q61 -82 71 -86" fill="none" {...ink(5)} />{n > 0.7 ? <path d="M84 -66 Q92 -72 100 -66" fill="none" {...ink(3.5)} /> : null}{L.woman ? <path d="M2 -140 L-10 -148 M6 -146 L-2 -156" {...ink(3.5)} /> : null}
    {soft ? null : <path d="M58 -74 Q42 -62 38 -46" fill="none" stroke={INK} strokeWidth="3" opacity=".5" strokeLinecap="round" />}
    {eye(28, 24, 17, 1)}{eye(75, 14, 16, 0.78)}
    {L.old ? <path d="M-6 -140 L-20 -148 M-6 -132 L-20 -132 M8 -204 Q40 -212 74 -204 M12 -108 Q30 -102 46 -108" fill="none" stroke={INK} strokeWidth="2.8" opacity=".5" strokeLinecap="round" /> : null}
    <path d={`M-4 ${-172 + b[0]} Q22 ${-194 + (b[0] + b[1]) / 2} 54 ${-176 + b[1]} L53 ${-166 + b[1]} Q22 ${-181 + (b[0] + b[1]) / 2} -4 ${-172 + b[0]}Z`} fill={L.woman && !L.old ? "#231916" : L.hair} {...ink(L.woman ? 1.5 : 4.5)} /><path d={`M64 ${-176 + b[1]} Q80 ${-190 + (b[0] + b[1]) / 2} 94 ${-174 + b[0] * 0.8} L92 ${-168 + b[0] * 0.8} Q79 ${-178 + (b[0] + b[1]) / 2} 65 ${-167 + b[1]}Z`} fill={L.woman && !L.old ? "#231916" : L.hair} {...ink(L.woman ? 1.5 : 4)} />
    {L.beard === "full" ? <path d="M-52 -104 Q-40 -58 0 -46 Q26 -52 50 -48 L80 -42 Q92 10 58 40 Q20 58 -18 18 Q-56 -20 -60 -96Z" fill={hairC} {...ink()} /> : null}
    {L.beard === "goatee" ? <path d="M18 -8 Q46 -16 78 -14 Q80 36 48 62 Q22 34 18 -8Z" fill={hairC} {...ink()} /> : null}
    {L.beard === "long" ? <path d="M-50 -100 Q-38 -56 2 -44 Q28 -52 50 -46 L80 -42 Q96 40 50 118 Q0 80 -24 18 Q-54 -20 -58 -92Z" fill={hairC} {...ink()} /> : null}
    {L.beard ? <path d="M20 4 Q22 24 32 38 M42 -2 Q44 24 46 44 M62 -4 Q64 18 58 32" fill="none" stroke={L.shine} strokeWidth="3.5" strokeLinecap="round" /> : null}
    {mouth > 0.12 ? <g><path d={`M22 -40 Q48 -50 77 -42 Q74 ${-34 + mouth * 26} 52 ${-32 + mouth * 27} Q30 ${-32 + mouth * 24} 22 -40Z`} fill="#431313" {...ink(5)} /><path d="M29 -40 Q50 -47 72 -41 L70 -35 Q50 -40 31 -35Z" fill="#e6dcc6" />{mouth > 0.4 ? <path d={`M38 ${-32 + mouth * 19} Q52 ${-40 + mouth * 19} 64 ${-31 + mouth * 19}`} fill="none" stroke="#9c4a40" strokeWidth="7" strokeLinecap="round" /> : null}</g>
      : <path d={glad ? "M18 -46 Q46 -22 78 -42" : mood === "sad" ? "M24 -28 Q50 -46 76 -32" : "M22 -36 Q50 -40 77 -37"} fill="none" {...ink(5.5)} />}
    {glad && mouth <= 0.12 ? <path d="M12 -54 Q14 -44 20 -42 M34 -24 Q50 -18 62 -24" fill="none" {...ink(3)} /> : null}
    {L.tache === "thin" ? <path d="M12 -44 Q42 -60 80 -54 Q88 -50 90 -44 Q50 -52 12 -44Z" fill={hairC} {...ink(4.5)} /> : L.tache === "thick" ? <path d={glad ? "M0 -60 Q14 -46 34 -52 Q58 -66 74 -54 Q90 -48 104 -62 Q100 -40 78 -40 Q62 -46 44 -38 Q12 -34 0 -60Z" : "M4 -30 Q12 -60 62 -60 Q94 -58 98 -36 Q82 -46 62 -46 Q30 -46 4 -30Z"} fill={hairC} {...ink(5)} /> : null}
    <path d={wild ? WILD : L.bald ? FRINGE : HAIR} fill={hairC} {...ink()} />
    {L.woman ? <path d="M22 -232 Q30 -276 60 -296" fill="none" {...ink(4)} /> : null}
    <path opacity={L.bald ? 0 : 0.7} d="M-80 -190 Q-72 -250 -20 -276 M-52 -200 Q-44 -244 4 -262 M20 -284 Q56 -286 76 -262" fill="none" stroke={L.shine} strokeWidth="4" strokeLinecap="round" />
    <path d="M-46 -158 Q-88 -176 -88 -130 Q-84 -92 -52 -98 Q-42 -110 -46 -158Z" fill={L.skin} {...ink(6)} /><path d="M-58 -150 Q-78 -146 -66 -116" fill="none" {...ink(3.5)} opacity=".7" />
    {L.glasses ? <g fill="none"><path d="M-46 -146 L2 -150" {...ink(5)} /><ellipse cx="29" cy="-145" rx="29" ry="26" fill="#f4e6b8" fillOpacity=".12" {...ink(5.5)} /><ellipse cx="78" cy="-145" rx="17" ry="25" fill="#f4e6b8" fillOpacity=".12" {...ink(5.5)} /></g> : null}
    {L.hat === "dupatta" ? <g><path d="M52 -240 Q58 -300 40 -322 Q-20 -350 -84 -306 Q-140 -250 -138 -120 Q-138 -20 -160 60 L-30 66 Q-66 10 -58 -60 Q-52 -150 -14 -206 Q14 -238 52 -240Z" fill={hat} {...ink()} /><path d="M-60 -318 Q-138 -260 -134 -120 Q-136 -20 -154 54 L-108 56 Q-100 -40 -100 -130 Q-98 -250 -30 -334Z" fill={hatD} opacity=".75" /><path d="M46 -254 Q0 -254 -30 -214 Q-70 -150 -74 -60 Q-76 0 -52 56" fill="none" stroke={L.trim} strokeWidth="8" opacity=".9" /></g> : null}
    {L.hat === "turban" ? <g><path d="M-108 -204 Q-128 -326 -30 -356 Q92 -364 106 -242 Q0 -262 -108 -204Z" fill={hat} {...ink()} /><path d="M-104 -210 Q-120 -320 -40 -350 Q-70 -290 -60 -230Z" fill={hatD} opacity=".7" /><path d="M-84 -300 Q10 -336 100 -276 M-98 -252 Q0 -302 104 -256 M-50 -340 Q30 -350 76 -318" fill="none" stroke={INK} strokeWidth="3.4" opacity=".55" strokeLinecap="round" /><path d="M30 -300 Q52 -322 76 -300 Q54 -282 30 -300Z" fill={hat} {...ink(4)} /></g> : null}
    {L.hat === "kantop" ? <g><path d="M-100 -200 Q-118 -330 0 -346 Q108 -338 104 -232 Q30 -262 -14 -222 Q-34 -190 -34 -120 Q-40 -60 -62 -44 Q-100 -70 -100 -200Z" fill={hat} {...ink()} /><path d="M-97 -204 Q-108 -316 -30 -338 Q-66 -280 -62 -190 Q-66 -100 -66 -52 Q-94 -80 -97 -204Z" fill={hatD} opacity=".7" /><path d="M-14 -222 Q30 -262 104 -232 L104 -256 Q30 -290 -30 -240Z" fill={hatD} {...ink(5)} />{[-60, -20, 24, 66].map((x, i) => <path key={x} d={`M${x} ${-318 + Math.abs(i - 1.6) * 10} q6 30 -4 52`} fill="none" stroke={INK} strokeWidth="3.4" opacity=".45" strokeLinecap="round" />)}</g> : null}
    {L.hat === "topi" ? <g><path d="M-96 -222 L-84 -292 Q0 -322 80 -292 L96 -232 Q0 -258 -96 -222Z" fill={hat} {...ink()} /><path d="M-92 -226 L-81 -290 L-44 -300 L-52 -238Z" fill={hatD} opacity=".75" />{[-30, 2, 34, 64].map((x) => <circle key={x} cx={x} cy={-268 + Math.abs(x) * 0.08} r="6" fill="#d0b98a" />)}</g> : null}
    {L.hat === "fez" ? <g><path d="M-98 -214 L-78 -352 Q4 -368 78 -352 L98 -222 Q0 -248 -98 -214Z" fill={hat} {...ink()} /><path d="M-94 -218 L-75 -346 L-34 -354 L-46 -230Z" fill={hatD} opacity=".75" /><path d="M-78 -352 Q4 -336 78 -352" fill="none" {...ink(4)} opacity=".6" /><path d="M0 -358 Q-70 -372 -98 -330 V-270" fill="none" {...ink(5)} /><path d="M-107 -276 h18 l5 46 h-28Z" fill={INK} /></g> : null}
    {L.hat === "kalpak" ? <g><path d="M-104 -210 Q-126 -310 -88 -368 Q4 -394 92 -368 Q122 -306 101 -222 Q0 -250 -104 -210Z" fill={hat} {...ink()} /><path d="M-100 -216 Q-120 -310 -84 -362 L-40 -376 Q-66 -300 -50 -230Z" fill={hatD} opacity=".8" />{Array.from({ length: 22 }, (_, i) => <path key={i} d={`M${-84 + (i % 8) * 23 + (Math.floor(i / 8) % 2) * 10} ${-338 + Math.floor(i / 8) * 36} q7 -9 13 1`} stroke="#7b6a5d" strokeWidth="3.5" fill="none" strokeLinecap="round" />)}<path d="M-88 -368 Q4 -394 92 -368 Q4 -350 -88 -368Z" fill="#7d2b26" {...ink(5)} /><path d="M46 -322 A21 21 0 1 0 46 -286 A24 24 0 0 1 46 -322Z" fill="#c79a45" {...ink(4)} /></g> : null}
    {L.hat === "cap" ? <g><path d="M-104 -208 Q-124 -326 0 -330 Q112 -328 104 -236 Q0 -254 -104 -208Z" fill={hat} {...ink()} /><path d="M-100 -214 Q-112 -300 -46 -322 Q-66 -270 -58 -228Z" fill={hatD} opacity=".7" /><path d="M20 -246 Q88 -254 142 -216 Q94 -214 40 -226Z" fill={hatD} {...ink(6)} /></g> : null}
    {tear > 0 ? <path transform={`translate(30 ${-118 + tear * 74})`} d="M0 -15 Q11 4 0 9 Q-11 4 0 -15Z" fill="#d7e6e4" stroke="#40565a" strokeWidth="3" opacity={tear > 0.9 ? 0 : 0.95} /> : null}
  </g>;
};

/** Small hand at the wrist, pointing along +x. */
export type HandKind = "fist" | "open" | "point" | "flat";
const Hand: React.FC<{ who: Who; kind: HandKind }> = ({ who, kind }) => {
  const s = LOOK[who].skin, fin = (y: number, l: number, a: number) => <path key={y} transform={`translate(44 ${y}) rotate(${a})`} d={`M0 -8 H${l} Q${l + 10} 0 ${l} 8 H0Z`} fill={s} {...ink(5)} />;
  if (kind === "open") return <g>{fin(-19, 46, -14)}{fin(-6, 54, -4)}{fin(8, 50, 6)}{fin(21, 38, 16)}<path d="M-6 -24 Q22 -34 52 -26 Q62 0 52 28 Q20 34 -6 24Z" fill={s} {...ink(5.5)} /><path d="M46 -20 V22" stroke={s} strokeWidth="9" /><path d="M14 -26 Q22 -54 40 -52 Q50 -44 36 -22" fill={s} {...ink(5)} /></g>;
  if (kind === "point") return <g><path d="M40 -22 H98 Q108 -14 98 -6 H40Z" fill={s} {...ink(5)} /><path d="M-6 -24 Q24 -34 56 -24 Q68 2 56 26 Q20 34 -6 24Z" fill={s} {...ink(5.5)} /><path d="M30 0 H60 M30 13 H58" {...ink(3.5)} /></g>;
  if (kind === "flat") return <g><path d="M-6 -20 Q50 -32 104 -14 Q112 -2 100 8 Q50 22 -6 20Z" fill={s} {...ink(5.5)} /><path d="M52 -4 H100 M50 6 H92" {...ink(3)} opacity=".7" /><path d="M10 -20 Q26 -44 44 -36 Q46 -26 34 -18" fill={s} {...ink(5)} /></g>;
  return <g><path d="M-6 -25 Q26 -36 58 -26 Q70 0 58 27 Q22 36 -6 25Z" fill={s} {...ink(5.5)} /><path d="M28 -10 H62 M28 3 H64 M28 15 H60" {...ink(3.2)} opacity=".75" /><path d="M8 -26 Q34 -40 48 -24 Q42 -10 20 -14" fill={s} {...ink(4.5)} /></g>;
};
const elbow = (a: P2, b: P2, bend: number, L1 = 152, L2 = 148): P2 => { const dx = b[0] - a[0], dy = b[1] - a[1], d = Math.max(30, Math.min(Math.hypot(dx, dy), L1 + L2 - 2)), k = (L1 * L1 - L2 * L2 + d * d) / (2 * d), h = Math.sqrt(Math.max(0, L1 * L1 - k * k)), q = Math.atan2(dy, dx); return [a[0] + Math.cos(q) * k - Math.sin(q) * h * bend, a[1] + Math.sin(q) * k + Math.cos(q) * h * bend]; };
const Arm: React.FC<{ who: Who; from: P2; to: P2; bend: number; kind: HandKind; turn?: number; far?: boolean; children?: React.ReactNode }> = ({ who, from, to, bend, kind, turn = 0, far, children }) => {
  const C = LOOK[who], e = elbow(from, to, bend), a = Math.atan2(to[1] - e[1], to[0] - e[0]) * 57.3, d = `M${from} L${e} L${to}`;
  return <g>
    <g transform={`translate(${to[0]} ${to[1]}) rotate(${a + turn})`}>{children}<Hand who={who} kind={kind} /></g>
    <g fill="none" strokeLinejoin="round"><path d={d} stroke={INK} strokeWidth="77" /><circle cx={from[0]} cy={from[1]} r="38" fill={INK} /><path d={d} stroke={far ? C.shade : C.cloth} strokeWidth="63" /><circle cx={from[0]} cy={from[1]} r="32" fill={far ? C.shade : C.cloth} />
      <path d={d} stroke={C.shade} strokeWidth="17" transform="translate(-17 14)" opacity=".75" />{far ? null : <path d={d} stroke={C.light} strokeWidth="5" transform="translate(10 -17)" opacity=".6" />}
      <path d={`M${e[0] - 10} ${e[1] - 16} l20 12 M${e[0] - 2} ${e[1] + 6} l18 4`} stroke={INK} strokeWidth="3.4" opacity=".55" strokeLinecap="round" /></g>
    <g transform={`translate(${to[0]} ${to[1]}) rotate(${a})`}><rect x="-24" y="-37" width="24" height="74" rx="4" fill={C.trim} {...ink(5.5)} /></g>
  </g>;
};
export type Pose = "stand" | "walk" | "run" | "sit" | "floor" | "kneel" | "lie";
export type Arms = "rest" | "belt" | "chest" | "pray" | "think" | "weep" | "give" | "stop" | "point" | "hug" | "up";
/** Ready arm positions: near hand, far hand, kind of hand, turn at the wrist. `near` and `far` win over them. */
const ARMS: Record<Arms, { near: P2; far: P2; nh?: HandKind; fh?: HandKind; nt?: number; ft?: number; nb?: number; fb?: number }> = {
  rest: { near: [-112, -388], far: [92, -392] }, belt: { near: [-10, -478], far: [92, -392] }, chest: { near: [34, -598], far: [92, -392], nh: "flat", nt: -10 },
  pray: { near: [118, -610], far: [140, -616], nh: "flat", fh: "flat", nt: -38, ft: -40 }, think: { near: [78, -704], far: [70, -510], nt: -30 }, weep: { near: [64, -836], far: [100, -836], nh: "flat", nt: -20 },
  give: { near: [170, -560], far: [186, -540], nh: "open", fh: "open", nt: 10 }, stop: { near: [150, -690], far: [92, -392], nh: "open", nt: -40 }, point: { near: [190, -660], far: [92, -392], nh: "point" }, hug: { near: [150, -560], far: [170, -520], nh: "flat", fh: "flat", nt: 24, ft: 20 }, up: { near: [-150, -940], far: [140, -950], nh: "open", fh: "open", nb: -1, fb: 1 },
};
export type Body = Face & { pose?: Pose; arms?: Arms; near?: P2; far?: P2; nearBend?: number; farBend?: number; nearHand?: HandKind; farHand?: HandKind; nearTurn?: number; farTurn?: number; lean?: number; nod?: number; /** phase of the steps for walk and run: 2 pi = two steps */ walk?: number; prop?: React.ReactNode; farProp?: React.ReactNode; noShadow?: boolean };
const DROP: Record<Pose, number> = { stand: 0, walk: 4, run: 6, sit: 160, floor: 322, kneel: 196, lie: 0 };
/** Whole person looking right (left: scale(-1 1)). Feet at 0,0; collar at -735; hands are placed in the same space, measured on a standing person.
 *  sit = on something 240 high at the hip; floor = cross-legged; lie = on the back, head to the left. */
export const Person: React.FC<Body> = ({ who, pose: P0, arms = "rest", near, far, nearBend, farBend, nearHand, farHand, nearTurn, farTurn, lean = 0, nod = 0, walk, prop, farProp, noShadow, ...face }) => {
  const C = LOOK[who], pose: Pose = P0 ?? (walk === undefined ? "stand" : "walk"), A = ARMS[arms], up = pose === "stand" || pose === "walk" || pose === "run" || pose === "lie", ph = walk ?? 0, k = C.size ?? 1;
  const long = C.woman && up, hem = !up ? -392 : long ? -128 : C.skirt ? -230 : -372, dy = DROP[pose] - (pose === "run" ? Math.abs(Math.cos(ph)) * 34 : 0);
  const swing = (o: number): P2 => pose === "walk" ? [Math.sin(ph + o) * 96, -40 - Math.max(0, Math.cos(ph + o)) * 34] : [Math.sin(ph + o) * 176 - 20, -44 - Math.max(0, Math.cos(ph + o)) * 150];
  const leg = (dark: boolean) => {
    const x = dark ? 34 : -44, hip: P2 = [x, -410 + dy], o = dark ? Math.PI : 0;
    const foot: P2 = pose === "sit" ? [x + 176, -40] : pose === "floor" ? (dark ? [-40, -34] : [70, -30]) : pose === "kneel" ? [x - 150, -34] : pose === "walk" || pose === "run" ? [swing(o)[0] + x * 0.5, swing(o)[1]] : [x, -40];
    const knee: P2 = pose === "floor" ? (dark ? [196, -62] : [-186, -58]) : pose === "kneel" ? [x + 34, -36] : pose === "sit" ? [x + 172, -226] : elbow(hip, foot, -1, 183, 183), d = `M${hip} L${knee} L${foot}`, q = pose === "kneel" ? 150 : pose === "run" ? Math.min(60, Math.max(0, (-40 - foot[1]) * 0.5)) : 0, col = C.woman ? C.cloth : C.legs;
    return <g key={String(dark)}><g transform={`translate(${foot[0]} ${foot[1]}) rotate(${q})`}><path d="M-34 -8 L34 -8 Q82 6 92 32 Q30 42 -40 32Z" fill="#4a2c1e" {...ink(6)} /></g>
      <g fill="none" strokeLinejoin="round"><path d={d} stroke={INK} strokeWidth="84" /><path d={d} stroke={col} strokeWidth="70" />{dark ? <path d={d} stroke={INK} strokeWidth="70" opacity=".28" /> : <path d={d} stroke={INK} strokeWidth="18" opacity=".2" transform="translate(-22 6)" />}</g>
      {!up ? <path d={`M${knee[0] - 16} ${knee[1] - 20} q22 6 30 26`} fill="none" stroke={INK} strokeWidth="4" opacity=".5" strokeLinecap="round" /> : null}</g>;
  };
  const N = near ?? A.near, F = far ?? A.far, sway = pose === "walk" && !near && arms === "rest" ? Math.sin(ph) * 46 : 0, run = pose === "run" && !near && arms === "rest";
  const nHand: P2 = run ? [-40 + Math.sin(ph) * -130, -540] : [N[0] - sway, N[1] + Math.abs(sway) * 0.16], fHand: P2 = run ? [80 + Math.sin(ph) * 130, -560] : far ? F : [F[0] + sway, F[1] + Math.abs(sway) * 0.16];
  const figure = <g>
    {pose === "floor" ? null : <>{leg(true)}{leg(false)}</>}
    <g transform={`translate(0 ${dy})`}><g transform={`rotate(${lean + (pose === "run" ? 13 : 0)} 0 -440)`}>
      <Arm who={who} from={[62, -672]} to={fHand} bend={farBend ?? A.fb ?? 1} kind={farHand ?? A.fh ?? "fist"} turn={farTurn ?? (far ? 0 : A.ft ?? 0)} far>{farProp}</Arm>
      <path d={`M-122 -462 H94 L${long ? 150 : C.skirt && up ? 146 : 112} ${hem} Q0 ${hem + 22} ${long ? -170 : C.skirt && up ? -164 : -136} ${hem}Z`} fill={C.cloth} {...ink()} /><path d={`M-120 -458 H-62 L${C.skirt || long ? -84 : -76} ${hem + 10} L${C.skirt && up ? -160 : -132} ${hem + 1}Z`} fill={C.shade} opacity=".75" />{(C.skirt || long) && up ? <path d={`M-20 -440 L-26 ${hem + 14} M40 -440 L62 ${hem + 10}`} fill="none" stroke={INK} strokeWidth="3.4" opacity=".5" strokeLinecap="round" /> : null}{long ? <path d={`M-166 ${hem - 16} Q0 ${hem + 6} 148 ${hem - 16}`} fill="none" stroke={C.trim} strokeWidth="9" /> : null}
      <path d="M-74 -738 Q-134 -724 -140 -640 L-122 -456 H96 L104 -640 Q104 -716 42 -742Z" fill={C.cloth} {...ink()} /><path d="M-90 -728 Q-132 -706 -136 -640 L-119 -460 H-66 L-84 -640 Q-86 -700 -60 -732Z" fill={C.shade} opacity=".75" /><path d="M86 -690 Q98 -660 96 -620" fill="none" stroke={C.light} strokeWidth="6" opacity=".7" strokeLinecap="round" />
      {C.vest ? <><path d="M-74 -736 Q-122 -722 -130 -650 L-120 -440 H12 L10 -600 Q4 -690 -18 -738Z M66 -734 Q98 -712 100 -640 L95 -440 H60 L62 -600Z" fill={C.vest} {...ink(6)} /><path d="M-90 -724 Q-122 -706 -126 -650 L-117 -444 H-74 L-86 -640Z" fill={INK} opacity=".22" /></> : null}
      <path d="M28 -738 Q44 -600 40 -462 M52 -736 Q68 -600 62 -462" fill="none" {...ink(4.5)} />{[-680, -610, -540].map((y) => <circle key={y} cx={51 + (y + 740) * 0.03} cy={y} r="6.5" fill={C.trim} {...ink(3)} />)}
      <path d="M-20 -520 Q0 -500 28 -506 M-52 -570 q18 4 32 -4" fill="none" stroke={INK} strokeWidth="3.4" opacity=".5" strokeLinecap="round" />
      {C.vest || C.woman ? null : <><path d={`M-126 -486 H98 V-448 H-126Z`} fill={C.skirt ? C.shade : "#5a3a26"} {...ink(5.5)} />{C.skirt ? null : <rect x="36" y="-491" width="34" height="48" rx="4" fill="#c79a45" {...ink(4)} />}</>}
      {C.shawl ? <g><path d="M-92 -744 Q-156 -716 -158 -610 L-150 -430 Q-70 -404 -8 -426 L10 -560 Q40 -500 62 -470 L112 -478 Q124 -640 104 -704 Q84 -738 46 -748 Q-10 -700 -92 -744Z" fill={C.shawl} {...ink(6)} /><path d="M-92 -738 Q-150 -706 -152 -610 L-145 -434 L-92 -420 L-104 -620 Q-104 -700 -66 -732Z" fill={C.shawlD} opacity=".75" /><path d="M-60 -716 Q-20 -610 -26 -430 M46 -742 Q10 -660 10 -560 M-128 -640 Q-112 -560 -118 -436" fill="none" stroke={INK} strokeWidth="3.6" opacity=".5" strokeLinecap="round" />{Array.from({ length: 11 }, (_, q) => <path key={q} d={`M${-146 + q * 13.5} ${-428 + Math.sin(q / 3.2) * 12} l-3 24`} stroke={C.shawlD} strokeWidth="5" strokeLinecap="round" />)}</g> : null}
      {C.hat === "dupatta" ? null : <path d="M-86 -734 Q-40 -704 10 -716 L46 -738 L30 -712 Q-10 -688 -84 -712Z" fill={C.shade} />}
      <g transform={`translate(-4 -738) rotate(${nod}) scale(${C.headK ?? 1})`}><Head who={who} {...face} /></g>
      {C.hat === "dupatta" ? <path d="M-150 -690 Q-60 -640 60 -712 L96 -690 Q80 -620 -40 -590 Q-120 -590 -150 -640Z" fill={C.hatC} {...ink(6)} /> : C.beard === "long" ? null : <path d="M-86 -740 Q-40 -704 10 -716 L46 -744 L30 -712 Q-10 -688 -84 -712Z" fill={C.trim} {...ink(5)} />}
      {pose === "floor" ? <g transform={`translate(0 ${-dy})`}>{leg(true)}{leg(false)}</g> : null}
      <Arm who={who} from={[-88, -668]} to={nHand} bend={nearBend ?? A.nb ?? 1} kind={nearHand ?? A.nh ?? "fist"} turn={nearTurn ?? (near ? 0 : A.nt ?? 0)}>{prop}</Arm>
      {C.shawl ? <g><path d="M-70 -748 Q-150 -728 -168 -640 L-172 -560 Q-120 -524 -44 -556 L-22 -716Z" fill={C.shawl} {...ink(6)} /><path d="M-84 -738 Q-146 -716 -162 -640 L-165 -564 Q-140 -548 -112 -546 L-116 -650 Q-112 -712 -66 -738Z" fill={C.shawlD} opacity=".75" /><path d="M-40 -716 Q-72 -640 -70 -556" fill="none" stroke={INK} strokeWidth="3.6" opacity=".5" strokeLinecap="round" />{Array.from({ length: 9 }, (_, q) => <path key={q} d={`M${-166 + q * 14.5} ${-552 + Math.sin(q / 2.6) * 16} l-3 24`} stroke={C.shawlD} strokeWidth="5" strokeLinecap="round" />)}</g> : null}
    </g></g></g>;
  return <g transform={`scale(${k})`}>{noShadow ? null : pose === "lie" ? <ellipse cx="-520" cy="6" rx="560" ry="26" fill="#1f0f08" opacity=".38" /> : <ellipse cx="6" cy="4" rx={pose === "floor" ? 270 : pose === "run" ? 130 : 170} ry="20" fill="#1f0f08" opacity=".38" />}{pose === "lie" ? <g transform="translate(0 -136) rotate(-90)">{figure}</g> : figure}</g>;
};

/** Big arm for close-ups of hands: comes from the top, fist holding something at 0,0. */
export const BigArm: React.FC<{ who: Who; finger?: boolean }> = ({ who, finger }) => { const C = LOOK[who]; return <g>
  {finger ? <path d="M-26 20 L-22 128 Q0 156 22 128 L30 20Z" fill={C.skin} {...ink(9)} /> : null}{finger ? <path d="M-12 128 Q0 140 12 128 L10 112 H-10Z" fill="#dcb492" {...ink(4)} /> : null}
  <path d="M-78 -190 Q-112 -90 -92 -4 Q-70 52 6 50 Q84 48 98 -8 Q112 -100 76 -190Z" fill={C.skin} {...ink(10)} /><path d="M-76 -186 Q-108 -90 -88 -6 Q-72 40 -30 46 Q-62 -60 -42 -186Z" fill={C.dark} opacity=".45" />
  <path d="M-40 44 Q-46 0 -30 -26 M4 48 Q0 4 10 -24 M48 42 Q48 6 52 -20" fill="none" {...ink(5.5)} /><path d="M82 -120 Q142 -76 116 -4 Q100 34 66 14 Q60 -30 62 -70" fill={C.skin} {...ink(8)} />
  <path d="M-104 -230 L-150 -1300 H190 L112 -230Z" fill={C.cloth} {...ink(10)} /><path d="M-100 -232 L-146 -1300 H-50 L-44 -232Z" fill={C.shade} opacity=".75" /><path d="M20 -330 Q0 -600 30 -900 M66 -420 q14 -200 4 -420" fill="none" stroke={INK} strokeWidth="5" opacity=".45" /><rect x="-116" y="-262" width="236" height="78" rx="8" fill={C.trim} {...ink(9)} /></g>; };

export const Lamp: React.FC<{ f: number }> = ({ f }) => <g><path d={`M50 -20 C32 -42 38 -72 ${52 + Math.sin(f * 0.7) * 4} -102 C70 -72 72 -42 50 -20Z`} fill="#f3a93c" /><path d="M51 -22 C42 -38 46 -54 53 -70 C61 -54 62 -38 51 -22Z" fill="#fff3c4" /><path d="M-76 -30 Q0 -12 84 -34 Q68 12 0 12 Q-60 12 -76 -30Z" fill="#8a4a2c" {...ink(6)} /><path d="M-56 -8 Q0 8 54 -8" stroke="#5e2f1b" strokeWidth="9" fill="none" /></g>;


/** Mud wall with a rounded top: from x0 to x1, top at y, foot at y2. `gap` = broken place [x, width, depth]. */
export const MudWall: React.FC<{ x0: number; x1: number; y: number; y2: number; c?: string; d?: string }> = ({ x0, x1, y, y2, c = "#a56f47", d = "#7d5032" }) => { const n = Math.ceil((x1 - x0) / 120); let t = `M${x0} ${y2} V${y}`; for (let i = 0; i < n; i++) t += ` q60 ${-16 - (i * 7) % 13} 120 ${(i % 2 ? 7 : -7)}`; return <g><path d={`${t} V${y2}Z`} fill={c} {...ink(7)} /><path d={`M${x0} ${y + 34} H${x1} V${y + 58} H${x0}Z`} fill={d} opacity=".45" />{Array.from({ length: 26 }, (_, i) => { const px = x0 + ((i * 197) % (x1 - x0)), py = y + 90 + ((i * 131) % Math.max(60, y2 - y - 130)); return <path key={i} d={`M${px} ${py} q24 -6 ${40 + (i % 4) * 14} 2`} fill="none" stroke={d} strokeWidth={4 + (i % 3)} strokeLinecap="round" opacity=".6" />; })}<path d={`M${x0 + (x1 - x0) * 0.68} ${y + 60} l-16 60 l22 44 l-14 70`} fill="none" stroke={INK} strokeWidth="4" opacity=".55" strokeLinecap="round" /></g>; };
/** Large open hand, palm up, fingers to the right; wrist at 0,0. dust 0-1. */
export const Palm: React.FC<{ who: Who; dust?: number; curl?: number }> = ({ who, dust = 0, curl = 0 }) => { const C = LOOK[who]; return <g>
  {[[-96, 200, -10], [-36, 232, -3], [26, 218, 4], [84, 168, 12]].map(([y, l, r], i) => <g key={i} transform={`translate(196 ${y}) rotate(${r - curl * (14 - i * 3)})`}><path d={`M-24 -31 H${l * (1 - curl * 0.3)} q34 4 34 31 q0 27 -34 31 H-24Z`} fill={C.skin} {...ink(9)} /><path d={`M${l * 0.36} -24 q9 24 0 48 M${l * 0.7 * (1 - curl * 0.3)} -23 q9 23 0 46`} fill="none" {...ink(4)} opacity=".6" /><ellipse cx={l * 0.82 * (1 - curl * 0.3)} rx="34" ry="19" fill="#5b3b28" opacity={0.62 * dust} /></g>)}
  <path d="M-30 -84 Q80 -146 216 -128 Q250 -10 212 118 Q80 142 -30 88Z" fill={C.skin} {...ink(10)} /><path d="M206 -104 Q232 -10 204 98" fill="none" stroke={C.skin} strokeWidth="26" /><path d="M-26 40 Q70 100 208 96 L204 116 Q80 138 -26 84Z" fill={C.dark} opacity=".45" />
  <path d="M196 -70 Q110 -56 92 34 M210 -12 Q130 -16 60 -66 M200 56 Q150 62 118 104" fill="none" {...ink(5)} opacity=".7" />
  <path d="M40 -104 Q70 -206 170 -214 Q214 -204 196 -166 Q142 -146 124 -84Z" fill={C.skin} {...ink(9)} />
  <g opacity={dust} fill="#5b3b28"><path d="M70 -60 q54 -34 96 -4 q22 40 -20 62 q-70 14 -86 -20Z" opacity=".62" /><path d="M96 40 q40 -14 70 6 q8 34 -30 40 q-44 0 -40 -46Z" opacity=".5" />{Array.from({ length: 16 }, (_, i) => <circle key={i} cx={20 + ((i * 61) % 190)} cy={-84 + ((i * 47) % 170)} r={4 + (i % 4) * 2} />)}</g>
  <path d="M-20 -112 L-900 -170 V190 L-20 116Z" fill={C.shawl ?? C.cloth} {...ink(10)} /><path d="M-24 60 L-900 110 V190 L-20 116Z" fill={C.shawlD ?? C.shade} opacity=".7" /><path d="M-60 -106 Q-44 0 -60 110" fill="none" stroke={C.shawlD ?? C.trim} strokeWidth="20" />
</g>; };

/** Storm lantern; handle at 0,0, foot at 190. */
export const Lantern: React.FC<{ f: number; off?: boolean }> = ({ f, off }) => <g><path d="M-44 62 Q-50 0 0 -4 Q50 0 44 62" fill="none" {...ink(7)} /><path d="M-34 40 H34 L44 66 H-44Z" fill="#5a5146" {...ink(6)} /><path d="M-14 18 H14 L20 40 H-20Z" fill="#786c5c" {...ink(5)} /><path d="M-38 66 Q-54 110 -38 156 H38 Q54 110 38 66Z" fill={off ? "#8d8874" : "#ffcf7a"} fillOpacity=".78" {...ink(6)} />{off ? null : <><path d={`M-12 150 Q-24 122 ${Math.sin(f * 0.7) * 4} 86 Q24 122 12 150Z`} fill="#f39a2c" /><path d={`M-6 150 Q-10 132 ${Math.sin(f * 0.9) * 3} 112 Q11 132 6 150Z`} fill="#fff3c4" /></>}<path d="M-24 66 Q-34 110 -24 156 M24 66 Q34 110 24 156" fill="none" {...ink(3.5)} opacity=".7" /><path d="M-46 156 H46 L52 190 H-52Z" fill="#5a5146" {...ink(6)} /><path d="M-40 172 H40" {...ink(3)} opacity=".5" /></g>;
/** A big fist seen from the back of the hand, knuckles up and to the right, sleeve going down to the left; knuckles at 0,0. */
export const Knock: React.FC<{ who: Who }> = ({ who }) => { const C = LOOK[who]; return <g><path d="M-250 120 L-1000 760 L-820 1010 L-120 300Z" fill={C.shawl ?? C.cloth} {...ink(10)} /><path d="M-215 236 L-900 880 L-820 1010 L-120 300Z" fill={C.shawlD ?? C.shade} opacity=".75" /><path d="M-300 210 L-700 560 M-210 240 L-560 580" fill="none" {...ink(5)} opacity=".4" /><path d="M-268 96 L-90 318 L-128 356 L-316 132Z" fill={C.trim} {...ink(9)} />
  <path d="M-250 110 Q-214 -20 -92 -62 Q-14 -84 12 -30 Q52 60 18 140 Q-10 214 -96 306Z" fill={C.skin} {...ink(10)} /><path d="M-214 156 Q-120 210 -70 160 Q-20 130 18 140 Q-10 214 -96 306Z" fill={C.dark} opacity=".5" />
  {[[-14, -34, -20], [16, 22, -6], [20, 78, 8], [6, 130, 20]].map(([x, y, r], i) => <g key={i} transform={`translate(${x} ${y}) rotate(${r})`}><path d="M-62 -27 H4 Q34 -24 34 2 Q34 28 4 28 H-62 Q-84 2 -62 -27Z" fill={C.skin} {...ink(8)} /><path d="M2 -16 Q14 0 2 18" fill="none" {...ink(4)} opacity=".6" /></g>)}
  <path d="M-150 -30 Q-120 -110 -46 -108 Q-14 -100 -26 -66 Q-70 -50 -98 6Z" fill={C.skin} {...ink(9)} /><path d="M-160 70 Q-130 40 -100 60 M-172 110 Q-134 90 -106 110" fill="none" {...ink(4.5)} opacity=".5" /></g>; };
