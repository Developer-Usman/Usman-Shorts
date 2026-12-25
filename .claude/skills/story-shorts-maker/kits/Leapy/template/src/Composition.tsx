import React from "react";
import { Audio } from "@remotion/media";
import { AbsoluteFill, Composition, interpolate, Sequence, staticFile, useCurrentFrame } from "remotion";
import { Captions } from "./Overlay";
import { After, Burn, Chase, Crazy, Island, Match, Over, Walk } from "./Shots";

const END = 480;
export const MyComposition = () => <Composition id="Short" component={EscapeFireShort} durationInFrames={END} fps={24} width={1080} height={1920} />;
/** name, first frame, picture, frames of dissolve from the picture before */
const SHOTS: [string, number, React.FC<{ start: number }>, number?][] = [
  ["1 Wall of fire", 0, Chase], ["2 The match", 57, Match], ["3 Are you crazy", 117, Crazy], ["4 Burns the grass", 147, Burn],
  ["5 Fire goes over", 219, (p) => <Over {...p} cue={10.6} />], ["6 Black island", 299, Island], ["7 Morning after", 338, After, 12], ["8 Wag Dodge", 390, (p) => <Walk {...p} cue={18} />, 8],
];
/** file, second, volume, length in frames */
const SFX: [string, number, number, number?][] = [
  ["steps", 0, 0.5, 60], ["match", 4.36, 1], ["gasp", 4.75, 0.3], ["whoosh", 6.5, 0.5], ["steps", 9.15, 0.6, 32], ["whoosh", 10.45, 0.7], ["boom", 10.75, 0.5],
];
const FadeIn: React.FC<{ n: number; children: React.ReactNode }> = ({ n, children }) => {
  const f = useCurrentFrame();
  return <AbsoluteFill style={{ opacity: n ? interpolate(f, [0, n], [0, 1], { extrapolateRight: "clamp" }) : 1 }}>{children}</AbsoluteFill>;
};
export const EscapeFireShort: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: "#0c0610" }}>
    {SHOTS.map(([name, from, S, fade = 0], i) => (
      <Sequence key={name} name={name} from={from} durationInFrames={(SHOTS[i + 1]?.[1] ?? END) + (SHOTS[i + 1]?.[3] ?? 0) - from}><FadeIn n={fade}><S start={from} /></FadeIn></Sequence>
    ))}
    <Captions />
    <Audio name="Voice" src={staticFile("vo.wav")} />
    <Audio name="Music" src={staticFile("music.mp3")} volume={(f) => interpolate(f, [0, END - 22, END - 2], [0.26, 0.26, 0], { extrapolateRight: "clamp" })} />
    <Audio name="Fire" src={staticFile("wildfire.mp3")} volume={(f) => interpolate(f, [0, 250, 262, 290, 309], [0.3, 0.3, 0.55, 0.4, 0], { extrapolateRight: "clamp" })} />
    <Audio name="Fire dies down" from={280} src={staticFile("wildfire.mp3")} volume={(f) => interpolate(f, [0, 25, 50, 75], [0, 0.35, 0.3, 0], { extrapolateRight: "clamp" })} />
    {SFX.map(([n, at, vol, len], i) => <Audio key={i} name={n} from={Math.round(at * 24)} durationInFrames={len} src={staticFile(n + ".mp3")} volume={vol} />)}
  </AbsoluteFill>
);
