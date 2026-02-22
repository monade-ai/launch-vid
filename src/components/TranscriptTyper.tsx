import { interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { COLORS, FONTS } from "../styles/tokens";

type TranscriptLine = {
  speaker: string;
  text: string;
};

type TranscriptTyperProps = {
  lines: TranscriptLine[];
  charsPerSecond?: number;
  delay?: number;
};

export const TranscriptTyper: React.FC<TranscriptTyperProps> = ({
  lines,
  charsPerSecond = 30,
  delay = 0,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const elapsed = Math.max(0, frame - delay);
  const framesPerChar = fps / charsPerSecond;

  // Calculate total characters typed so far
  let totalChars = Math.floor(elapsed / framesPerChar);

  return (
    <div
      style={{
        fontFamily: FONTS.jetbrains,
        fontSize: 26,
        lineHeight: 1.8,
        padding: "40px 80px",
        width: "100%",
      }}
    >
      {lines.map((line, i) => {
        const lineLength = line.text.length;
        if (totalChars <= 0) return null;

        const charsToShow = Math.min(totalChars, lineLength);
        totalChars -= lineLength;

        // Add spacing between different speakers
        const prevLine = i > 0 ? lines[i - 1] : null;
        const newSpeaker = !prevLine || prevLine.speaker !== line.speaker;

        return (
          <div
            key={i}
            style={{
              display: "flex",
              gap: 24,
              marginTop: newSpeaker ? 28 : 4,
            }}
          >
            {newSpeaker && (
              <span
                style={{
                  color: COLORS.gray,
                  fontWeight: 500,
                  minWidth: 80,
                  fontSize: 20,
                  letterSpacing: 2,
                }}
              >
                {line.speaker}
              </span>
            )}
            {!newSpeaker && <span style={{ minWidth: 80 }} />}
            <span style={{ color: COLORS.white }}>
              {line.text.slice(0, charsToShow)}
              {charsToShow < lineLength && (
                <span
                  style={{
                    opacity: Math.sin(elapsed * 0.15) > 0 ? 1 : 0,
                    color: COLORS.lemon,
                  }}
                >
                  ▎
                </span>
              )}
            </span>
          </div>
        );
      })}
    </div>
  );
};
