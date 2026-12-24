import { continueRender, delayRender, staticFile } from "remotion";

// Zen Maru Gothic（SIL OFL、public/fonts）をローカルから読み込む
const weights = [
  ["500", "Medium"],
  ["700", "Bold"],
  ["900", "Black"],
] as const;

const handle = delayRender("Loading Zen Maru Gothic");
Promise.all(
  weights.map(([weight, name]) => {
    const face = new FontFace(
      "ZenMaru",
      `url(${staticFile(`fonts/ZenMaruGothic-${name}.ttf`)}) format("truetype")`,
      { weight },
    );
    document.fonts.add(face);
    return face.load();
  }),
)
  .then(() => continueRender(handle))
  .catch((err) => {
    console.error(err);
    continueRender(handle);
  });

export const font = `"ZenMaru", "Noto Color Emoji", sans-serif`;

// アプリ（style.css）と同じ配色
export const colors = {
  bg: "#f4f7f2",
  green: "#28633c",
  greenDark: "#194b2c",
  greenSoft: "#e7f1e5",
  leaf: "#58a45e",
  leafLight: "#85bd68",
  soil: "#8b6746",
  line: "#dce5da",
  muted: "#66736a",
  text: "#24312a",
  orange: "#d38a32",
  white: "#ffffff",
};
