import React from "react";
import { Audio } from "@remotion/media";
import { AbsoluteFill, Composition, interpolate, Sequence, staticFile, useVideoConfig } from "remotion";
import { Captions } from "./Captions";
import { BunkerScene, EyeScene, MissileScene, ShoutScene, SunScene } from "./Scenes";

export const MyComposition = () => (
  <Composition id="Short" component={FalseAlarm} durationInFrames={240} fps={24} width={1080} height={1920} />
);

export const FalseAlarm: React.FC = () => {
  const { fps } = useVideoConfig();
  return (
    <AbsoluteFill style={{ backgroundColor: "#120a1c" }}>
      <Sequence name="1 Missiles" durationInFrames={44}><MissileScene /></Sequence>
      <Sequence name="2 Bunker" from={44} durationInFrames={58}><BunkerScene /></Sequence>
      <Sequence name="3 False alarm" from={102} durationInFrames={30}><ShoutScene /></Sequence>
      <Sequence name="4 Half sure" from={132} durationInFrames={38}><EyeScene /></Sequence>
      <Sequence name="5 Sunlight" from={170} durationInFrames={70}><SunScene /></Sequence>
      <Captions />
      <Audio name="Voice" src={staticFile("vo.wav")} />
      <Audio name="Music" src={staticFile("music.mp3")} trimBefore={2.5 * fps} volume={(f) => interpolate(f, [0, 220, 239], [0.5, 0.5, 0.1], { extrapolateRight: "clamp" })} />
      <Audio name="Rockets" src={staticFile("rockets.mp3")} durationInFrames={48} volume={0.55} />
      <Audio name="Boom: bunker" from={42} src={staticFile("boom.mp3")} volume={0.5} />
      <Audio name="Alarm" from={46} durationInFrames={56} src={staticFile("alarm.mp3")} volume={0.13} />
      <Audio name="Whip" from={66} src={staticFile("whoosh.mp3")} volume={0.45} />
      <Audio name="Boom: shout" from={101} src={staticFile("boom.mp3")} volume={0.45} />
      <Audio name="Heartbeat" from={131} durationInFrames={40} src={staticFile("heart.mp3")} volume={0.8} />
      <Audio name="Into the eye" from={156} src={staticFile("whoosh.mp3")} volume={0.45} />
      <Audio name="Boom: sun" from={203} src={staticFile("boom.mp3")} volume={0.4} />
    </AbsoluteFill>
  );
};
