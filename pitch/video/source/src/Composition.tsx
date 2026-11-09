import { Audio } from "@remotion/media";
import React from "react";
import {
  AbsoluteFill,
  Composition,
  Easing,
  interpolate,
  Sequence,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { Agents, Backdrop, Context, HowItWorks, Intro, Network, Outro, Problem, Proof, Thesis } from "./Scenes";
import { C } from "./theme";

const FPS = 30;
const T = 30; // every transition: a 1 s crossfade with a slight drift in scale

// Scene lengths in seconds. Consecutive scenes overlap by T frames.
const SCENES: { name: string; sec: number; C: React.FC }[] = [
  { name: "Intro", sec: 6, C: Intro },
  { name: "Problem", sec: 6, C: Problem },
  { name: "Thesis", sec: 5, C: Thesis },
  { name: "How it works", sec: 12, C: HowItWorks },
  { name: "Context", sec: 8, C: Context },
  { name: "Agents", sec: 8, C: Agents },
  { name: "Network", sec: 8, C: Network },
  { name: "Proof", sec: 6, C: Proof },
  { name: "Outro", sec: 8, C: Outro },
];
const TOTAL = SCENES.reduce((a, s) => a + s.sec * FPS, 0) - (SCENES.length - 1) * T;

export const MyComposition = () => (
  <Composition
    id="ARPPresentation"
    component={ARPPresentation}
    durationInFrames={TOTAL}
    fps={FPS}
    width={1920}
    height={1080}
  />
);

const soft = Easing.bezier(0.45, 0, 0.55, 1);

const Fade: React.FC<{ first: boolean; last: boolean; children: React.ReactNode }> = ({
  first,
  last,
  children,
}) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  // The outgoing scene is gone (frame 20 of the overlap) before the incoming one is
  // really visible, so two scenes' text never sit on top of each other.
  const fadeIn = first
    ? 1
    : interpolate(frame, [Math.round((T * 2) / 3), T + 14], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: soft });
  const fadeOut = last
    ? interpolate(frame, [durationInFrames - 45, durationInFrames], [1, 0], { extrapolateLeft: "clamp" })
    : interpolate(frame, [durationInFrames - T, durationInFrames - Math.round(T / 3)], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: soft });
  const scaleIn = first ? 1 : interpolate(frame, [0, T], [1.015, 1], { extrapolateRight: "clamp", easing: soft });
  const scaleOut = last ? 1 : interpolate(frame, [durationInFrames - T, durationInFrames], [1, 0.985], { extrapolateLeft: "clamp", easing: soft });
  return (
    <AbsoluteFill style={{ opacity: Math.min(fadeIn, fadeOut), scale: scaleIn * scaleOut }}>{children}</AbsoluteFill>
  );
};

export const ARPPresentation: React.FC = () => {
  let from = 0;
  return (
    <AbsoluteFill style={{ backgroundColor: C.bg }}>
      <Backdrop />
      {SCENES.map((s, i) => {
        const dur = s.sec * FPS;
        const start = from;
        from += dur - T;
        return (
          <Sequence key={s.name} name={s.name} from={start} durationInFrames={dur}>
            <Fade first={i === 0} last={i === SCENES.length - 1}>
              <s.C />
            </Fade>
          </Sequence>
        );
      })}
      <Audio src={staticFile("music.mp3")} volume={0.85} />
    </AbsoluteFill>
  );
};
