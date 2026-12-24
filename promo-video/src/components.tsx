import React from "react";
import { Easing, interpolate, useCurrentFrame, useVideoConfig } from "remotion";

// 縦動画（1080×1920）かどうか
export const useVertical = () => {
  const { width, height } = useVideoConfig();
  return height > width;
};
import { colors } from "./theme";

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

// アプリのアイコン（icon.svg）を芽が伸びるようにアニメーション
export const SproutIcon: React.FC<{ size: number; delay?: number }> = ({
  size,
  delay = 0,
}) => {
  const frame = useCurrentFrame() - delay;
  const grow = Easing.bezier(0.16, 1, 0.3, 1);
  return (
    <svg width={size} height={size} viewBox="0 0 512 512">
      <rect
        width="512"
        height="512"
        rx="112"
        fill={colors.greenSoft}
        style={{
          opacity: interpolate(frame, [0, 10], [0, 1], clamp),
        }}
      />
      <path
        d="M118 390h276"
        fill="none"
        stroke={colors.soil}
        strokeLinecap="round"
        strokeWidth="28"
        pathLength={1}
        strokeDasharray={1}
        strokeDashoffset={interpolate(frame, [4, 18], [1, 0], { ...clamp, easing: grow })}
      />
      <path
        d="M256 390V222"
        fill="none"
        stroke={colors.green}
        strokeLinecap="round"
        strokeWidth="28"
        pathLength={1}
        strokeDasharray={1}
        strokeDashoffset={interpolate(frame, [12, 28], [1, 0], { ...clamp, easing: grow })}
      />
      <path
        d="M250 264c-95 2-151-55-142-145 91-10 149 47 142 145Z"
        fill={colors.leaf}
        style={{
          transformOrigin: "250px 264px",
          scale: interpolate(frame, [24, 40], [0, 1], {
            ...clamp,
            easing: Easing.spring({ damping: 12 }),
          }),
        }}
      />
      <path
        d="M261 218c-4-94 54-151 145-143 9 91-48 149-145 143Z"
        fill={colors.leafLight}
        style={{
          transformOrigin: "261px 218px",
          scale: interpolate(frame, [30, 46], [0, 1], {
            ...clamp,
            easing: Easing.spring({ damping: 12 }),
          }),
        }}
      />
    </svg>
  );
};

// ビート頭で「ドン」と出るテロップ用：拡大状態から一気に収まる
export const pop = (frame: number, at: number, from = 1.18) => ({
  // ビート頭のフレームで即表示（フェードしない）
  opacity: frame >= at ? 1 : 0,
  scale: interpolate(frame, [at, at + 9], [from, 1], {
    ...clamp,
    easing: Easing.bezier(0.2, 1.6, 0.4, 1),
  }),
});

// フェード＋スライドイン用のスタイル
export const rise = (frame: number, start: number, distance = 40) => ({
  opacity: interpolate(frame, [start, start + 14], [0, 1], clamp),
  translate: interpolate(frame, [start, start + 20], [`0px ${distance}px`, "0px 0px"], {
    ...clamp,
    easing: Easing.bezier(0.16, 1, 0.3, 1),
  }),
});

export const Eyebrow: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <div
    style={{
      color: colors.green,
      fontSize: 34,
      fontWeight: 700,
      letterSpacing: 6,
    }}
  >
    {children}
  </div>
);

export const Card: React.FC<{
  children: React.ReactNode;
  style?: React.CSSProperties;
}> = ({ children, style }) => (
  <div
    style={{
      background: colors.white,
      borderRadius: 28,
      border: `2px solid ${colors.line}`,
      boxShadow: "0 30px 80px #1c302018",
      ...style,
    }}
  >
    {children}
  </div>
);
