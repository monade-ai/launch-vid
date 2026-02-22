import React from "react";
import { spring, useCurrentFrame, useVideoConfig, interpolate } from "remotion";
import { COLORS } from "../styles/tokens";

const NOISE_SVG = `data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)' opacity='0.04'/%3E%3C/svg%3E`;

export const PaperCard: React.FC<{
  children: React.ReactNode;
  width?: number | string;
  height?: number | string;
  delay?: number;
  style?: React.CSSProperties;
  className?: string;
}> = ({ children, width, height, delay = 0, style, className }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const entrance = spring({
    frame: frame - delay,
    fps,
    config: { damping: 14, stiffness: 120 },
  });

  const scale = interpolate(entrance, [0, 1], [0.95, 1]);
  const opacity = interpolate(entrance, [0, 1], [0, 1]);
  const y = interpolate(entrance, [0, 1], [20, 0]);

  return (
    <div
      className={className}
      style={{
        position: "relative",
        width,
        height,
        backgroundColor: "#FFFFFF",
        borderRadius: 20,
        boxShadow: `
          0 1px 2px rgba(0,0,0,0.02),
          0 4px 16px rgba(0,0,0,0.04),
          0 12px 32px rgba(0,0,0,0.03)
        `,
        border: "1px solid rgba(0,0,0,0.04)",
        overflow: "hidden", // Clip content to rounded corners
        transform: `translateY(${y}px) scale(${scale})`,
        opacity,
        ...style,
      }}
    >
      {/* Noise Texture Overlay */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage: `url("${NOISE_SVG}")`,
          pointerEvents: "none",
          mixBlendMode: "multiply",
          zIndex: 0,
        }}
      />
      
      {/* Content */}
      <div style={{ position: "relative", zIndex: 1, height: "100%" }}>
        {children}
      </div>
    </div>
  );
};
