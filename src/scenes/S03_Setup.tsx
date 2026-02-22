import {
  AbsoluteFill,
  Sequence,
  useCurrentFrame,
  useVideoConfig,
  spring,
  interpolate,
} from "remotion";
import { COLORS, FONTS } from "../styles/tokens";
import { TextReveal } from "../components/TextReveal";
import { VisualBg } from "../components/VisualBg";
import { SPRING_SNAP } from "../lib/animations";

// BEAT 3: SETUP STORY (9s - 17s)
// Frame 4 (0-2.5s): White + grid bg. Sequential text: "Create an agent" → "Give it a personality" → "Pick a voice"
// Frame 5 (2.5-5s): Single simplified agent card — "Priya", gradient circle, "Hindi · English"
// Frame 6 (5-8s): "First call in under 5 minutes." on black + glow bg. Test button + waveform after 0.5s.

export const S03_Setup: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  return (
    <AbsoluteFill style={{ backgroundColor: COLORS.black }}>
      {/* Frame 4: Sequential text reveals (0 - 2.5s) */}
      <Sequence durationInFrames={Math.round(2.5 * fps)} premountFor={fps}>
        <AbsoluteFill style={{ backgroundColor: COLORS.white }}>
          <VisualBg variant="grid" opacity={0.6} />
          <TextReveal
            phrases={[
              { text: "Create an agent", holdDuration: 0.4 },
              { text: "Give it a personality", holdDuration: 0.4 },
              { text: "Pick a voice", holdDuration: 0.4 },
            ]}
            defaultFontSize={56}
            defaultColor={COLORS.black}
            fadeInFrames={10}
            fadeOutFrames={6}
          />
        </AbsoluteFill>
      </Sequence>

      {/* Frame 5: Single agent card (2.5 - 5s) */}
      <Sequence from={Math.round(2.5 * fps)} durationInFrames={Math.round(2.5 * fps)} premountFor={fps}>
        <AbsoluteFill
          style={{
            backgroundColor: COLORS.white,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <VisualBg variant="grid" opacity={0.4} />
          <AgentCard />
        </AbsoluteFill>
      </Sequence>

      {/* Frame 6: "First call in under 5 minutes." (5 - 8s) */}
      <Sequence from={Math.round(5 * fps)} durationInFrames={Math.round(3 * fps)} premountFor={fps}>
        <AbsoluteFill style={{ backgroundColor: COLORS.black }}>
          <VisualBg variant="glow" color="rgba(250, 204, 21, 0.10)" />

          <AbsoluteFill
            style={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              gap: 40,
            }}
          >
            <FirstCallText />
            <Sequence from={Math.round(0.5 * fps)} layout="none">
              <TestCallButton />
            </Sequence>
          </AbsoluteFill>
        </AbsoluteFill>
      </Sequence>
    </AbsoluteFill>
  );
};

// --- Sub-components ---

const AgentCard: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const progress = spring({ frame, fps, config: SPRING_SNAP });
  const opacity = interpolate(progress, [0, 1], [0, 1], { extrapolateRight: "clamp" });
  const scale = interpolate(progress, [0, 1], [0.95, 1], { extrapolateRight: "clamp" });

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: 20,
        opacity,
        transform: `scale(${scale})`,
      }}
    >
      {/* Gradient circle avatar */}
      <div
        style={{
          width: 120,
          height: 120,
          borderRadius: "50%",
          background: "linear-gradient(135deg, #FF6B6B, #FF8E53)",
        }}
      />
      <div
        style={{
          fontFamily: FONTS.inter,
          fontSize: 32,
          fontWeight: 700,
          color: COLORS.black,
        }}
      >
        Priya
      </div>
      <div
        style={{
          fontFamily: FONTS.inter,
          fontSize: 18,
          fontWeight: 500,
          color: COLORS.grayDark,
          padding: "6px 18px",
          borderRadius: 100,
          backgroundColor: "rgba(250, 204, 21, 0.15)",
        }}
      >
        Hindi · English
      </div>
    </div>
  );
};

const FirstCallText: React.FC = () => {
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
        fontFamily: FONTS.inter,
        fontSize: 56,
        fontWeight: 700,
        color: COLORS.white,
        textAlign: "center",
        opacity,
        transform: `translateY(${translateY}px)`,
      }}
    >
      First call in under 5 minutes.
    </div>
  );
};

const TestCallButton: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const progress = spring({ frame, fps, config: SPRING_SNAP });
  const scale = interpolate(progress, [0, 1], [0.9, 1], { extrapolateRight: "clamp" });
  const opacity = interpolate(progress, [0, 1], [0, 1], { extrapolateRight: "clamp" });

  const glowIntensity = interpolate(Math.sin(frame * 0.1), [-1, 1], [0.3, 0.8]);

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: 20,
        opacity,
        transform: `scale(${scale})`,
      }}
    >
      <div
        style={{
          padding: "18px 44px",
          backgroundColor: COLORS.lemon,
          borderRadius: 14,
          fontFamily: FONTS.inter,
          fontSize: 18,
          fontWeight: 700,
          color: COLORS.black,
          boxShadow: `0 0 ${40 * glowIntensity}px ${20 * glowIntensity}px ${COLORS.lemon}60`,
        }}
      >
        ▶  Test Call
      </div>

      {/* Waveform */}
      <div style={{ display: "flex", gap: 3, alignItems: "center", height: 36 }}>
        {Array.from({ length: 28 }).map((_, i) => {
          const waveFrame = Math.max(0, frame - Math.round(0.3 * fps));
          const barHeight = 6 + Math.abs(Math.sin(waveFrame * 0.15 + i * 0.5)) * 24;

          return (
            <div
              key={i}
              style={{
                width: 3,
                height: waveFrame > 0 ? barHeight : 4,
                backgroundColor: COLORS.lemon,
                borderRadius: 2,
                opacity: waveFrame > 0 ? 0.7 : 0.2,
              }}
            />
          );
        })}
      </div>
    </div>
  );
};
