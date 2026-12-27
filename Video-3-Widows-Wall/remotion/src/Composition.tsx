import React from "react";
import { AbsoluteFill, Composition, interpolate, Sequence, useCurrentFrame } from "remotion";
import { Cast } from "./Cast";
import { Finish } from "./Overlay";
import { Place } from "./Places";
import shots from "./shots.json";
import { Thumb } from "./Thumb";
import { DirtyHands, OverWall, Whisper, Quiet, LampOut, Waiting, Drop, Grab, Falls, Accuse, NotGold, ItsBrick, NewWall, OneRow, Forty, WhyHide, IAmOne, Sold, Crumbles, Collapse, Under, Blamed, OnlyHe, SticksUp, Between, Known, WhyNot, SayIt, PicksUp, GivesBack, Daylight, Builds, Carry, DayLamp, Truth } from "./Shots";

/** Shot number -> picture. FADE = frames of cross-fade into a shot, only where time or place jumps. */
const PICTURE: Record<number, React.FC<{ start: number }>> = { 1: OverWall, 2: DirtyHands, 3: Whisper, 4: Quiet, 5: LampOut, 6: Waiting, 7: Drop, 8: Grab, 9: Falls, 10: Accuse, 11: NotGold, 12: ItsBrick, 13: NewWall, 14: OneRow, 15: Forty, 16: WhyHide, 17: IAmOne, 18: Sold, 19: Crumbles, 20: Collapse, 21: Under, 22: Blamed, 23: OnlyHe, 24: SticksUp, 25: Between, 26: Known, 27: WhyNot, 28: SayIt, 29: PicksUp, 30: GivesBack, 31: Daylight, 32: Builds, 33: Carry, 34: DayLamp, 35: Truth };
const FADE: Record<number, number> = { 18: 10, 20: 8, 32: 10 };
const Fade: React.FC<{ n: number; children: React.ReactNode }> = ({ n, children }) => { const f = useCurrentFrame(); return <AbsoluteFill style={{ opacity: n ? interpolate(f, [0, n], [0, 1], { extrapolateRight: "clamp" }) : 1 }}>{children}</AbsoluteFill>; };
const WallShort: React.FC = () => <AbsoluteFill style={{ backgroundColor: "#2b1a12" }}>
  <AbsoluteFill style={{ isolation: "isolate" }}>{shots.shots.map((s, i) => { const P = PICTURE[s.n], x = FADE[s.n] ?? 0, next = FADE[shots.shots[i + 1]?.n] ?? 0, a = s.from - Math.floor(x / 2); return P ? <Sequence key={s.n} name={"Shot " + s.n} from={a} durationInFrames={s.from + s.frames + Math.ceil(next / 2) - a}><Fade n={x}><P start={a} /></Fade></Sequence> : null; })}</AbsoluteFill>
  <Finish />
</AbsoluteFill>;
export const MyComposition = () => <><Composition id="Short" component={WallShort} durationInFrames={shots.frames} fps={24} width={1080} height={1920} /><Composition id="Thumb" component={Thumb} durationInFrames={1} fps={24} width={1080} height={1920} /><Composition id="Cast" component={Cast} durationInFrames={1} fps={24} width={2400} height={2900} /><Composition id="Place" component={Place} defaultProps={{ name: "sehan" }} durationInFrames={1} fps={24} width={1500} height={2500} /></>;
