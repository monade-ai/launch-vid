import { AbsoluteFill, Sequence, useCurrentFrame, useVideoConfig, spring, interpolate } from "remotion";
import { COLORS, FONTS } from "../styles/tokens";
import { TextReveal } from "../components/TextReveal";
import { VisualBg } from "../components/VisualBg";
import { CategoryPill } from "../components/CategoryPill";
import { BusinessKitGrid } from "../components/BusinessKitGrid";
import { IntegrationPipeline } from "../components/IntegrationPipeline";
import { TextSnap } from "../components/TextSnap";
import { SPRING_SNAP } from "../lib/animations";

// BEAT 5: OPENCLAW + BUSINESS KITS (27s - 39s)
// Frame 10 (0-3s): Black + gradient-shift. "Open Claw" → "+" → "Monade" → thesis. Sequential.
// Frame 11 (3-6s): White + grid. "Pick a business kit. Launch it." first, pills animate in 0.5s later.
// Frame 12 (6-10s): Dark + rings bg. Grid cascade.
// Frame 13 (10-12s): Pipeline with glow bg. Rounded boxes.

export const S05_OpenClaw: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  return (
    <AbsoluteFill>
      {/* Frame 10: OpenClaw + Monade thesis (0 - 3s) */}
      <Sequence durationInFrames={3 * fps} premountFor={fps}>
        <AbsoluteFill style={{ backgroundColor: COLORS.black }}>
          <VisualBg
            variant="gradient-shift"
            color="rgba(16, 185, 129, 0.08)"
            color2="rgba(250, 204, 21, 0.06)"
          />
          <TextReveal
            phrases={[
              { text: "Open Claw", fontSize: 64, fontWeight: 700, color: "#10B981", holdDuration: 0.5 },
              { text: "+", fontSize: 48, fontWeight: 300, color: COLORS.gray, holdDuration: 0.3 },
              { text: "Monade", fontSize: 64, fontWeight: 700, color: COLORS.white, holdDuration: 0.5 },
              {
                text: "The brain + the money-making machine.",
                fontSize: 36,
                fontWeight: 500,
                color: COLORS.gray,
                holdDuration: 0.7,
              },
            ]}
            fadeInFrames={8}
            fadeOutFrames={6}
          />
        </AbsoluteFill>
      </Sequence>

      {/* Frame 11: Category pills (3 - 6s) */}
      <Sequence from={3 * fps} durationInFrames={3 * fps} premountFor={fps}>
        <AbsoluteFill
          style={{
            backgroundColor: COLORS.white,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            gap: 40,
          }}
        >
          <VisualBg variant="grid" opacity={0.5} />

          <div style={{ position: "relative", zIndex: 1, display: "flex", flexDirection: "column", alignItems: "center", gap: 40 }}>
            <TextSnap
              text="Pick a business kit. Launch it."
              fontSize={56}
              fontWeight={700}
              color={COLORS.black}
              delay={0}
            />

            {/* Pills animate in 0.5s later */}
            <Sequence from={Math.round(0.5 * fps)} layout="none">
              <div style={{ display: "flex", gap: 20 }}>
                <CategoryPill label="ACQUIRE" color={COLORS.acquire} delay={0} />
                <CategoryPill label="RETAIN" color={COLORS.retain} delay={9} />
                <CategoryPill label="COLLECT" color={COLORS.collect} delay={18} />
                <CategoryPill label="OPERATE" color={COLORS.operate} delay={27} />
              </div>
            </Sequence>
          </div>
        </AbsoluteFill>
      </Sequence>

      {/* Frame 12: Business Kit Grid (6 - 10s) */}
      <Sequence from={6 * fps} durationInFrames={4 * fps} premountFor={fps}>
        <AbsoluteFill
          style={{
            backgroundColor: COLORS.black,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            gap: 32,
          }}
        >
          <VisualBg variant="rings" opacity={0.3} />
          <div style={{ position: "relative", zIndex: 1 }}>
            <BusinessKitGrid delay={Math.round(0.2 * fps)} />
          </div>

          <TextSnap
            text="20 pre-built kits across Real Estate, Healthcare, BFSI, EdTech, Logistics, SaaS, Retail"
            fontSize={16}
            fontWeight={400}
            color={COLORS.gray}
            delay={Math.round(2 * fps)}
          />
        </AbsoluteFill>
      </Sequence>

      {/* Frame 13: Integration Pipeline (10 - 12s) */}
      <Sequence from={10 * fps} durationInFrames={2 * fps} premountFor={fps}>
        <AbsoluteFill
          style={{
            backgroundColor: COLORS.black,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            gap: 48,
          }}
        >
          <VisualBg variant="glow" color="rgba(250, 204, 21, 0.08)" />

          <div style={{ position: "relative", zIndex: 1, display: "flex", flexDirection: "column", alignItems: "center", gap: 48 }}>
            <TextSnap
              text="CALLS → CRM → PAYMENTS → FOLLOW-UPS. AUTOMATED."
              fontSize={22}
              fontWeight={700}
              color={COLORS.white}
              uppercase
              letterSpacing={3}
              delay={0}
            />
            <IntegrationPipeline delay={Math.round(0.3 * fps)} />
          </div>
        </AbsoluteFill>
      </Sequence>
    </AbsoluteFill>
  );
};
