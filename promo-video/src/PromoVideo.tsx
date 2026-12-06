import React from "react";
import { linearTiming, TransitionSeries } from "@remotion/transitions";
import { fade } from "@remotion/transitions/fade";
import { slide } from "@remotion/transitions/slide";
import { Opening } from "./scenes/Opening";
import { Problem } from "./scenes/Problem";
import { Register } from "./scenes/Register";
import { Watering } from "./scenes/Watering";
import { Features } from "./scenes/Features";
import { Ending } from "./scenes/Ending";

export const SCENES = {
  opening: 120,
  problem: 120,
  register: 150,
  watering: 210,
  features: 130,
  ending: 150,
};
const T = 15;
export const TOTAL =
  Object.values(SCENES).reduce((a, b) => a + b, 0) - T * (Object.keys(SCENES).length - 1);

const timing = linearTiming({ durationInFrames: T });

export const PromoVideo: React.FC = () => (
  <TransitionSeries>
    <TransitionSeries.Sequence name="Opening" durationInFrames={120}>
      <Opening />
    </TransitionSeries.Sequence>
    <TransitionSeries.Transition presentation={fade()} timing={timing} />
    <TransitionSeries.Sequence name="Problem" durationInFrames={120}>
      <Problem />
    </TransitionSeries.Sequence>
    <TransitionSeries.Transition presentation={slide({ direction: "from-right" })} timing={timing} />
    <TransitionSeries.Sequence name="Register" durationInFrames={150}>
      <Register />
    </TransitionSeries.Sequence>
    <TransitionSeries.Transition presentation={slide({ direction: "from-right" })} timing={timing} />
    <TransitionSeries.Sequence name="Watering" durationInFrames={210}>
      <Watering />
    </TransitionSeries.Sequence>
    <TransitionSeries.Transition presentation={fade()} timing={timing} />
    <TransitionSeries.Sequence name="Features" durationInFrames={130}>
      <Features />
    </TransitionSeries.Sequence>
    <TransitionSeries.Transition presentation={fade()} timing={timing} />
    <TransitionSeries.Sequence name="Ending" durationInFrames={150}>
      <Ending />
    </TransitionSeries.Sequence>
  </TransitionSeries>
);
