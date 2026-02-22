import { AbsoluteFill, Sequence, useCurrentFrame, useVideoConfig, interpolate } from "remotion";
import { COLORS, FONTS } from "../styles/tokens";
import { TextReveal } from "../components/TextReveal";
import { VisualBg } from "../components/VisualBg";
import { PLATFORM_STATS } from "../data/stats";

// BEAT 1: THE HOOK (0s - 5s)
// 0-1.5s: Black + glow. "Introducing" fades in center.
// 1.5-3s: "Introducing" fades out. "Monade" fades in, larger.
// 3-5s: "Monade" fades out. Positioning line + supporting stats.

export const S01_Hook: React.FC = () => {
  const { fps } = useVideoConfig();

  return (
    <AbsoluteFill style={{ backgroundColor: COLORS.black }}>
      <VisualBg variant="glow" color="rgba(250, 204, 21, 0.12)" />

      {/* Sequential reveals: Introducing → Monade → Positioning */}
      <TextReveal
        phrases={[
          {
            text: "Introducing",
            fontSize: 40,
            fontWeight: 500,
            color: COLORS.gray,
            holdDuration: 0.8,
          },
          {
            text: "Monade",
            fontSize: 96,
            fontWeight: 700,
            color: COLORS.white,
            holdDuration: 0.9,
          },
          {
            text: "AI voice agents for Indian business.",
            fontSize: 48,
            fontWeight: 600,
            color: COLORS.white,
            holdDuration: 1.5,
          },
        ]}
        fadeInFrames={12}
        fadeOutFrames={8}
      />

      {/* Supporting stats — fades in during the last phrase */}
      <Sequence from={Math.round(3.8 * fps)} layout="none">
        <SupportingStats />
      </Sequence>
    </AbsoluteFill>
  );
};

const SupportingStats: React.FC = () => {
  const frame = useCurrentFrame();

  const opacity = interpolate(frame, [0, 12], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const translateY = interpolate(frame, [0, 12], [6, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <div
      style={{
        position: "absolute",
        bottom: "32%",
        left: 0,
        right: 0,
        display: "flex",
        justifyContent: "center",
        opacity,
        transform: `translateY(${translateY}px)`,
      }}
    >
      <span
        style={{
          fontFamily: FONTS.inter,
          fontSize: 20,
          fontWeight: 400,
          color: COLORS.gray,
          letterSpacing: 1,
        }}
      >
        {PLATFORM_STATS.callsProcessed} calls · {PLATFORM_STATS.languages} languages · {PLATFORM_STATS.sipProviders} SIP providers
      </span>
    </div>
  );
};
