import { createContext, useContext } from "react";
import beatMap from "./beats.json";

// ===== 音ハメ設定 =====
// BGMを差し替えたら `npm run beats` で src/beats.json を作り直すだけで、
// カット・テロップ・ズームが新しいビートに追従します。
export const FPS = 30;
export const BGM_FILE = "bgm/bgm.wav";

// 各シーンが「何小節目から」「何小節ぶん」流れるか（小節番号は0始まり）。
// ここを書き換えるとカット位置が小節単位で動きます。
export const SCENE_PLAN = [
  { id: "Opening", fromBar: 0, bars: 2 },
  { id: "Problem", fromBar: 2, bars: 2 },
  { id: "Register", fromBar: 4, bars: 3 },
  { id: "Watering", fromBar: 7, bars: 4 },
  { id: "Features", fromBar: 11, bars: 2 },
  { id: "Ending", fromBar: 13, bars: 3 },
] as const;
export type SceneId = (typeof SCENE_PLAN)[number]["id"];

// ズームの強さ（1 = 等倍からの拡大率の上乗せ）
export const ZOOM = { cut: 0.06, downbeat: 0.022, beat: 0.008, decayFrames: 5 };
// ===================

type Beat = { t: number; bar: number; beat: number; strength: number };
const beats: Beat[] = beatMap.beats;
export const BPM = beatMap.bpm;
export const beatFrames = beats.map((b) => Math.round(b.t * FPS));

export const barFrame = (bar: number): number => {
  const b = beats.find((x) => x.bar === bar && x.beat === 0);
  if (!b) throw new Error(`beats.json に ${bar} 小節目がありません`);
  return Math.round(b.t * FPS);
};

export const SCENES = SCENE_PLAN.map((s, i) => {
  const from = i === 0 ? 0 : barFrame(s.fromBar);
  const to = barFrame(s.fromBar + s.bars);
  return { ...s, from, durationInFrames: to - from };
});
export const TOTAL_FRAMES = SCENES[SCENES.length - 1].from + SCENES[SCENES.length - 1].durationInFrames;
export const sceneById = (id: SceneId) => SCENES.find((s) => s.id === id)!;
export const CUT_FRAMES = SCENES.slice(1).map((s) => s.from);

// 指定フレーム（動画全体基準）でのビートに合わせたズーム量
export const beatZoom = (frame: number): number => {
  let i = -1;
  for (let k = 0; k < beatFrames.length && beatFrames[k] <= frame; k++) i = k;
  if (i < 0) return 0;
  const since = frame - beatFrames[i];
  const isCut = CUT_FRAMES.includes(beatFrames[i]);
  const amp = isCut ? ZOOM.cut : beats[i].beat === 0 ? ZOOM.downbeat : ZOOM.beat;
  return amp * Math.exp(-since / ZOOM.decayFrames);
};

// ---- シーン内でビートを使うためのフック ----
export const SceneStart = createContext(0);

// b(n): シーン開始から n 拍目のフレーム（シーン内フレーム基準）。0.5 など小数で裏拍も指定可。
export const useBeat = () => {
  const start = useContext(SceneStart);
  const first = beatFrames.findIndex((f) => f >= start);
  const period = 60 / BPM * FPS;
  return (n: number): number => {
    const lo = Math.floor(n);
    const i = first + lo;
    const base = i < beatFrames.length ? beatFrames[i] : beatFrames[beatFrames.length - 1] + (i - beatFrames.length + 1) * period;
    return Math.round(base + (n - lo) * period) - start;
  };
};
