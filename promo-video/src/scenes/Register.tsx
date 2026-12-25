import React from "react";
import { AbsoluteFill, Interactive, useCurrentFrame } from "remotion";
import { Card, Eyebrow, pop, rise, useVertical } from "../components";
import { colors, font } from "../theme";
import { useBeat } from "../sync";

const plants = [
  { icon: "🍅", name: "トマト", pot: 10 },
  { icon: "🌿", name: "パセリ", pot: 3 },
  { icon: "🥬", name: "ほうれん草", pot: 5 },
  { icon: "🌶️", name: "唐辛子", pot: 10 },
  { icon: "🍓", name: "よつぼし", pot: 1 },
];

export const Register: React.FC = () => {
  const frame = useCurrentFrame();
  const v = useVertical();
  const b = useBeat();
  // 1拍ごとに1行ずつ追加
  const shown = plants.filter((_, i) => frame >= b(2 + i)).length;
  return (
    <AbsoluteFill
      name="Register"
      style={{
        background: colors.bg,
        fontFamily: font,
        flexDirection: v ? "column" : "row",
        alignItems: "center",
        justifyContent: "center",
        padding: v ? "0 80px" : "0 140px",
        gap: v ? 90 : 120,
      }}
    >
      <div style={{ flex: v ? undefined : 1, alignSelf: v ? "stretch" : undefined, display: "flex", flexDirection: "column", gap: 28 }}>
        <Interactive.Div name="Eyebrow" style={rise(frame, b(0))}>
          <Eyebrow>STEP 1</Eyebrow>
        </Interactive.Div>
        <Interactive.Div
          name="Headline"
          style={{ ...pop(frame, b(0)), transformOrigin: "left center", fontSize: 96, fontWeight: 900, color: colors.greenDark, lineHeight: 1.25 }}
        >
          育てている
          <br />
          植物を登録
        </Interactive.Div>
        <Interactive.Div
          name="Body"
          style={{ ...rise(frame, b(1)), fontSize: 46, fontWeight: 500, color: colors.muted, lineHeight: 1.6 }}
        >
          名前・アイコン・鉢の大きさを
          <br />
          入れるだけ。
        </Interactive.Div>
      </div>
      <Card style={{ width: v ? 920 : 820, padding: "36px 48px", ...rise(frame, b(1), 80) }}>
        <div
          style={{
            fontSize: 40,
            fontWeight: 700,
            color: colors.text,
            display: "flex",
            alignItems: "center",
            gap: 16,
            marginBottom: 16,
          }}
        >
          育てている植物
          <span
            style={{
              background: colors.greenSoft,
              color: colors.greenDark,
              borderRadius: 999,
              fontSize: 30,
              width: 52,
              height: 52,
              display: "grid",
              placeItems: "center",
            }}
          >
            {shown}
          </span>
        </div>
        {plants.map((p, i) => (
          <div
            key={p.name}
            style={{
              ...pop(frame, b(2 + i), 1.12),
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              borderTop: `2px solid ${colors.line}`,
              height: 104,
              fontSize: 44,
              fontWeight: 700,
              color: colors.text,
            }}
          >
            <span>
              {p.icon} {p.name}
            </span>
            <span
              style={{
                fontSize: 32,
                fontWeight: 500,
                color: colors.muted,
                background: colors.bg,
                padding: "8px 22px",
                borderRadius: 999,
              }}
            >
              鉢 {p.pot}L
            </span>
          </div>
        ))}
      </Card>
    </AbsoluteFill>
  );
};
