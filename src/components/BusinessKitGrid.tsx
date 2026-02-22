import { spring, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { COLORS, FONTS } from "../styles/tokens";
import { BUSINESS_KITS } from "../data/stats";
import { SPRING_SNAP, STAGGER_FAST } from "../lib/animations";

const CATEGORIES = [
  { key: "acquire" as const, label: "ACQUIRE", color: COLORS.acquire },
  { key: "retain" as const, label: "RETAIN", color: COLORS.retain },
  { key: "collect" as const, label: "COLLECT", color: COLORS.collect },
  { key: "operate" as const, label: "OPERATE", color: COLORS.operate },
];

type BusinessKitGridProps = {
  delay?: number;
};

export const BusinessKitGrid: React.FC<BusinessKitGridProps> = ({
  delay = 0,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  return (
    <div
      style={{
        display: "flex",
        gap: 24,
        padding: "0 60px",
        width: "100%",
      }}
    >
      {CATEGORIES.map((cat, colIdx) => (
        <div key={cat.key} style={{ flex: 1, display: "flex", flexDirection: "column", gap: 12 }}>
          {/* Category header */}
          <div
            style={{
              fontFamily: FONTS.inter,
              fontSize: 16,
              fontWeight: 700,
              color: cat.color,
              letterSpacing: 3,
              textTransform: "uppercase",
              marginBottom: 8,
              opacity: interpolate(
                spring({
                  frame: frame - delay - colIdx * STAGGER_FAST,
                  fps,
                  config: SPRING_SNAP,
                }),
                [0, 1],
                [0, 1],
                { extrapolateRight: "clamp" }
              ),
            }}
          >
            {cat.label}
          </div>

          {/* Kit cards */}
          {BUSINESS_KITS[cat.key].map((kit, rowIdx) => {
            const cardDelay = delay + (colIdx * 4 + rowIdx) * STAGGER_FAST;
            const progress = spring({
              frame: frame - cardDelay,
              fps,
              config: SPRING_SNAP,
            });

            const opacity = interpolate(progress, [0, 1], [0, 1], {
              extrapolateRight: "clamp",
            });

            const translateY = interpolate(progress, [0, 1], [12, 0], {
              extrapolateRight: "clamp",
            });

            return (
              <div
                key={kit.name}
                style={{
                  backgroundColor: "rgba(255,255,255,0.06)",
                  borderRadius: 10,
                  padding: "14px 16px",
                  opacity,
                  transform: `translateY(${translateY}px)`,
                  borderLeft: `3px solid ${cat.color}`,
                }}
              >
                <div
                  style={{
                    fontFamily: FONTS.inter,
                    fontSize: 15,
                    fontWeight: 600,
                    color: COLORS.white,
                    marginBottom: 4,
                  }}
                >
                  {kit.name}
                </div>
                <div
                  style={{
                    fontFamily: FONTS.jetbrains,
                    fontSize: 14,
                    fontWeight: 700,
                    color: cat.color,
                  }}
                >
                  {kit.metric}
                </div>
              </div>
            );
          })}
        </div>
      ))}
    </div>
  );
};
