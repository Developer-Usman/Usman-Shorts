import React from "react";
import { Thumb } from "./Thumb";
import { Audio } from "@remotion/media";
import { AbsoluteFill, Composition, interpolate, Sequence, staticFile, useCurrentFrame } from "remotion";
import { Cast } from "./Cast";
import { Finish } from "./Overlay";
import { Place } from "./Places";
import shots from "./shots.json";
import * as S from "./Shots";

export const MyComposition = () => <><Composition id="Short" component={MuthuShort} durationInFrames={shots.frames} fps={24} width={1080} height={1920} /><Composition id="Thumb" component={Thumb} durationInFrames={1} fps={24} width={1080} height={1920} /><Composition id="Cast" component={Cast} durationInFrames={1} fps={24} width={2400} height={2900} /><Composition id="Place" component={Place} defaultProps={{ name: "hut" }} durationInFrames={1} fps={24} width={1500} height={2500} /></>;
/** name, picture, frames of cross-fade into it (only where time or place jumps) */
const SHOTS: [string, React.FC<{ start: number }>, number?][] = [
  ["1 Master", S.Master],
  ["2 Glance", S.Glance],
  ["3 Shadow", S.Shadow],
  ["4 OneMore", S.OneMore],
  ["5 Village", S.Village, 8],
  ["6 Bride", S.Bride],
  ["7 Garland", S.Garland],
  ["8 Heart", S.Heart],
  ["9 Carrying", S.Carrying],
  ["10 NotAgain", S.NotAgain],
  ["11 Goes", S.Goes, 8],
  ["12 Sites", S.Sites],
  ["13 Hotels", S.Hotels],
  ["14 TeaShops", S.TeaShops],
  ["15 Harass", S.Harass],
  ["16 StaysHome", S.StaysHome],
  ["17 EmptyPlate", S.EmptyPlate],
  ["18 TempleSea", S.TempleSea, 8],
  ["19 Cuts", S.Cuts],
  ["20 Shirt", S.Shirt],
  ["21 Water", S.Water],
  ["22 Muthu", S.Muthu],
  ["23 BusRide", S.BusRide, 6],
  ["24 Paints", S.Paints],
  ["25 Pours", S.Pours],
  ["26 Dough", S.Dough],
  ["27 Crowd", S.Crowd],
  ["28 Ten", S.Ten, 6],
  ["29 Twenty", S.Twenty],
  ["30 Thirty", S.Thirty],
  ["31 Slip", S.Slip],
  ["32 Stares", S.Stares],
  ["33 Coin", S.Coin],
  ["34 OneGirl", S.OneGirl],
  ["35 Secret", S.Secret],
  ["36 Wedding", S.Wedding, 8],
  ["37 Done", S.Done],
  ["38 Again", S.Again],
  ["39 SaysNo", S.SaysNo],
  ["40 Safe", S.Safe],
  ["41 UntilIDie", S.UntilIDie],
  ["42 Tired", S.Tired, 10],
  ["43 Queue", S.Queue],
  ["44 NoPaper", S.NoPaper],
  ["45 Nothing", S.Nothing],
  ["46 CardOne", S.CardOne],
  ["47 Cards", S.Cards],
  ["48 Portrait", S.Portrait],
  ["49 AMan", S.AMan],
  ["50 TooWell", S.TooWell, 8],
];
const Fade: React.FC<{ n: number; children: React.ReactNode }> = ({ n, children }) => { const f = useCurrentFrame(); return <AbsoluteFill style={{ opacity: n ? interpolate(f, [0, n], [0, 1], { extrapolateRight: "clamp" }) : 1 }}>{children}</AbsoluteFill>; };
export const MuthuShort: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: "#2b1a12" }}>
    <AbsoluteFill style={{ isolation: "isolate" }}>{SHOTS.map(([name, P, x = 0], i) => { const s = shots.shots[i], a = Math.max(0, s.from - Math.floor(x / 2)), end = s.from + s.frames + Math.ceil((SHOTS[i + 1]?.[2] ?? 0) / 2); return <Sequence key={name} name={name} from={a} durationInFrames={end - a}><Fade n={x}><P start={a} /></Fade></Sequence>; })}</AbsoluteFill>
    <Finish />
    <Audio name="Voice" src={staticFile("vo.wav")} />
  </AbsoluteFill>
);
