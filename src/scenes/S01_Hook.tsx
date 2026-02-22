import { AbsoluteFill, useCurrentFrame, useVideoConfig, interpolate, spring } from "remotion";
import { COLORS, FONTS, SPRING_SNAP } from "../styles/tokens";
import { VisualBg } from "../components/VisualBg";
import { PLATFORM_STATS } from "../data/stats";

export const S01_Hook: React.FC = () => {
  const { fps } = useVideoConfig();
  const frame = useCurrentFrame();

  // 1. Camera Drift: Subtle "Dolly In" effect
  // Keeps the frame alive even when text is static
  const scale = interpolate(frame, [0, 5 * fps], [1, 1.05]);

  // 2. "INTRODUCING" Label (0s - 0.8s)
  // Technical, small, precise.
  const labelOpacity = interpolate(frame, [0, 15], [0, 1]);
  const labelTracking = interpolate(frame, [0, 30], [20, 4], {
    extrapolateRight: "clamp",
  });

  // 3. "MONADE" Hero Text (0.5s impact)
  // Enters with force. Scale 0.8 -> 1.0 using a spring.
  const titleDelay = 25;
  const titleSpring = spring({
    frame: frame - titleDelay,
    fps,
    config: { damping: 12, stiffness: 100 }, // Heavy, impactful slam
  });
  const titleScale = interpolate(titleSpring, [0, 1], [0.8, 1]);
  const titleOpacity = interpolate(frame, [titleDelay, titleDelay + 10], [0, 1]);

  // 4. Positioning Text (1.8s)
  // Slides up from behind the title
  const subDelay = 60;
  const subSpring = spring({
    frame: frame - subDelay,
    fps,
    config: SPRING_SNAP,
  });
  const subY = interpolate(subSpring, [0, 1], [40, 0]);
  const subOpacity = interpolate(frame, [subDelay, subDelay + 10], [0, 1]);

  return (
    <AbsoluteFill style={{ backgroundColor: COLORS.black, overflow: "hidden" }}>
      <VisualBg variant="glow" color="rgba(250, 204, 21, 0.15)" />

      {/* Camera Container */}
      <AbsoluteFill style={{ transform: `scale(${scale})` }}>
        
        {/* CENTER CONTENT */}
        <div style={{
          position: "absolute",
          top: "40%",
          left: 0,
          right: 0,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          transform: "translateY(-50%)" // visual center adjustment
        }}>
          
          {/* Label */}
          <div style={{
            fontFamily: FONTS.jetbrains,
            fontSize: 16,
            fontWeight: 700,
            color: COLORS.gray,
            textTransform: "uppercase",
            letterSpacing: labelTracking,
            marginBottom: 24,
            opacity: labelOpacity,
          }}>
            Introducing
          </div>

          {/* Hero Title */}
          <h1 style={{
            fontFamily: FONTS.inter,
            fontSize: 140, // Massive
            fontWeight: 800,
            color: COLORS.white,
            lineHeight: 0.9,
            margin: 0,
            opacity: titleOpacity,
            transform: `scale(${titleScale})`,
            textShadow: "0 0 40px rgba(255,255,255,0.1)"
          }}>
            Monade
          </h1>

          {/* Positioning */}
          <div style={{
            fontFamily: FONTS.inter,
            fontSize: 42,
            fontWeight: 500,
            color: COLORS.white,
            marginTop: 32,
            opacity: subOpacity,
            transform: `translateY(${subY}px)`,
          }}>
            AI voice agents for Indian business.
          </div>

        </div>

        {/* FOOTER STATS */}
        <SupportingStats startFrame={90} />

      </AbsoluteFill>
    </AbsoluteFill>
  );
};

const SupportingStats: React.FC<{ startFrame: number }> = ({ startFrame }) => {
  const { fps } = useVideoConfig();
  const frame = useCurrentFrame();

  const stats = [
    `${PLATFORM_STATS.callsProcessed} calls`,
    `${PLATFORM_STATS.languages} languages`,
    `${PLATFORM_STATS.sipProviders} SIP providers`
  ];

  return (
    <div
      style={{
        position: "absolute",
        bottom: 120,
        left: 0,
        right: 0,
        display: "flex",
        justifyContent: "center",
        gap: 64, // Wide spacing
      }}
    >
      {stats.map((text, i) => {
        const delay = startFrame + (i * 5); // Stagger 5 frames
        
        const spr = spring({
          frame: frame - delay,
          fps,
          config: { damping: 14, stiffness: 120 }
        });

        const y = interpolate(spr, [0, 1], [40, 0]);
        const op = interpolate(frame, [delay, delay + 10], [0, 1]);

        return (
          <span
            key={i}
            style={{
              fontFamily: FONTS.jetbrains,
              fontSize: 18,
              fontWeight: 500,
              color: COLORS.gray,
              opacity: op,
              transform: `translateY(${y}px)`,
            }}
          >
            {text}
          </span>
        );
      })}
    </div>
  );
};
