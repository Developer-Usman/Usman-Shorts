import React from "react";
import { Audio } from "@remotion/media";
import { AbsoluteFill, Composition, interpolate, Sequence, staticFile } from "remotion";
import { Captions } from "./Overlay";
import { Builders, Carry, CircleWhy, Gone, Hook, Laugh, MyLid, Payback, SquareWhy, TruckShot } from "./Shots";

export const MyComposition = () => (
  <Composition id="Short" component={RoundLidShort} durationInFrames={840} fps={24} width={1080} height={1920} />
);
const SHOTS: [string, number, React.FC<{ start: number }>][] = [
  ["1 Hook", 0, Hook], ["2 Two builders", 92, Builders], ["3 Nice frisbee", 207, Laugh], ["4 Truck", 269, TruckShot], ["5 Gone", 321, Gone],
  ["6 My lid", 399, MyLid], ["7 Square", 430, SquareWhy], ["8 Circle", 574, CircleWhy], ["9 Carry or roll", 694, Carry], ["10 Payback", 787, Payback],
];
const SFX: [string, number, number, number?][] = [
  ["pop", 0.15, 0.4], ["pop", 1.7, 0.4], ["whoosh", 5.8, 0.35], ["clank", 6.93, 0.6], ["whoosh", 7.35, 0.3], ["clank", 8.08, 0.6], ["pop", 8.68, 0.45],
  ["truck", 11.5, 0.75], ["whoosh", 13.75, 0.4], ["fall", 15.75, 0.8], ["pop", 16.75, 0.4], ["pop", 18.72, 0.35], ["pop", 19.95, 0.4], ["whoosh", 21.5, 0.35], ["fall", 22.55, 0.5],
  ["pop", 25.05, 0.4], ["clank", 27.58, 0.7], ["clank", 28.53, 0.45], ["pop", 29.5, 0.4], ["roll", 30.9, 0.6, 46], ["pop", 33.05, 0.45],
];
export const RoundLidShort: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: "#120a1c" }}>
    {SHOTS.map(([name, from, S], i) => (
      <Sequence key={name} name={name} from={from} durationInFrames={(SHOTS[i + 1]?.[1] ?? 840) - from}><S start={from} /></Sequence>
    ))}
    <Captions hide={[[8.6, 11.2], [16.6, 17.9], [33, 35]]} />
    <Audio name="Voice" src={staticFile("vo.wav")} />
    <Audio name="Music" src={staticFile("music.mp3")} volume={(f) => interpolate(f, [0, 780, 815], [0.22, 0.22, 0], { extrapolateRight: "clamp" })} />
    {SFX.map(([n, at, vol, len], i) => <Audio key={i} name={n} from={Math.round(at * 24)} durationInFrames={len} src={staticFile(n + ".mp3")} volume={vol} />)}
  </AbsoluteFill>
);
