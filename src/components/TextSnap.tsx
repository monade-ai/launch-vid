import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { COLORS, FONTS } from "../styles/tokens";
import { SPRING_SNAP } from "../lib/animations";

type TextSnapProps = {
  text: string;
  fontSize?: number;
  fontWeight?: number;
  color?: string;
  fontFamily?: string;
  delay?: number;
  align?: "center" | "left" | "right";
  uppercase?: boolean;
  letterSpacing?: number;
};

export const TextSnap: React.FC<TextSnapProps> = ({
  text,
  fontSize = 72,
  fontWeight = 700,
  color = COLORS.white,
  fontFamily = FONTS.inter,
  delay = 0,
  align = "center",
  uppercase = false,
  letterSpacing = 0,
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

  const translateY = interpolate(progress, [0, 1], [20, 0], {
    extrapolateRight: "clamp",
  });

  const scale = interpolate(progress, [0, 1], [1.08, 1], {
    extrapolateRight: "clamp",
  });

  return (
    <div
      style={{
        fontFamily,
        fontSize,
        fontWeight,
        color,
        textAlign: align,
        opacity,
        transform: `translateY(${translateY}px) scale(${scale})`,
        textTransform: uppercase ? "uppercase" : "none",
        letterSpacing,
        lineHeight: 1.2,
      }}
    >
      {text}
    </div>
  );
};
