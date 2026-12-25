import React from "react";
import { Audio } from "@remotion/media";
import { AbsoluteFill, Composition, interpolate, Sequence, staticFile, useCurrentFrame } from "remotion";
import { Cast } from "./Cast";
import { Finish } from "./Overlay";
import { Place } from "./Places";
import shots from "./shots.json";
import * as S from "./Shots";
import { Thumb } from "./Thumb";

export const MyComposition = () => <><Composition id="Short" component={LockShort} durationInFrames={shots.frames} fps={24} width={1080} height={1920} /><Composition id="Thumb" component={Thumb} durationInFrames={1} fps={24} width={1080} height={1920} /><Composition id="Cast" component={Cast} durationInFrames={1} fps={24} width={2400} height={2900} /><Composition id="Place" component={Place} defaultProps={{ name: "hut" }} durationInFrames={1} fps={24} width={1500} height={2500} /></>;
/** name, picture, frames of cross-fade into it (only where time or place jumps) */
const SHOTS: [string, React.FC<{ start: number }>, number?][] = [
  ["1 She locks up", S.LockUp], ["2 The lock", S.LockShut], ["3 Knocking", S.Knock], ["4 Hungry", S.Hungry], ["5 Silent", S.Silent], ["6 The street", S.Street], ["7 The son", S.Return, 8], ["8 Hammer", S.Raise], ["9 Smash", S.Smash], ["10 Out", S.Shout], ["11 One tear", S.Tear], ["12 The key", S.KeyGiven],
  ["13 Midnight", S.Awake, 10], ["14 A light", S.LightThere], ["15 By the fire", S.ByFire], ["16 The shawl", S.Shawl], ["17 Pulled back", S.Pull], ["18 Who are you", S.WhoAreYou], ["19 He turns", S.Turns], ["20 Burned", S.Burned], ["21 She feeds her", S.Fed, 8], ["22 Bare hands", S.Saved], ["23 She forgets", S.Forgets, 8], ["24 On the fire", S.LockFloor], ["25 He kneels", S.Kneels], ["26 Morning", S.Morning, 10],
];
const Fade: React.FC<{ n: number; children: React.ReactNode }> = ({ n, children }) => { const f = useCurrentFrame(); return <AbsoluteFill style={{ opacity: n ? interpolate(f, [0, n], [0, 1], { extrapolateRight: "clamp" }) : 1 }}>{children}</AbsoluteFill>; };
export const LockShort: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: "#2b1a12" }}>
    <AbsoluteFill style={{ isolation: "isolate" }}>{SHOTS.map(([name, P, x = 0], i) => { const s = shots.shots[i], a = Math.max(0, s.from - Math.floor(x / 2)), end = s.from + s.frames + Math.ceil((SHOTS[i + 1]?.[2] ?? 0) / 2); return <Sequence key={name} name={name} from={a} durationInFrames={end - a}><Fade n={x}><P start={a} /></Fade></Sequence>; })}</AbsoluteFill>
    <Finish />
    <Audio name="Voice" src={staticFile("vo.wav")} />
  </AbsoluteFill>
);
