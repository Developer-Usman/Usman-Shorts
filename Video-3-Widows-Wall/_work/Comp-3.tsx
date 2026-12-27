import React from "react";
import { AbsoluteFill, Composition, interpolate, Sequence, useCurrentFrame } from "remotion";
import { Cast } from "./Cast";
import { Finish } from "./Overlay";
import { Place } from "./Places";
import shots from "./shots.json";
import { DirtyHands, OverWall, Whisper } from "./Shots";

/** Shot number -> picture. FADE = frames of cross-fade into a shot, only where time or place jumps. */
const PICTURE: Record<number, React.FC<{ start: number }>> = { 1: OverWall, 2: DirtyHands, 3: Whisper };
const FADE: Record<number, number> = { };
const Fade: React.FC<{ n: number; children: React.ReactNode }> = ({ n, children }) => { const f = useCurrentFrame(); return <AbsoluteFill style={{ opacity: n ? interpolate(f, [0, n], [0, 1], { extrapolateRight: "clamp" }) : 1 }}>{children}</AbsoluteFill>; };
const WallShort: React.FC = () => <AbsoluteFill style={{ backgroundColor: "#2b1a12" }}>
  <AbsoluteFill style={{ isolation: "isolate" }}>{shots.shots.map((s, i) => { const P = PICTURE[s.n], x = FADE[s.n] ?? 0, next = FADE[shots.shots[i + 1]?.n] ?? 0, a = s.from - Math.floor(x / 2); return P ? <Sequence key={s.n} name={"Shot " + s.n} from={a} durationInFrames={s.from + s.frames + Math.ceil(next / 2) - a}><Fade n={x}><P start={a} /></Fade></Sequence> : null; })}</AbsoluteFill>
  <Finish />
</AbsoluteFill>;
export const MyComposition = () => <><Composition id="Short" component={WallShort} durationInFrames={shots.frames} fps={24} width={1080} height={1920} /><Composition id="Cast" component={Cast} durationInFrames={1} fps={24} width={2400} height={2900} /><Composition id="Place" component={Place} defaultProps={{ name: "sehan" }} durationInFrames={1} fps={24} width={1500} height={2500} /></>;
