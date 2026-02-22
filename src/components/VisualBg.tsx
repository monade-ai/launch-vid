import { AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig } from "remotion";

type VisualBgVariant = "glow" | "rings" | "grid" | "gradient-shift";

type VisualBgProps = {
  variant: VisualBgVariant;
  color?: string;
  color2?: string;
  opacity?: number;
};

export const VisualBg: React.FC<VisualBgProps> = ({
  variant,
  color = "rgba(250, 204, 21, 0.15)",
  color2 = "rgba(16, 185, 129, 0.10)",
  opacity = 1,
}) => {
  switch (variant) {
    case "glow":
      return <GlowBg color={color} opacity={opacity} />;
    case "rings":
      return <RingsBg color={color} opacity={opacity} />;
    case "grid":
      return <GridBg color={color} opacity={opacity} />;
    case "gradient-shift":
      return <GradientShiftBg color={color} color2={color2} opacity={opacity} />;
    default:
      return null;
  }
};

// --- GLOW ---
// Soft radial gradient that slowly drifts and breathes (scale pulse)
const GlowBg: React.FC<{ color: string; opacity: number }> = ({ color, opacity }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Slow drift
  const x = interpolate(Math.sin(frame / (fps * 2)), [-1, 1], [40, 60]);
  const y = interpolate(Math.cos(frame / (fps * 2.5)), [-1, 1], [35, 65]);

  // Breathe scale
  const scale = interpolate(Math.sin(frame / (fps * 1.5)), [-1, 1], [0.8, 1.2]);

  return (
    <AbsoluteFill
      style={{
        opacity,
        pointerEvents: "none",
      }}
    >
      <div
        style={{
          position: "absolute",
          width: "60%",
          height: "60%",
          left: `${x}%`,
          top: `${y}%`,
          transform: `translate(-50%, -50%) scale(${scale})`,
          background: `radial-gradient(circle, ${color} 0%, transparent 70%)`,
          filter: "blur(60px)",
        }}
      />
    </AbsoluteFill>
  );
};

// --- RINGS ---
// Concentric circles that slowly expand from center
const RingsBg: React.FC<{ color: string; opacity: number }> = ({ color, opacity }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const rotation = interpolate(frame, [0, fps * 30], [0, 360], {
    extrapolateRight: "extend",
  });

  const ringCount = 5;

  return (
    <AbsoluteFill
      style={{
        opacity,
        pointerEvents: "none",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <div
        style={{
          position: "relative",
          width: "100%",
          height: "100%",
          transform: `rotate(${rotation}deg)`,
        }}
      >
        {Array.from({ length: ringCount }).map((_, i) => {
          const baseSize = 200 + i * 180;
          const expand = interpolate(
            Math.sin(frame / (fps * 3) + i * 0.8),
            [-1, 1],
            [0.95, 1.05]
          );
          const size = baseSize * expand;

          return (
            <div
              key={i}
              style={{
                position: "absolute",
                width: size,
                height: size,
                borderRadius: "50%",
                border: `1px solid rgba(255, 255, 255, ${0.03 + i * 0.01})`,
                left: "50%",
                top: "50%",
                transform: "translate(-50%, -50%)",
              }}
            />
          );
        })}
      </div>
    </AbsoluteFill>
  );
};

// --- GRID ---
// Ultra-subtle dot grid that fades at edges
const GridBg: React.FC<{ color: string; opacity: number }> = ({ color, opacity }) => {
  const dotSpacing = 40;
  const cols = Math.ceil(1920 / dotSpacing);
  const rows = Math.ceil(1080 / dotSpacing);

  return (
    <AbsoluteFill
      style={{
        opacity,
        pointerEvents: "none",
      }}
    >
      <svg
        width="1920"
        height="1080"
        viewBox="0 0 1920 1080"
        style={{ position: "absolute", inset: 0 }}
      >
        <defs>
          <radialGradient id="grid-fade" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="white" stopOpacity="1" />
            <stop offset="70%" stopColor="white" stopOpacity="0.5" />
            <stop offset="100%" stopColor="white" stopOpacity="0" />
          </radialGradient>
          <mask id="grid-mask">
            <rect width="1920" height="1080" fill="url(#grid-fade)" />
          </mask>
        </defs>
        <g mask="url(#grid-mask)">
          {Array.from({ length: rows }).map((_, row) =>
            Array.from({ length: cols }).map((_, col) => (
              <circle
                key={`${row}-${col}`}
                cx={col * dotSpacing + dotSpacing / 2}
                cy={row * dotSpacing + dotSpacing / 2}
                r={1.5}
                fill="rgba(156, 163, 175, 0.25)"
              />
            ))
          )}
        </g>
      </svg>
    </AbsoluteFill>
  );
};

// --- GRADIENT SHIFT ---
// Two-color gradient that slowly rotates angle
const GradientShiftBg: React.FC<{
  color: string;
  color2: string;
  opacity: number;
}> = ({ color, color2, opacity }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const angle = interpolate(frame, [0, fps * 20], [0, 360], {
    extrapolateRight: "extend",
  });

  return (
    <AbsoluteFill
      style={{
        background: `linear-gradient(${angle}deg, ${color}, ${color2})`,
        opacity,
        pointerEvents: "none",
      }}
    />
  );
};
