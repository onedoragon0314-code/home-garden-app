import React from "react";
import { AbsoluteFill, Interactive, useCurrentFrame } from "remotion";
import { SproutIcon, rise, useVertical } from "../components";
import { colors, font } from "../theme";

export const Ending: React.FC = () => {
  const frame = useCurrentFrame();
  const v = useVertical();
  return (
    <AbsoluteFill
      name="Ending"
      style={{
        background: `linear-gradient(160deg, ${colors.green}, ${colors.greenDark})`,
        fontFamily: font,
        justifyContent: "center",
        alignItems: "center",
        gap: 34,
      }}
    >
      <SproutIcon size={v ? 320 : 240} />
      <Interactive.Div
        name="Catch"
        style={{ ...rise(frame, 30), fontSize: 64, fontWeight: 700, color: colors.greenSoft }}
      >
        今日から、水やり上手に。
      </Interactive.Div>
      <Interactive.Div
        name="Title"
        style={{ ...rise(frame, 38), fontSize: v ? 116 : 130, fontWeight: 900, color: colors.white, letterSpacing: 8 }}
      >
        家庭菜園ノート
      </Interactive.Div>
      <Interactive.Div
        name="URL"
        style={{
          ...rise(frame, 50),
          marginTop: 16,
          fontSize: 52,
          fontWeight: 700,
          color: colors.greenDark,
          background: colors.white,
          padding: "18px 54px",
          borderRadius: 999,
        }}
      >
        plant-care-card.pages.dev
      </Interactive.Div>
    </AbsoluteFill>
  );
};
