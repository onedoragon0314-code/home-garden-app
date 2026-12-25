import React from "react";
import { AbsoluteFill, Interactive, useCurrentFrame } from "remotion";
import { SproutIcon, rise, useVertical } from "../components";
import { colors, font } from "../theme";

export const Opening: React.FC = () => {
  const frame = useCurrentFrame();
  const v = useVertical();
  return (
    <AbsoluteFill
      name="Opening"
      style={{
        background: `radial-gradient(circle at 50% 40%, ${colors.white}, ${colors.bg} 70%)`,
        fontFamily: font,
        justifyContent: "center",
        alignItems: "center",
        gap: 36,
      }}
    >
      <SproutIcon size={v ? 380 : 300} />
      <Interactive.Div
        name="Title"
        style={{
          ...rise(frame, 40),
          fontSize: v ? 120 : 140,
          fontWeight: 900,
          color: colors.greenDark,
          letterSpacing: 8,
        }}
      >
        家庭菜園ノート
      </Interactive.Div>
      <Interactive.Div
        name="Tagline"
        style={{ ...rise(frame, 58), fontSize: v ? 58 : 56, fontWeight: 500, color: colors.muted, textAlign: "center", lineHeight: 1.6 }}
      >
        毎日の水やりを、{v && <br />}もっとかんたんに。
      </Interactive.Div>
    </AbsoluteFill>
  );
};
