import React from "react";
import { AbsoluteFill, Interactive, useCurrentFrame } from "remotion";
import { Card, rise, useVertical } from "../components";
import { colors, font } from "../theme";

const features = [
  { icon: "💾", title: "この端末に保存", body: "記録は自動で保存" },
  { icon: "📶", title: "オフラインでも", body: "畑でもサッと確認" },
  { icon: "📱", title: "ホーム画面に追加", body: "アプリのように開ける" },
];

export const Features: React.FC = () => {
  const frame = useCurrentFrame();
  const v = useVertical();
  return (
    <AbsoluteFill
      name="Features"
      style={{
        background: colors.greenSoft,
        fontFamily: font,
        justifyContent: "center",
        alignItems: "center",
        gap: 80,
      }}
    >
      <Interactive.Div
        name="Headline"
        style={{ ...rise(frame, 0), fontSize: v ? 84 : 92, fontWeight: 900, color: colors.greenDark, textAlign: "center", lineHeight: 1.4 }}
      >
        アカウント登録なし。{v && <br />}開けばすぐ使える。
      </Interactive.Div>
      <div style={{ display: "flex", flexDirection: v ? "column" : "row", gap: v ? 36 : 48 }}>
        {features.map((f, i) => (
          <Card
            key={f.title}
            style={{
              ...rise(frame, 12 + i * 8, 60),
              width: v ? 820 : 500,
              textAlign: "center",
              whiteSpace: "nowrap",
              padding: v ? "40px 40px" : "56px 40px",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: 22,
            }}
          >
            <div style={{ fontSize: 110 }}>{f.icon}</div>
            <div style={{ fontSize: 48, fontWeight: 900, color: colors.text }}>{f.title}</div>
            <div style={{ fontSize: 34, fontWeight: 500, color: colors.muted }}>{f.body}</div>
          </Card>
        ))}
      </div>
    </AbsoluteFill>
  );
};
