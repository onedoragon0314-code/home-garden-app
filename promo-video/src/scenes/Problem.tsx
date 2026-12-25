import React from "react";
import { AbsoluteFill, Easing, Interactive, interpolate, useCurrentFrame } from "remotion";
import { pop, rise, useVertical } from "../components";
import { colors, font } from "../theme";
import { useBeat } from "../sync";

const plants = ["🍅", "🌿", "🥬", "🌶️", "🍓"];

export const Problem: React.FC = () => {
  const frame = useCurrentFrame();
  const v = useVertical();
  const b = useBeat();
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
              ...pop(frame, b(i * 0.5), 1.6),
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
          ...pop(frame, b(2)),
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
            rotate: interpolate(frame, [b(4), b(4.5), b(5), b(5.5)], ["0deg", "-14deg", "10deg", "0deg"], {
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
        style={{ ...rise(frame, b(4)), fontSize: v ? 52 : 50, fontWeight: 500, color: colors.muted, textAlign: "center", lineHeight: 1.6 }}
      >
        土の乾き具合、天気、鉢の大きさ…{v && <br />}毎日ちょっと迷いますよね。
      </Interactive.Div>
    </AbsoluteFill>
  );
};
