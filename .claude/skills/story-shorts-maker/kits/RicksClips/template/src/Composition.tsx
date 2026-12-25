import React from "react";
import { Audio } from "@remotion/media";
import { AbsoluteFill, Composition, interpolate, Sequence, staticFile } from "remotion";
import { Captions } from "./Overlay";
import { Axe, Build, Drop, Falls, Flat, Grow, Hook, Jam, Nobody, Safe, Scream, Shop, Snap, Today, Trick } from "./Shots";

const END = 1152;
export const MyComposition = () => <Composition id="Short" component={CutRopeShort} durationInFrames={END} fps={24} width={1080} height={1920} />;
/** name, first frame, picture */
const SHOTS: [string, number, React.FC<{ start: number }>][] = [
  ["1 Hook", 0, Hook], ["2 Crowd screams", 64, Scream], ["3 Nobody trusts them", 110, Nobody], ["4 Everything falls", 185, Falls], ["5 Build and ride", 247, Build],
  ["6 The axe", 368, Axe], ["7 Rope snaps", 419, Snap], ["8 The drop", 461, Drop], ["9 Jammed", 526, Jam], ["10 All safe", 562, Safe],
  ["11 The trick", 623, Trick], ["12 Spring flat", 765, Flat], ["13 The shop", 875, Shop], ["14 Cities grow", 969, Grow], ["15 Today", 1043, Today],
];
/** file, second, volume, length in frames */
const SFX: [string, number, number, number?][] = [
  ["whoosh", 0.95, 0.3], ["gasp", 3.35, 0.6], ["workers", 4.6, 0.22, 74], ["chop", 8.35, 0.5], ["crash", 9.25, 0.65, 40], ["pop", 10.4, 0.35], ["lock", 11.6, 0.4], ["whoosh", 13.2, 0.35], ["whoosh", 17.1, 0.5], ["chop", 17.35, 0.95],
  ["whoosh", 19.6, 0.5], ["gasp", 19.7, 0.4], ["lock", 20.62, 0.7], ["lock", 22.28, 0.95], ["cheer", 24.35, 0.55], ["whoosh", 28.35, 0.3], ["chop", 31.98, 0.5], ["lock", 33.0, 0.5], ["lock", 34.12, 0.85], ["lock", 35.85, 0.4], ["pop", 36.5, 0.35], ["whoosh", 40.45, 0.4], ["whoosh", 41.6, 0.35], ["pop", 45.35, 0.35], ["pop", 46.35, 0.35],
];
export const CutRopeShort: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: "#120a1c" }}>
    {SHOTS.map(([name, from, S], i) => (
      <Sequence key={name} name={name} from={from} durationInFrames={(SHOTS[i + 1]?.[1] ?? END) - from}><S start={from} /></Sequence>
    ))}
    <Captions />
    <Audio name="Voice" src={staticFile("vo.wav")} />
    <Audio name="Music" src={staticFile("music.mp3")} volume={(f) => interpolate(f, [0, END - 40, END - 4], [0.2, 0.2, 0], { extrapolateRight: "clamp" })} />
    {SFX.map(([n, at, vol, len], i) => <Audio key={i} name={n} from={Math.round(at * 24)} durationInFrames={len} src={staticFile(n + ".mp3")} volume={vol} />)}
  </AbsoluteFill>
);
