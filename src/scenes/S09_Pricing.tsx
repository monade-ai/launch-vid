import { AbsoluteFill, Sequence, useCurrentFrame, useVideoConfig, interpolate } from "remotion";
import { COLORS, FONTS } from "../styles/tokens";
import { TextReveal } from "../components/TextReveal";
import { VisualBg } from "../components/VisualBg";

// BEAT 9: PRICING (54s - 60s) — THE MOST APPLE SCENE
// 0-1.5s: "Zero platform fees." alone, center, white bg.
// 1.5-3s: Fades. "Zero seat licenses." alone.
// 3-4.5s: Fades. "Zero setup costs." alone.
// 4.5-6s: "₹8 / second of active call." on black + glow. Subtext fades in below.

export const S09_Pricing: React.FC = () => {
  const { fps } = useVideoConfig();

  return (
    <AbsoluteFill>
      {/* Zero sequence on white (0 - 4.5s) */}
      <Sequence durationInFrames={Math.round(4.5 * fps)} premountFor={fps}>
        <AbsoluteFill style={{ backgroundColor: COLORS.white }}>
          <TextReveal
            phrases={[
              { text: "Zero platform fees.", holdDuration: 0.9 },
              { text: "Zero seat licenses.", holdDuration: 0.9 },
              { text: "Zero setup costs.", holdDuration: 0.9 },
            ]}
            defaultFontSize={56}
            defaultColor={COLORS.black}
            fadeInFrames={12}
            fadeOutFrames={8}
          />
        </AbsoluteFill>
      </Sequence>

      {/* Per-second pricing on black + glow (4.5 - 6s) */}
      <Sequence from={Math.round(4.5 * fps)} durationInFrames={Math.round(1.5 * fps)} premountFor={fps}>
        <AbsoluteFill style={{ backgroundColor: COLORS.black }}>
          <VisualBg variant="glow" color="rgba(250, 204, 21, 0.12)" />

          <AbsoluteFill
            style={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              gap: 20,
            }}
          >
            <PriceReveal />
            <Sequence from={Math.round(0.5 * fps)} layout="none">
              <SubtextReveal />
            </Sequence>
          </AbsoluteFill>
        </AbsoluteFill>
      </Sequence>
    </AbsoluteFill>
  );
};

const PriceReveal: React.FC = () => {
  const frame = useCurrentFrame();

  const opacity = interpolate(frame, [0, 12], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const translateY = interpolate(frame, [0, 12], [8, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <div
      style={{
        fontFamily: FONTS.jetbrains,
        fontSize: 64,
        fontWeight: 700,
        color: COLORS.white,
        opacity,
        transform: `translateY(${translateY}px)`,
      }}
    >
      ₹8 / second of active call.
    </div>
  );
};

const SubtextReveal: React.FC = () => {
  const frame = useCurrentFrame();

  const opacity = interpolate(frame, [0, 12], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <div
      style={{
        fontFamily: FONTS.inter,
        fontSize: 28,
        fontWeight: 400,
        color: COLORS.gray,
        opacity,
      }}
    >
      Pay only when your agent is talking.
    </div>
  );
};
