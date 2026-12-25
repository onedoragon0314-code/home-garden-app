import React from "react";
import { Composition, Folder } from "remotion";
import { PromoVideo, sceneStandalone } from "./PromoVideo";
import { FPS, SCENES, TOTAL_FRAMES } from "./sync";

const base = { width: 1920, height: 1080, fps: FPS };

export const RemotionRoot: React.FC = () => (
  <>
    <Composition id="PromoVideo" component={PromoVideo} durationInFrames={TOTAL_FRAMES} {...base} />
    <Composition
      id="PromoVideoVertical"
      component={PromoVideo}
      durationInFrames={TOTAL_FRAMES}
      {...base}
      width={1080}
      height={1920}
    />
    <Folder name="Scenes">
      {SCENES.map((s) => (
        <Composition
          key={s.id}
          id={s.id}
          component={sceneStandalone(s.id)}
          durationInFrames={s.durationInFrames}
          {...base}
        />
      ))}
    </Folder>
  </>
);
