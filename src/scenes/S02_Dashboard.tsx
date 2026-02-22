import {
  AbsoluteFill,
  Sequence,
  useCurrentFrame,
  useVideoConfig,
  spring,
  interpolate,
} from "remotion";
import { COLORS, FONTS } from "../styles/tokens";
import { CountUp } from "../components/CountUp";
import { VisualBg } from "../components/VisualBg";
import { DASHBOARD_STATS } from "../data/stats";
import { SPRING_SMOOTH } from "../lib/animations";

// BEAT 2: THE PRODUCT (5s - 9s)
// Clean floating KPI cards centered on white + rings bg
// Numbers count up. Simple 7-bar chart below. "THE DASHBOARD" pill.

export const S02_Dashboard: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const revealProgress = spring({
    frame,
    fps,
    config: SPRING_SMOOTH,
  });

  const opacity = interpolate(revealProgress, [0, 1], [0, 1], {
    extrapolateRight: "clamp",
  });

  const scale = interpolate(revealProgress, [0, 1], [1.03, 1], {
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill style={{ backgroundColor: COLORS.white }}>
      <VisualBg variant="rings" opacity={0.4} />

      <AbsoluteFill
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          gap: 40,
          opacity,
          transform: `scale(${scale})`,
        }}
      >
        {/* 3 KPI Cards */}
        <div style={{ display: "flex", gap: 28 }}>
          {[
            { label: "Total Sessions", value: DASHBOARD_STATS.totalSessions, suffix: "" },
            { label: "Success Rate", value: DASHBOARD_STATS.successRate, suffix: "%", decimals: 1 },
            { label: "Active Agents", value: DASHBOARD_STATS.activeAgents, suffix: "" },
          ].map((kpi, i) => (
            <div
              key={kpi.label}
              style={{
                width: 280,
                backgroundColor: "#FAFAFA",
                borderRadius: 16,
                padding: "32px 36px",
                border: "1px solid #E5E7EB",
                boxShadow: "0 2px 20px rgba(0,0,0,0.04)",
              }}
            >
              <div
                style={{
                  fontFamily: FONTS.inter,
                  fontSize: 12,
                  fontWeight: 600,
                  color: COLORS.grayDark,
                  textTransform: "uppercase",
                  letterSpacing: 1.5,
                  marginBottom: 14,
                }}
              >
                {kpi.label}
              </div>
              <CountUp
                to={kpi.value}
                suffix={kpi.suffix}
                decimals={kpi.decimals || 0}
                fontSize={40}
                color={COLORS.black}
                delay={Math.round(0.3 * fps + i * 8)}
              />
            </div>
          ))}
        </div>

        {/* Simple 7-bar chart */}
        <div
          style={{
            display: "flex",
            alignItems: "flex-end",
            gap: 16,
            height: 160,
            padding: "0 20px",
          }}
        >
          {[65, 78, 52, 89, 94, 71, 85].map((height, i) => {
            const barProgress = spring({
              frame: frame - Math.round(0.6 * fps) - i * 4,
              fps,
              config: { damping: 200 },
            });
            const barHeight = interpolate(barProgress, [0, 1], [0, height * 1.6], {
              extrapolateRight: "clamp",
            });

            return (
              <div
                key={i}
                style={{
                  width: 48,
                  height: barHeight,
                  backgroundColor: COLORS.lemon,
                  borderRadius: 8,
                  opacity: 0.8 + i * 0.03,
                }}
              />
            );
          })}
        </div>
      </AbsoluteFill>

      {/* Label pill */}
      <Sequence from={Math.round(0.5 * fps)} layout="none">
        <div
          style={{
            position: "absolute",
            bottom: 40,
            left: 0,
            right: 0,
            display: "flex",
            justifyContent: "center",
          }}
        >
          <div
            style={{
              backgroundColor: COLORS.black,
              borderRadius: 100,
              padding: "8px 24px",
            }}
          >
            <span
              style={{
                fontFamily: FONTS.inter,
                fontSize: 13,
                fontWeight: 600,
                color: COLORS.white,
                textTransform: "uppercase",
                letterSpacing: 3,
              }}
            >
              The Dashboard
            </span>
          </div>
        </div>
      </Sequence>
    </AbsoluteFill>
  );
};
