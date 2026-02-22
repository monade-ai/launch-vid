import { spring, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { COLORS, FONTS } from "../styles/tokens";
import { SPRING_SNAP } from "../lib/animations";

const STEPS = [
  { label: "VOICE\nCALL", sub: "" },
  { label: "CRM\nSYNC", sub: "HubSpot · Salesforce · Zoho" },
  { label: "PAYMENT\nLINK", sub: "Stripe · Razorpay" },
  { label: "COMMS\nFOLLOW", sub: "WhatsApp · SMS · Slack" },
];

type IntegrationPipelineProps = {
  delay?: number;
};

export const IntegrationPipeline: React.FC<IntegrationPipelineProps> = ({
  delay = 0,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: 40,
      }}
    >
      {/* Pipeline boxes */}
      <div style={{ display: "flex", alignItems: "center", gap: 0 }}>
        {STEPS.map((step, i) => {
          const stepDelay = delay + i * 12;
          const progress = spring({
            frame: frame - stepDelay,
            fps,
            config: SPRING_SNAP,
          });

          const opacity = interpolate(progress, [0, 1], [0, 1], {
            extrapolateRight: "clamp",
          });

          const scale = interpolate(progress, [0, 1], [0.9, 1], {
            extrapolateRight: "clamp",
          });

          return (
            <div key={i} style={{ display: "flex", alignItems: "center" }}>
              {/* Box */}
              <div
                style={{
                  width: 180,
                  height: 100,
                  border: `2px solid rgba(255,255,255,0.2)`,
                  borderRadius: 12,
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  justifyContent: "center",
                  opacity,
                  transform: `scale(${scale})`,
                }}
              >
                <div
                  style={{
                    fontFamily: FONTS.inter,
                    fontSize: 16,
                    fontWeight: 700,
                    color: COLORS.white,
                    textAlign: "center",
                    letterSpacing: 2,
                    lineHeight: 1.3,
                    whiteSpace: "pre-line",
                  }}
                >
                  {step.label}
                </div>
              </div>

              {/* Arrow */}
              {i < STEPS.length - 1 && (
                <div
                  style={{
                    fontFamily: FONTS.inter,
                    fontSize: 28,
                    color: COLORS.gray,
                    margin: "0 16px",
                    opacity: interpolate(
                      spring({ frame: frame - stepDelay - 6, fps, config: SPRING_SNAP }),
                      [0, 1], [0, 1],
                      { extrapolateRight: "clamp" }
                    ),
                  }}
                >
                  →
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Integration labels */}
      <div style={{ display: "flex", gap: 60 }}>
        {STEPS.filter((s) => s.sub).map((step, i) => {
          const labelDelay = delay + (i + 1) * 12 + 15;
          const progress = spring({
            frame: frame - labelDelay,
            fps,
            config: { damping: 200 },
          });

          return (
            <div
              key={i}
              style={{
                fontFamily: FONTS.inter,
                fontSize: 14,
                color: COLORS.gray,
                textAlign: "center",
                opacity: interpolate(progress, [0, 1], [0, 1], {
                  extrapolateRight: "clamp",
                }),
              }}
            >
              {step.sub}
            </div>
          );
        })}
      </div>
    </div>
  );
};
