import { interpolate, useCurrentFrame, useVideoConfig, Easing } from "remotion";
import { COLORS, FONTS } from "../styles/tokens";

type CountUpProps = {
  from?: number;
  to: number;
  suffix?: string;
  prefix?: string;
  decimals?: number;
  fontSize?: number;
  color?: string;
  delay?: number;
  durationInSeconds?: number;
};

export const CountUp: React.FC<CountUpProps> = ({
  from = 0,
  to,
  suffix = "",
  prefix = "",
  decimals = 0,
  fontSize = 64,
  color = COLORS.white,
  delay = 0,
  durationInSeconds = 1.5,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const durationInFrames = Math.round(durationInSeconds * fps);

  const value = interpolate(
    frame - delay,
    [0, durationInFrames],
    [from, to],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.out(Easing.quad),
    }
  );

  const formatted = decimals > 0
    ? value.toFixed(decimals)
    : Math.round(value).toLocaleString();

  return (
    <span
      style={{
        fontFamily: FONTS.jetbrains,
        fontSize,
        fontWeight: 700,
        color,
        fontVariantNumeric: "tabular-nums",
      }}
    >
      {prefix}{formatted}{suffix}
    </span>
  );
};
