import React from "react";
import { Composition, Folder } from "remotion";
import { PromoVideo, SCENES, TOTAL } from "./PromoVideo";
import { Opening } from "./scenes/Opening";
import { Problem } from "./scenes/Problem";
import { Register } from "./scenes/Register";
import { Watering } from "./scenes/Watering";
import { Features } from "./scenes/Features";
import { Ending } from "./scenes/Ending";

const base = { width: 1920, height: 1080, fps: 30 };

export const RemotionRoot: React.FC = () => (
  <>
    <Composition id="PromoVideo" component={PromoVideo} durationInFrames={TOTAL} {...base} />
    <Composition
      id="PromoVideoVertical"
      component={PromoVideo}
      durationInFrames={TOTAL}
      {...base}
      width={1080}
      height={1920}
    />
    <Folder name="Scenes">
      <Composition id="Opening" component={Opening} durationInFrames={SCENES.opening} {...base} />
      <Composition id="Problem" component={Problem} durationInFrames={SCENES.problem} {...base} />
      <Composition id="Register" component={Register} durationInFrames={SCENES.register} {...base} />
      <Composition id="Watering" component={Watering} durationInFrames={SCENES.watering} {...base} />
      <Composition id="Features" component={Features} durationInFrames={SCENES.features} {...base} />
      <Composition id="Ending" component={Ending} durationInFrames={SCENES.ending} {...base} />
    </Folder>
  </>
);
