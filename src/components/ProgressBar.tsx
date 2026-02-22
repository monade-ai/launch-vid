import { interpolate, useCurrentFrame, useVideoConfig, Easing } from "remotion";
import { COLORS, FONTS } from "../styles/tokens";

type ProgressBarProps = {
  progress: number; // 0-1
  label?: string;
  delay?: number;
  color?: string;
  height?: number;
};

export const ProgressBar: React.FC<ProgressBarProps> = ({
  progress,
  label,
  delay = 0,
  color = COLORS.lemon,
  height = 8,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const animatedWidth = interpolate(
    frame - delay,
    [0, 1.5 * fps],
    [0, progress * 100],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.out(Easing.quad),
    }
  );

  return (
    <div style={{ width: "100%" }}>
      {label && (
        <div
          style={{
            fontFamily: FONTS.inter,
            fontSize: 14,
            color: COLORS.gray,
            marginBottom: 8,
          }}
        >
          {label}
        </div>
      )}
      <div
        style={{
          width: "100%",
          height,
          backgroundColor: "rgba(255,255,255,0.1)",
          borderRadius: height / 2,
          overflow: "hidden",
        }}
      >
        <div
          style={{
            width: `${animatedWidth}%`,
            height: "100%",
            backgroundColor: color,
            borderRadius: height / 2,
          }}
        />
      </div>
    </div>
  );
};
