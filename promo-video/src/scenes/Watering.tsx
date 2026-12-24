import React from "react";
import { AbsoluteFill, Easing, Interactive, interpolate, useCurrentFrame } from "remotion";
import { Card, Eyebrow, pop as popIn, rise, useVertical } from "../components";
import { colors, font } from "../theme";
import { useBeat } from "../sync";

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

const Field: React.FC<{ label: string; value: string; highlight?: boolean }> = ({
  label,
  value,
  highlight,
}) => (
  <div style={{ display: "flex", flexDirection: "column", gap: 10, flex: 1 }}>
    <span style={{ fontSize: 28, fontWeight: 700, color: colors.muted }}>{label}</span>
    <span
      style={{
        fontSize: 38,
        fontWeight: 700,
        color: colors.text,
        border: `3px solid ${highlight ? colors.orange : "#cbd7ca"}`,
        background: highlight ? "#fff6ea" : colors.white,
        borderRadius: 12,
        padding: "14px 22px",
        whiteSpace: "nowrap",
      }}
    >
      {value}
    </span>
  </div>
);

export const Watering: React.FC = () => {
  const frame = useCurrentFrame();
  const v = useVertical();
  const b = useBeat();
  const CLICK = b(8); // 3小節目の頭（クラッシュ）で土の状態を「乾いている」に切り替える
  const dry = frame >= CLICK;
  const pop = interpolate(frame, [CLICK, CLICK + 14], [0.85, 1], {
    ...clamp,
    easing: Easing.spring({ damping: 8 }),
  });

  return (
    <AbsoluteFill
      name="Watering"
      style={{
        background: colors.bg,
        fontFamily: font,
        flexDirection: v ? "column" : "row",
        alignItems: "center",
        justifyContent: "center",
        padding: v ? "0 80px" : "0 140px",
        gap: v ? 90 : 110,
      }}
    >
      <div style={{ flex: v ? undefined : 1, alignSelf: v ? "stretch" : undefined, display: "flex", flexDirection: "column", gap: 28 }}>
        <Interactive.Div name="Eyebrow" style={rise(frame, b(0))}>
          <Eyebrow>STEP 2</Eyebrow>
        </Interactive.Div>
        <Interactive.Div
          name="Headline"
          style={{ ...popIn(frame, b(0)), transformOrigin: "left center", fontSize: 96, fontWeight: 900, color: colors.greenDark, lineHeight: 1.25 }}
        >
          土と天気を
          <br />
          選ぶだけ
        </Interactive.Div>
        <Interactive.Div
          name="Body"
          style={{ ...rise(frame, b(1)), fontSize: 46, fontWeight: 500, color: colors.muted, lineHeight: 1.6 }}
        >
          鉢の大きさから、
          <br />
          水やりの量を自動で計算。
        </Interactive.Div>
      </div>

      <div style={{ width: v ? 920 : 860, display: "flex", flexDirection: "column", gap: 32 }}>
        <Card style={{ padding: "34px 44px", ...rise(frame, b(1), 80) }}>
          <div style={{ fontSize: 36, fontWeight: 700, color: colors.text, marginBottom: 22 }}>
            今日の天気
          </div>
          <div style={{ display: "flex", gap: 20 }}>
            <Field label="天気" value="☀️ 晴れ" />
            <Field label="気温" value="25 ℃" />
            <Field label="湿度" value="60 %" />
          </div>
          <div
            style={{
              marginTop: 30,
              paddingTop: 26,
              borderTop: `2px solid ${colors.line}`,
              display: "flex",
              alignItems: "flex-end",
              gap: 20,
            }}
          >
            <div style={{ flex: 1.2, fontSize: 44, fontWeight: 700, color: colors.text, paddingBottom: 14 }}>
              🍅 トマト
              <span style={{ fontSize: 30, fontWeight: 500, color: colors.muted, marginLeft: 18 }}>
                鉢 10L
              </span>
            </div>
            <div style={{ flex: 1, position: "relative", display: "flex" }}>
              <Field label="土の状態" value={dry ? "乾いている ▾" : "湿っている ▾"} highlight={dry} />
              {/* カーソル */}
              <div
                style={{
                  position: "absolute",
                  left: 0,
                  top: 0,
                  fontSize: 64,
                  translate: interpolate(
                    frame,
                    [b(4), CLICK - 6, b(10), b(11.5)],
                    ["520px 260px", "220px 70px", "220px 70px", "620px 300px"],
                    { ...clamp, easing: Easing.bezier(0.45, 0, 0.2, 1) },
                  ),
                  scale: interpolate(frame, [CLICK - 4, CLICK, CLICK + 4], [1, 0.8, 1], clamp),
                  opacity: interpolate(frame, [b(4), b(4.5), b(11), b(11.5)], [0, 1, 1, 0], clamp),
                  filter: "drop-shadow(0 4px 6px #0003)",
                }}
              >
                👆
              </div>
            </div>
          </div>
        </Card>

        <Card
          style={{
            ...rise(frame, b(2), 60),
            padding: "30px 40px",
            borderLeft: `14px solid ${dry ? colors.orange : colors.leaf}`,
            scale: dry ? pop : 1,
          }}
        >
          <div style={{ fontSize: 30, fontWeight: 700, color: colors.muted, marginBottom: 8 }}>
            今日の水やり
          </div>
          <div style={{ fontSize: 50, fontWeight: 900, color: dry ? "#a8621b" : colors.green }}>
            {dry ? "💧 水やりの目安：約1000mL" : "🌱 今日は水やり不要です。"}
          </div>
        </Card>
      </div>
    </AbsoluteFill>
  );
};
