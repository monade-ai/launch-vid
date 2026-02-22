import { AbsoluteFill, Sequence, useVideoConfig } from "remotion";
import { COLORS } from "../styles/tokens";
import { TextReveal } from "../components/TextReveal";
import { VisualBg } from "../components/VisualBg";
import { TranscriptTyper } from "../components/TranscriptTyper";
import { TRANSCRIPT_LINES } from "../data/stats";

// BEAT 4: LANGUAGE - THE DIFFERENTIATOR (17s - 27s)
// 0-2s: "Your agent speaks" alone, center, white bg.
// 2-4s: "Hindi. English. Hinglish." alone, larger, bold.
// 4-5s: "And switches mid-sentence." alone, orange.
// 5-10s: Transcript typing on dark + rings bg.

export const S04_Language: React.FC = () => {
  const { fps } = useVideoConfig();

  return (
    <AbsoluteFill>
      {/* Sequential language reveals (0 - 5s) */}
      <Sequence durationInFrames={5 * fps} premountFor={fps}>
        <AbsoluteFill style={{ backgroundColor: COLORS.white }}>
          <TextReveal
            phrases={[
              {
                text: "Your agent speaks",
                fontSize: 44,
                fontWeight: 500,
                color: COLORS.grayDark,
                holdDuration: 1.2,
              },
              {
                text: "Hindi. English. Hinglish.",
                fontSize: 72,
                fontWeight: 700,
                color: COLORS.black,
                holdDuration: 1.2,
              },
              {
                text: "And switches mid-sentence.",
                fontSize: 56,
                fontWeight: 700,
                color: COLORS.orange,
                holdDuration: 0.8,
              },
            ]}
            defaultColor={COLORS.black}
            fadeInFrames={12}
            fadeOutFrames={8}
          />
        </AbsoluteFill>
      </Sequence>

      {/* Transcript typing (5s - 10s) */}
      <Sequence from={5 * fps} durationInFrames={5 * fps} premountFor={fps}>
        <AbsoluteFill
          style={{
            backgroundColor: COLORS.black,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <VisualBg variant="rings" opacity={0.3} />
          <div style={{ width: 900, padding: "40px 0", position: "relative", zIndex: 1 }}>
            <TranscriptTyper
              lines={TRANSCRIPT_LINES}
              charsPerSecond={25}
              delay={Math.round(0.3 * fps)}
            />
          </div>
        </AbsoluteFill>
      </Sequence>
    </AbsoluteFill>
  );
};
