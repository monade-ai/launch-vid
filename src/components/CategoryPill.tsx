import { spring, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { FONTS } from "../styles/tokens";
import { SPRING_SNAP } from "../lib/animations";

type CategoryPillProps = {
  label: string;
  color: string;
  delay?: number;
};

export const CategoryPill: React.FC<CategoryPillProps> = ({
  label,
  color,
  delay = 0,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const progress = spring({
    frame: frame - delay,
    fps,
    config: SPRING_SNAP,
  });

  const opacity = interpolate(progress, [0, 1], [0, 1], {
    extrapolateRight: "clamp",
  });

  const scale = interpolate(progress, [0, 1], [0.8, 1], {
    extrapolateRight: "clamp",
  });

  return (
    <div
      style={{
        display: "inline-flex",
        alignItems: "center",
        gap: 8,
        padding: "10px 24px",
        borderRadius: 100,
        backgroundColor: `${color}18`,
        border: `1.5px solid ${color}40`,
        opacity,
        transform: `scale(${scale})`,
      }}
    >
      <div
        style={{
          width: 10,
          height: 10,
          borderRadius: "50%",
          backgroundColor: color,
        }}
      />
      <span
        style={{
          fontFamily: FONTS.inter,
          fontSize: 18,
          fontWeight: 700,
          color,
          letterSpacing: 3,
        }}
      >
        {label}
      </span>
    </div>
  );
};
