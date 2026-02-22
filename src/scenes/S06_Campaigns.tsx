import { AbsoluteFill, Sequence, useCurrentFrame, useVideoConfig, interpolate } from "remotion";
import { COLORS, FONTS } from "../styles/tokens";
import { MetricSlam } from "../components/MetricSlam";
import { ProgressBar } from "../components/ProgressBar";
import { CountUp } from "../components/CountUp";
import { VisualBg } from "../components/VisualBg";
import { CAMPAIGN_DATA, PLATFORM_STATS } from "../data/stats";

// BEAT 6: CAMPAIGNS AT SCALE (39s - 44s)
// Frame 14 (0-3s): White bg. Clean text + progress bar + three metrics. No full page recreation.
// Frame 15 (3-5s): MetricSlam on black + glow bg.

export const S06_Campaigns: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  return (
    <AbsoluteFill>
      {/* Frame 14: Campaign summary (0 - 3s) */}
      <Sequence durationInFrames={3 * fps} premountFor={fps}>
        <AbsoluteFill
          style={{
            backgroundColor: COLORS.white,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            gap: 36,
            padding: "0 200px",
          }}
        >
          {/* Campaign name */}
          <CampaignTitle />

          {/* Progress bar */}
          <div style={{ width: "100%", maxWidth: 700 }}>
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                marginBottom: 8,
                fontFamily: FONTS.inter,
                fontSize: 14,
                color: COLORS.grayDark,
              }}
            >
              <span>{CAMPAIGN_DATA.completed.toLocaleString()} / {CAMPAIGN_DATA.contacts.toLocaleString()} contacts</span>
              <span>77%</span>
            </div>
            <ProgressBar
              progress={0.77}
              delay={Math.round(0.4 * fps)}
              color={COLORS.lemon}
              height={10}
            />
          </div>

          {/* Three metrics */}
          <div style={{ display: "flex", gap: 28 }}>
            {[
              { label: "Interested", value: CAMPAIGN_DATA.interested, color: COLORS.interested },
              { label: "Callbacks", value: CAMPAIGN_DATA.callbacks, color: COLORS.callback },
              { label: "Not Interested", value: CAMPAIGN_DATA.notInterested, color: COLORS.notInterested },
            ].map((metric, i) => (
              <div
                key={metric.label}
                style={{
                  width: 200,
                  padding: "20px 24px",
                  backgroundColor: "#F9FAFB",
                  borderRadius: 12,
                  borderLeft: `4px solid ${metric.color}`,
                }}
              >
                <div
                  style={{
                    fontFamily: FONTS.inter,
                    fontSize: 11,
                    fontWeight: 600,
                    color: COLORS.grayDark,
                    textTransform: "uppercase",
                    letterSpacing: 1,
                    marginBottom: 8,
                  }}
                >
                  {metric.label}
                </div>
                <CountUp
                  to={metric.value}
                  fontSize={28}
                  color={COLORS.black}
                  delay={Math.round(0.6 * fps + i * 6)}
                />
              </div>
            ))}
          </div>
        </AbsoluteFill>
      </Sequence>

      {/* Frame 15: Big metrics (3 - 5s) */}
      <Sequence from={3 * fps} durationInFrames={2 * fps} premountFor={fps}>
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
          <VisualBg variant="glow" color="rgba(250, 204, 21, 0.10)" />

          <div style={{ position: "relative", zIndex: 1, display: "flex", flexDirection: "column", alignItems: "center", gap: 48 }}>
            <MetricSlam
              value={PLATFORM_STATS.concurrentCalls}
              label="concurrent calls"
              delay={0}
            />

            <div style={{ display: "flex", gap: 120 }}>
              <MetricSlam
                value={PLATFORM_STATS.languages}
                label="languages"
                valueSize={64}
                delay={Math.round(0.3 * fps)}
              />
              <MetricSlam
                value={PLATFORM_STATS.latency}
                label="latency"
                valueSize={64}
                delay={Math.round(0.5 * fps)}
              />
            </div>
          </div>
        </AbsoluteFill>
      </Sequence>
    </AbsoluteFill>
  );
};

const CampaignTitle: React.FC = () => {
  const frame = useCurrentFrame();

  const opacity = interpolate(frame, [0, 12], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <div
      style={{
        fontFamily: FONTS.inter,
        fontSize: 36,
        fontWeight: 700,
        color: COLORS.black,
        opacity,
        textAlign: "center",
      }}
    >
      {CAMPAIGN_DATA.name}
    </div>
  );
};
