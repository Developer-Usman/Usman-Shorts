import React from "react";
import { Audio } from "@remotion/media";
import { AbsoluteFill, Composition, interpolate, Sequence, staticFile } from "remotion";
import { Captions } from "./Captions";
import { BirthShot, BorrowShot, DiedShot, GreedyShot, HookShot, NothingShot, PunchShot, RageShot, ReturnShot } from "./Shots";

export const MyComposition = () => (
  <Composition id="Short" component={PotBaby} durationInFrames={684} fps={24} width={1080} height={1920} />
);

export const PotBaby: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: "#2a1408" }}>
    <Sequence name="1 Hook" durationInFrames={72}><HookShot /></Sequence>
    <Sequence name="2 The pot returns" from={72} durationInFrames={103}><ReturnShot /></Sequence>
    <Sequence name="3 Gave birth" from={175} durationInFrames={73}><BirthShot /></Sequence>
    <Sequence name="4 Keeps both" from={248} durationInFrames={73}><GreedyShot /></Sequence>
    <Sequence name="5 A week later" from={321} durationInFrames={71}><BorrowShot /></Sequence>
    <Sequence name="6 Nothing" from={392} durationInFrames={64}><NothingShot /></Sequence>
    <Sequence name="7 It died" from={456} durationInFrames={88}><DiedShot /></Sequence>
    <Sequence name="8 Rage" from={544} durationInFrames={45}><RageShot /></Sequence>
    <Sequence name="9 Punchline" from={589} durationInFrames={95}><PunchShot /></Sequence>
    <Captions />
    <Audio name="Voice" src={staticFile("vo.wav")} />
    <Audio name="Music" src={staticFile("music.mp3")} volume={(f) => interpolate(f, [0, 536, 544, 588, 594, 660, 683], [0.2, 0.2, 0.05, 0.05, 0.22, 0.26, 0.05], { extrapolateRight: "clamp" })} />
    <Audio name="Courtyard" src={staticFile("garden.mp3")} loop volume={0.12} />
    <Audio name="Steps in" from={74} durationInFrames={48} src={staticFile("steps.mp3")} volume={0.35} />
    <Audio name="Baby pops out" from={144} src={staticFile("pop.mp3")} volume={0.6} />
    <Audio name="Whoosh: week" from={318} src={staticFile("whoosh.mp3")} volume={0.35} />
    <Audio name="Steps away" from={330} durationInFrames={58} src={staticFile("steps.mp3")} volume={0.35} />
    <Audio name="Clatter: rage" from={546} durationInFrames={36} src={staticFile("clatter.mp3")} volume={0.25} />
    <Audio name="Chicken jumps" from={567} src={staticFile("cluck.mp3")} volume={0.8} />
    <Audio name="Wink" from={667} src={staticFile("pop.mp3")} volume={0.35} />
  </AbsoluteFill>
);
