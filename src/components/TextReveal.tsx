import { AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig, Series } from "remotion";
import { COLORS, FONTS } from "../styles/tokens";

type Phrase = {
  text: string;
  fontSize?: number;
  fontWeight?: number;
  color?: string;
  fontFamily?: string;
  holdDuration?: number; // seconds to hold this phrase
};

type TextRevealProps = {
  phrases: Phrase[];
  defaultFontSize?: number;
  defaultColor?: string;
  defaultFontFamily?: string;
  defaultHold?: number; // default seconds per phrase
  fadeInFrames?: number;
  fadeOutFrames?: number;
  yOffset?: number;
};

/**
 * Shows ONE phrase at a time, dead center.
 * Fade in → hold → fade out, sequenced via <Series>.
 */
export const TextReveal: React.FC<TextRevealProps> = ({
  phrases,
  defaultFontSize = 52,
  defaultColor = COLORS.white,
  defaultFontFamily = FONTS.inter,
  defaultHold = 1.5,
  fadeInFrames = 12,
  fadeOutFrames = 8,
  yOffset = 8,
}) => {
  const { fps } = useVideoConfig();

  return (
    <AbsoluteFill>
      <Series>
        {phrases.map((phrase, i) => {
          const holdFrames = Math.round((phrase.holdDuration ?? defaultHold) * fps);
          const totalFrames = fadeInFrames + holdFrames + fadeOutFrames;

          return (
            <Series.Sequence key={i} durationInFrames={totalFrames}>
              <RevealPhrase
                text={phrase.text}
                fontSize={phrase.fontSize ?? defaultFontSize}
                fontWeight={phrase.fontWeight ?? 700}
                color={phrase.color ?? defaultColor}
                fontFamily={phrase.fontFamily ?? defaultFontFamily}
                fadeInFrames={fadeInFrames}
                fadeOutFrames={fadeOutFrames}
                holdFrames={holdFrames}
                yOffset={yOffset}
              />
            </Series.Sequence>
          );
        })}
      </Series>
    </AbsoluteFill>
  );
};

const RevealPhrase: React.FC<{
  text: string;
  fontSize: number;
  fontWeight: number;
  color: string;
  fontFamily: string;
  fadeInFrames: number;
  fadeOutFrames: number;
  holdFrames: number;
  yOffset: number;
}> = ({
  text,
  fontSize,
  fontWeight,
  color,
  fontFamily,
  fadeInFrames,
  fadeOutFrames,
  holdFrames,
  yOffset,
}) => {
  const frame = useCurrentFrame();
  const totalFrames = fadeInFrames + holdFrames + fadeOutFrames;

  // Fade in: 0 → fadeInFrames
  // Hold: fadeInFrames → fadeInFrames + holdFrames
  // Fade out: fadeInFrames + holdFrames → totalFrames
  const opacity = interpolate(
    frame,
    [0, fadeInFrames, fadeInFrames + holdFrames, totalFrames],
    [0, 1, 1, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  const translateY = interpolate(
    frame,
    [0, fadeInFrames],
    [yOffset, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  return (
    <AbsoluteFill
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <div
        style={{
          fontFamily,
          fontSize,
          fontWeight,
          color,
          opacity,
          transform: `translateY(${translateY}px)`,
          textAlign: "center",
          lineHeight: 1.2,
          maxWidth: "80%",
        }}
      >
        {text}
      </div>
    </AbsoluteFill>
  );
};
