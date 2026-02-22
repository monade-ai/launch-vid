import { AbsoluteFill, Sequence, useCurrentFrame, useVideoConfig, spring, interpolate } from "remotion";
import { COLORS, FONTS } from "../styles/tokens";
import { TextReveal } from "../components/TextReveal";
import { VisualBg } from "../components/VisualBg";
import { SIP_PROVIDERS } from "../data/stats";
import { SPRING_SNAP } from "../lib/animations";

// BEAT 8: SIP PROVIDERS (50s - 54s)
// "WORKS WITH YOUR SIP PROVIDER" appears first, alone, then logos fade in.
// Dark + rings bg. Logo boxes get subtle inner glow.

export const S08_SipProviders: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  return (
    <AbsoluteFill style={{ backgroundColor: COLORS.black }}>
      <VisualBg variant="rings" opacity={0.3} />

      {/* Title appears first (0 - 1s alone, then stays) */}
      <AbsoluteFill
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          gap: 60,
        }}
      >
        <TitleReveal />

        {/* Logos fade in after 1s */}
        <Sequence from={Math.round(1 * fps)} layout="none">
          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              justifyContent: "center",
              gap: 24,
              maxWidth: 800,
            }}
          >
            {SIP_PROVIDERS.map((provider, i) => (
              <ProviderBox key={provider} name={provider} index={i} />
            ))}
          </div>
        </Sequence>

        {/* "+ 18 more" */}
        <Sequence from={Math.round(2 * fps)} layout="none">
          <PlusMore />
        </Sequence>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

const TitleReveal: React.FC = () => {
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
        fontSize: 20,
        fontWeight: 700,
        color: COLORS.white,
        textTransform: "uppercase",
        letterSpacing: 4,
        opacity,
        transform: `translateY(${translateY}px)`,
      }}
    >
      Works with your SIP provider
    </div>
  );
};

const ProviderBox: React.FC<{ name: string; index: number }> = ({ name, index }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const progress = spring({
    frame: frame - index * 5,
    fps,
    config: SPRING_SNAP,
  });

  const opacity = interpolate(progress, [0, 1], [0, 1], {
    extrapolateRight: "clamp",
  });

  return (
    <div
      style={{
        width: 170,
        height: 80,
        borderRadius: 14,
        border: "1px solid rgba(255,255,255,0.10)",
        backgroundColor: "rgba(255,255,255,0.04)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        opacity,
        boxShadow: "inset 0 1px 12px rgba(255,255,255,0.03)",
      }}
    >
      <span
        style={{
          fontFamily: FONTS.inter,
          fontSize: 16,
          fontWeight: 600,
          color: COLORS.white,
          opacity: 0.85,
        }}
      >
        {name}
      </span>
    </div>
  );
};

const PlusMore: React.FC = () => {
  const frame = useCurrentFrame();

  const opacity = interpolate(frame, [0, 12], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <div
      style={{
        fontFamily: FONTS.inter,
        fontSize: 24,
        fontWeight: 500,
        color: COLORS.gray,
        opacity,
      }}
    >
      + 18 more
    </div>
  );
};
