import React from "react";
import { AbsoluteFill, Interactive, useCurrentFrame } from "remotion";
import { SproutIcon, pop, rise, useVertical } from "../components";
import { colors, font } from "../theme";
import { useBeat } from "../sync";

export const Opening: React.FC = () => {
  const frame = useCurrentFrame();
  const v = useVertical();
  const b = useBeat();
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
          ...pop(frame, b(2)),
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
        style={{ ...rise(frame, b(4)), fontSize: v ? 58 : 56, fontWeight: 500, color: colors.muted, textAlign: "center", lineHeight: 1.6 }}
      >
        毎日の水やりを、{v && <br />}もっとかんたんに。
      </Interactive.Div>
    </AbsoluteFill>
  );
};
