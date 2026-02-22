import {
  AbsoluteFill,
  Sequence,
  useCurrentFrame,
  useVideoConfig,
  spring,
  interpolate,
} from "remotion";
import { COLORS, FONTS } from "../styles/tokens";
import { TextSnap } from "../components/TextSnap";
import { VisualBg } from "../components/VisualBg";
import { SPRING_SNAP, SPRING_SMOOTH } from "../lib/animations";

// BEAT 10: THE CLOSE (60s - 72s)
// Frame 21 (0-4s): Quick montage — now with visual bg treatment
// Frame 22 (4-7s): CTA — clean, stays mostly the same
// Frame 23 (7-10s): Logo hold — glow bg
// Frame 24 (10-12s): Tagline fade + black

export const S10_Close: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  return (
    <AbsoluteFill>
      {/* Frame 21: Quick montage (0 - 4s) - 1 second each */}
      <Sequence durationInFrames={fps} premountFor={fps}>
        <MontageSlide
          label="Assistants Gallery"
          bgVariant="rings"
          bgColor="rgba(255, 107, 107, 0.08)"
        />
      </Sequence>
      <Sequence from={fps} durationInFrames={fps} premountFor={fps}>
        <MontageSlide
          label="20 Business Kits"
          bgVariant="glow"
          bgColor="rgba(14, 165, 233, 0.12)"
        />
      </Sequence>
      <Sequence from={2 * fps} durationInFrames={fps} premountFor={fps}>
        <MontageSlide
          label="Campaigns at Scale"
          bgVariant="rings"
          bgColor="rgba(250, 204, 21, 0.10)"
        />
      </Sequence>
      <Sequence from={3 * fps} durationInFrames={fps} premountFor={fps}>
        <MontageSlide
          label="Every Call Scored"
          bgVariant="glow"
          bgColor="rgba(16, 185, 129, 0.12)"
        />
      </Sequence>

      {/* Frame 22: CTA (4 - 7s) */}
      <Sequence from={4 * fps} durationInFrames={3 * fps} premountFor={fps}>
        <AbsoluteFill
          style={{
            backgroundColor: COLORS.white,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            gap: 20,
          }}
        >
          <TextSnap
            text="Deploy your first agent today."
            fontSize={56}
            fontWeight={700}
            color={COLORS.black}
            delay={0}
          />
          <TextSnap
            text="No code. No contracts."
            fontSize={36}
            fontWeight={500}
            color={COLORS.grayDark}
            delay={Math.round(0.4 * fps)}
          />
          <div style={{ height: 16 }} />
          <TextSnap
            text="Start free at monade.so"
            fontSize={28}
            fontWeight={400}
            color={COLORS.gray}
            delay={Math.round(0.8 * fps)}
          />
        </AbsoluteFill>
      </Sequence>

      {/* Frame 23: Logo hold (7 - 10s) */}
      <Sequence from={7 * fps} durationInFrames={3 * fps} premountFor={fps}>
        <AbsoluteFill
          style={{
            backgroundColor: COLORS.black,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            gap: 24,
          }}
        >
          <VisualBg variant="glow" color="rgba(250, 204, 21, 0.08)" />

          <div style={{ position: "relative", zIndex: 1, display: "flex", flexDirection: "column", alignItems: "center", gap: 24 }}>
            <LogoMark />
            <TextSnap
              text="monade.so"
              fontSize={28}
              fontWeight={400}
              color={COLORS.gray}
              delay={Math.round(0.5 * fps)}
            />
          </div>
        </AbsoluteFill>
      </Sequence>

      {/* Frame 24: Tagline + fade (10 - 12s) */}
      <Sequence from={10 * fps} durationInFrames={2 * fps} premountFor={fps}>
        <AbsoluteFill
          style={{
            backgroundColor: COLORS.black,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            gap: 24,
          }}
        >
          <VisualBg variant="glow" color="rgba(250, 204, 21, 0.06)" />

          <div style={{ position: "relative", zIndex: 1, display: "flex", flexDirection: "column", alignItems: "center", gap: 24 }}>
            <LogoMark />

            <TextSnap
              text="monade.so"
              fontSize={28}
              fontWeight={400}
              color={COLORS.gray}
              delay={0}
            />

            <div style={{ height: 8 }} />

            <TextSnap
              text="Voice AI that feels remarkably human."
              fontSize={24}
              fontWeight={400}
              color={COLORS.gray}
              delay={Math.round(0.3 * fps)}
            />
          </div>

          {/* Fade to black overlay */}
          <FadeToBlack startAt={Math.round(1.5 * fps)} />
        </AbsoluteFill>
      </Sequence>
    </AbsoluteFill>
  );
};

// --- Sub-components ---

const MontageSlide: React.FC<{
  label: string;
  bgVariant: "rings" | "glow";
  bgColor: string;
}> = ({ label, bgVariant, bgColor }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const progress = spring({
    frame,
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
    <AbsoluteFill
      style={{
        backgroundColor: COLORS.black,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <VisualBg variant={bgVariant} color={bgColor} />
      <span
        style={{
          fontFamily: FONTS.inter,
          fontSize: 40,
          fontWeight: 700,
          color: COLORS.white,
          textTransform: "uppercase",
          letterSpacing: 4,
          opacity,
          transform: `scale(${scale})`,
          position: "relative",
          zIndex: 1,
        }}
      >
        {label}
      </span>
    </AbsoluteFill>
  );
};

const LogoMark: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const progress = spring({
    frame,
    fps,
    config: { damping: 200 },
  });

  const opacity = interpolate(progress, [0, 1], [0, 1], {
    extrapolateRight: "clamp",
  });

  const scale = interpolate(progress, [0, 1], [0.95, 1], {
    extrapolateRight: "clamp",
  });

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: 16,
        opacity,
        transform: `scale(${scale})`,
      }}
    >
      {/* Geometric logo mark */}
      <div style={{ display: "flex", gap: 4 }}>
        <div
          style={{
            width: 40,
            height: 40,
            borderRadius: 10,
            backgroundColor: COLORS.lemon,
          }}
        />
        <div
          style={{
            width: 40,
            height: 40,
            borderRadius: 10,
            backgroundColor: "#10B981",
          }}
        />
      </div>
      <span
        style={{
          fontFamily: FONTS.inter,
          fontSize: 36,
          fontWeight: 700,
          color: COLORS.white,
          letterSpacing: 2,
        }}
      >
        Monade
      </span>
    </div>
  );
};

const FadeToBlack: React.FC<{ startAt: number }> = ({ startAt }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const opacity = interpolate(frame, [startAt, startAt + Math.round(0.5 * fps)], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill
      style={{
        backgroundColor: COLORS.black,
        opacity,
        pointerEvents: "none",
      }}
    />
  );
};
