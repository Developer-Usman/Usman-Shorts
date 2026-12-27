import React from "react";
import { AbsoluteFill, Composition, interpolate, Sequence, useCurrentFrame } from "remotion";
import { Cast } from "./Cast";
import { Finish } from "./Overlay";
import { Place } from "./Places";
import { Thumb } from "./Thumb";
import shots from "./shots.json";
import { Knocks, NeverIn, OneQuestion, Ask1, Whispers, GoesAway, Husband, Mad, BoltOn, EveryNight, HusbandGoes, AloneShot, Coldest, Shivers, Carries, ShutsAll, Warm, Heavy, TwoAgain, Ask2, HearsHim, NoSound, Harder, ArmsStill, BoltBreaks, AirPours, DragsOut, Coughs, ToKnees, LitStove, Morning, HeKnocked, CantFinish, NextNight, BeforeKnock, Awake, TheyThought, Answered } from "./Shots";

/** Shot number -> picture. FADE = frames of cross-fade into a shot, only where time or place jumps. */
const PICTURE: Record<number, React.FC<{ start: number }>> = { 1: Knocks, 2: NeverIn, 3: OneQuestion, 4: Ask1, 5: Whispers, 6: GoesAway, 7: Husband, 8: Mad, 9: BoltOn, 10: EveryNight, 11: HusbandGoes, 12: AloneShot, 13: Coldest, 14: Shivers, 15: Carries, 16: ShutsAll, 17: Warm, 18: Heavy, 19: TwoAgain, 20: Ask2, 21: HearsHim, 22: NoSound, 23: Harder, 24: ArmsStill, 25: BoltBreaks, 26: AirPours, 27: DragsOut, 28: Coughs, 29: ToKnees, 30: LitStove, 31: Morning, 32: HeKnocked, 33: CantFinish, 34: NextNight, 35: BeforeKnock, 36: Awake, 37: TheyThought, 38: Answered };
const FADE: Record<number, number> = { 7: 8, 11: 8, 13: 8, 34: 10 };
const Fade: React.FC<{ n: number; children: React.ReactNode }> = ({ n, children }) => { const f = useCurrentFrame(); return <AbsoluteFill style={{ opacity: n ? interpolate(f, [0, n], [0, 1], { extrapolateRight: "clamp" }) : 1 }}>{children}</AbsoluteFill>; };
const KnockShort: React.FC = () => <AbsoluteFill style={{ backgroundColor: "#2b1a12" }}>
  <AbsoluteFill style={{ isolation: "isolate" }}>{shots.shots.map((s, i) => { const P = PICTURE[s.n], x = FADE[s.n] ?? 0, next = FADE[shots.shots[i + 1]?.n] ?? 0, a = s.from - Math.floor(x / 2); return P ? <Sequence key={s.n} name={"Shot " + s.n} from={a} durationInFrames={s.from + s.frames + Math.ceil(next / 2) - a}><Fade n={x}><P start={a} /></Fade></Sequence> : null; })}</AbsoluteFill>
  <Finish />
</AbsoluteFill>;
export const MyComposition = () => <><Composition id="Short" component={KnockShort} durationInFrames={shots.frames} fps={24} width={1080} height={1920} /><Composition id="Thumb" component={Thumb} durationInFrames={1} fps={24} width={1080} height={1920} /><Composition id="Cast" component={Cast} durationInFrames={1} fps={24} width={2400} height={2900} /><Composition id="Place" component={Place} defaultProps={{ name: "dalan" }} durationInFrames={1} fps={24} width={1500} height={2500} /></>;
