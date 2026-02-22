import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { COLORS, FONTS } from "../styles/tokens";
import { SPRING_SNAP } from "../lib/animations";

type MetricSlamProps = {
  value: string;
  label: string;
  delay?: number;
  valueSize?: number;
  labelSize?: number;
  color?: string;
};

export const MetricSlam: React.FC<MetricSlamProps> = ({
  value,
  label,
  delay = 0,
  valueSize = 120,
  labelSize = 24,
  color = COLORS.white,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const progress = spring({
    frame: frame - delay,
    fps,
    config: SPRING_SNAP,
  });

  const scale = interpolate(progress, [0, 1], [1.08, 1], {
    extrapolateRight: "clamp",
  });

  const opacity = interpolate(progress, [0, 1], [0, 1], {
    extrapolateRight: "clamp",
  });

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        opacity,
        transform: `scale(${scale})`,
      }}
    >
      <div
        style={{
          fontFamily: FONTS.jetbrains,
          fontSize: valueSize,
          fontWeight: 700,
          color,
          lineHeight: 1,
        }}
      >
        {value}
      </div>
      <div
        style={{
          fontFamily: FONTS.inter,
          fontSize: labelSize,
          fontWeight: 500,
          color: COLORS.gray,
          textTransform: "uppercase",
          letterSpacing: 4,
          marginTop: 12,
        }}
      >
        {label}
      </div>
    </div>
  );
};
