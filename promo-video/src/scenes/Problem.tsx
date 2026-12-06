import React from "react";
import { AbsoluteFill, Easing, Interactive, interpolate, useCurrentFrame } from "remotion";
import { rise, useVertical } from "../components";
import { colors, font } from "../theme";

const plants = ["🍅", "🌿", "🥬", "🌶️", "🍓"];

export const Problem: React.FC = () => {
  const frame = useCurrentFrame();
  const v = useVertical();
  return (
    <AbsoluteFill
      name="Problem"
      style={{
        background: colors.greenSoft,
        fontFamily: font,
        justifyContent: "center",
        alignItems: "center",
        gap: 56,
      }}
    >
      <div style={{ display: "flex", gap: v ? 40 : 70 }}>
        {plants.map((p, i) => (
          <div
            key={p}
            style={{
              fontSize: v ? 130 : 120,
              opacity: interpolate(frame, [i * 4, i * 4 + 12], [0, 1], {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
              }),
              translate: `0px ${Math.sin((frame + i * 9) / 9) * 14}px`,
            }}
          >
            {p}
          </div>
        ))}
      </div>
      <Interactive.Div
        name="Question"
        style={{
          ...rise(frame, 20),
          fontSize: 120,
          fontWeight: 900,
          color: colors.text,
          textAlign: "center",
          lineHeight: 1.35,
        }}
      >
        今日、{v && <br />}水やりは必要
        <span
          style={{
            display: "inline-block",
            color: colors.orange,
            rotate: interpolate(frame, [40, 48, 56, 64], ["0deg", "-14deg", "10deg", "0deg"], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
              easing: Easing.inOut(Easing.quad),
            }),
          }}
        >
          ？
        </span>
      </Interactive.Div>
      <Interactive.Div
        name="Sub"
        style={{ ...rise(frame, 38), fontSize: v ? 52 : 50, fontWeight: 500, color: colors.muted, textAlign: "center", lineHeight: 1.6 }}
      >
        土の乾き具合、天気、鉢の大きさ…{v && <br />}毎日ちょっと迷いますよね。
      </Interactive.Div>
    </AbsoluteFill>
  );
};
