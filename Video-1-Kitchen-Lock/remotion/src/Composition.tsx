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
  ["1 She locks up", S.LockUp],
  ["2 Amma watches from behind", S.Watches],
  ["3 The lock", S.LockShut],
  ["4 Knocking", S.Knock],
  ["5 Hungry", S.Hungry],
  ["6 Close: her empty bowl", S.EmptyBowl],
  ["7 Silent", S.FistKey],
  ["8 The wife's face, silent", S.Silent],
  ["9 The street", S.Street],
  ["10 Two neighbours whisper", S.Gossip],
  ["11 The son", S.Return, 8],
  ["12 Hammer", S.Raise],
  ["13 Smash", S.Smash],
  ["14 Out", S.ShoutFace],
  ["15 He points at the open door", S.Shout],
  ["16 One tear", S.Tear],
  ["17 The key", S.KeyGiven],
  ["18 Midnight", S.Awake, 10],
  ["19 A light", S.LightThere],
  ["20 By the fire", S.ByFire],
  ["21 The shawl", S.Shawl],
  ["22 He sees it, horrified", S.SonSees],
  ["23 Pulled back", S.Pull],
  ["24 Who are you", S.WhoAreYou],
  ["25 The son's face", S.Unknown],
  ["26 He turns", S.Turns],
  ["27 Burned", S.Burned],
  ["28 She feeds her", S.Fed, 8],
  ["29 Memory: Amma has already forgotten", S.Blank],
  ["30 Bare hands", S.Saved],
  ["31 Memory: pain in her own hands", S.Hurt],
  ["32 She forgets", S.Forgets, 8],
  ["33 On the fire", S.LockFloor],
  ["34 Close: a lock before the flames", S.OnFire],
  ["35 He kneels", S.Kneels],
  ["36 Her bandaged hand on his", S.Forgiven],
  ["37 Morning", S.Morning, 10],
  ["38 Close: his hand shuts the new lock", S.BrassShut],
];
const Fade: React.FC<{ n: number; children: React.ReactNode }> = ({ n, children }) => { const f = useCurrentFrame(); return <AbsoluteFill style={{ opacity: n ? interpolate(f, [0, n], [0, 1], { extrapolateRight: "clamp" }) : 1 }}>{children}</AbsoluteFill>; };
export const LockShort: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: "#2b1a12" }}>
    <AbsoluteFill style={{ isolation: "isolate" }}>{SHOTS.map(([name, P, x = 0], i) => { const s = shots.shots[i], a = Math.max(0, s.from - Math.floor(x / 2)), end = s.from + s.frames + Math.ceil((SHOTS[i + 1]?.[2] ?? 0) / 2); return <Sequence key={name} name={name} from={a} durationInFrames={end - a}><Fade n={x}><P start={a} /></Fade></Sequence>; })}</AbsoluteFill>
    <Finish />
    <Audio name="Voice" src={staticFile("vo.wav")} />
  </AbsoluteFill>
);
