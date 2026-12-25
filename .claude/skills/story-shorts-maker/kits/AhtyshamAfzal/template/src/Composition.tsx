import React from "react";
import { Audio } from "@remotion/media";
import { AbsoluteFill, Composition, interpolate, Sequence, staticFile, useCurrentFrame } from "remotion";
import cues from "./cues.json";
import { Finish } from "./Overlay";
import { Cast } from "./Cast";
import { Place } from "./Places";
import { Asks, Believer, Deadpan, Dig, Doctor, EveryWord, Free, Glance, Mad, Months, Orders, Others, Push, Rises, Table1, Treasure, Trick } from "./Shots";

const END = 518;
export const MyComposition = () => <><Composition id="Short" component={GhostShort} durationInFrames={END} fps={24} width={1080} height={1920} /><Composition id="Cast" component={Cast} durationInFrames={1} fps={24} width={2400} height={2900} /><Composition id="Place" component={Place} defaultProps={{ name: "hut" }} durationInFrames={1} fps={24} width={1500} height={2500} /></>;
const c = (i: number) => (cues as number[])[i], at = (i: number) => Math.round((c(i) - 0.08) * 24);
/** name, first frame, picture, frames of cross-fade into it (only where time or place jumps) */
const SHOTS: [string, number, React.FC<{ start: number }>, number?][] = [
  ["1 The table", 0, Table1], ["2 The ghost", at(3), Rises], ["3 The boss", at(7), Believer], ["4 Every word", at(11), EveryWord], ["5 The question", at(14), Asks], ["6 Treasure", at(17), Treasure, 8],
  ["7 A trick", at(20), Trick], ["8 They push", at(23), Push], ["9 The glance", at(27) + 5, Glance], ["10 Orders", at(28) - 8, Orders], ["11 Digging", at(31) + 2, Dig], ["12 Madness", at(34), Mad], ["13 The doctor", at(38), Doctor], ["14 Six months", at(42), Months],
  ["15 Free", at(45), Free, 10], ["16 The others", at(49), Others], ["17 Two weeks", at(53) - 2, Deadpan],
];
const SFX: [string, number, number][] = [
  ["clatter", 0.1, 0.16], ["whoosh", c(3) - 0.1, 0.26], ["stamp", c(7), 0.22], ["whoosh", c(17) - 0.2, 0.2], ["crack", c(18) - 0.1, 0.3], ["clatter", c(23), 0.22], ["whoosh", c(28) - 0.42, 0.28], ["stamp", c(28) + 0.05, 0.25], ["brick", c(31) + 0.2, 0.55], ["brick", c(31) + 0.79, 0.45],
  ["crack", c(36), 0.22], ["crack", c(42), 0.26], ["crack", c(43) + 0.1, 0.26], ["stamp", c(44) + 0.1, 0.25], ["cheer", c(49), 0.16],
];
const Fade: React.FC<{ n: number; children: React.ReactNode }> = ({ n, children }) => { const f = useCurrentFrame(); return <AbsoluteFill style={{ opacity: n ? interpolate(f, [0, n], [0, 1], { extrapolateRight: "clamp" }) : 1 }}>{children}</AbsoluteFill>; };
export const GhostShort: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: "#2b1a12" }}>
    <AbsoluteFill style={{ isolation: "isolate" }}>{SHOTS.map(([name, from, S, x = 0], i) => { const next = SHOTS[i + 1], a = from - Math.floor(x / 2), end = next ? next[1] + Math.ceil((next[3] ?? 0) / 2) : END; return <Sequence key={name} name={name} from={a} durationInFrames={end - a}><Fade n={x}><S start={a} /></Fade></Sequence>; })}</AbsoluteFill>
    <Finish />
    <Audio name="Voice" src={staticFile("vo.wav")} />
    <Audio name="Music" src={staticFile("music.mp3")} volume={(f) => interpolate(f, [0, END - 30, END - 4], [0.2, 0.2, 0], { extrapolateRight: "clamp" })} />
    {SFX.map(([n, s, vol], i) => <Audio key={i} name={n} from={Math.max(0, Math.round(s * 24))} src={staticFile(n + ".mp3")} volume={vol} />)}
  </AbsoluteFill>
);
