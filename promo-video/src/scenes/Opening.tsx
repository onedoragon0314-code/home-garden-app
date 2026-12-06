import React from "react";
import { AbsoluteFill, Interactive, useCurrentFrame } from "remotion";
import { SproutIcon, rise } from "../components";
import { colors, font } from "../theme";

export const Opening: React.FC = () => {
  const frame = useCurrentFrame();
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
      <SproutIcon size={300} />
      <Interactive.Div
        name="Title"
        style={{
          ...rise(frame, 40),
          fontSize: 140,
          fontWeight: 900,
          color: colors.greenDark,
          letterSpacing: 8,
        }}
      >
        家庭菜園ノート
      </Interactive.Div>
      <Interactive.Div
        name="Tagline"
        style={{ ...rise(frame, 58), fontSize: 56, fontWeight: 500, color: colors.muted }}
      >
        毎日の水やりを、もっとかんたんに。
      </Interactive.Div>
    </AbsoluteFill>
  );
};
