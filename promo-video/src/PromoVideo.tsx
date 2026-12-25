import React from "react";
import { Audio } from "@remotion/media";
import { AbsoluteFill, interpolate, Sequence, staticFile, useCurrentFrame } from "remotion";
import { Opening } from "./scenes/Opening";
import { Problem } from "./scenes/Problem";
import { Register } from "./scenes/Register";
import { Watering } from "./scenes/Watering";
import { Features } from "./scenes/Features";
import { Ending } from "./scenes/Ending";
import { BGM_FILE, beatZoom, CUT_FRAMES, SceneId, SceneStart, SCENES, sceneById, TOTAL_FRAMES } from "./sync";

export const SCENE_COMPONENTS: Record<SceneId, React.FC> = {
  Opening,
  Problem,
  Register,
  Watering,
  Features,
  Ending,
};

// ビートごとのズーム（カット頭が最も強く、小節頭・各拍の順に弱くなる）
const BeatZoom: React.FC<{ children: React.ReactNode; offset?: number }> = ({ children, offset = 0 }) => {
  const frame = useCurrentFrame() + offset;
  return <AbsoluteFill style={{ scale: 1 + beatZoom(frame) }}>{children}</AbsoluteFill>;
};

// カット頭の白フラッシュ
const CutFlash: React.FC<{ offset?: number }> = ({ offset = 0 }) => {
  const frame = useCurrentFrame() + offset;
  const last = [...CUT_FRAMES].reverse().find((f) => f <= frame);
  const opacity = last === undefined ? 0 : interpolate(frame - last, [0, 5], [0.35, 0], { extrapolateRight: "clamp" });
  return <AbsoluteFill style={{ background: "#fff", opacity, pointerEvents: "none" }} />;
};

const fade = (f: number) =>
  interpolate(f, [0, 6, TOTAL_FRAMES - 45, TOTAL_FRAMES - 1], [0, 1, 1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

export const PromoVideo: React.FC = () => (
  <AbsoluteFill style={{ background: "#f4f7f2" }}>
    <BeatZoom>
      {SCENES.map((s) => {
        const Scene = SCENE_COMPONENTS[s.id];
        return (
          <Sequence key={s.id} name={s.id} from={s.from} durationInFrames={s.durationInFrames}>
            <SceneStart.Provider value={s.from}>
              <Scene />
            </SceneStart.Provider>
          </Sequence>
        );
      })}
    </BeatZoom>
    <CutFlash />
    <Audio src={staticFile(BGM_FILE)} volume={fade} />
  </AbsoluteFill>
);

// シーン単体のプレビュー（BGMもその位置から再生）
export const sceneStandalone = (id: SceneId): React.FC => {
  const C: React.FC = () => {
    const s = sceneById(id);
    const Scene = SCENE_COMPONENTS[id];
    return (
      <AbsoluteFill style={{ background: "#f4f7f2" }}>
        <BeatZoom offset={s.from}>
          <SceneStart.Provider value={s.from}>
            <Scene />
          </SceneStart.Provider>
        </BeatZoom>
        <Audio src={staticFile(BGM_FILE)} trimBefore={s.from} />
      </AbsoluteFill>
    );
  };
  C.displayName = `${id}Standalone`;
  return C;
};
