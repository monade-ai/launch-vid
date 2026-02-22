import { AbsoluteFill, Sequence, useCurrentFrame, useVideoConfig, spring, interpolate } from "remotion";
import { COLORS, FONTS } from "../styles/tokens";
import { TextSnap } from "../components/TextSnap";
import { VisualBg } from "../components/VisualBg";
import { CALL_HISTORY, CALL_DETAIL } from "../data/stats";
import { SPRING_SNAP } from "../lib/animations";

// BEAT 7: TRANSCRIPT INTELLIGENCE (44s - 50s)
// Frame 16: Call History table (0 - 3s) — keep, it's decent
// Frame 17: Call detail panel (3 - 6s) — add rings bg, simpler layout

const VERDICT_COLORS: Record<string, string> = {
  Interested: COLORS.interested,
  Callback: COLORS.callback,
  "Not Interested": COLORS.notInterested,
};

export const S07_Transcripts: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  return (
    <AbsoluteFill>
      {/* Frame 16: Call History table (0 - 3s) */}
      <Sequence durationInFrames={3 * fps} premountFor={fps}>
        <AbsoluteFill
          style={{
            backgroundColor: COLORS.white,
            padding: "60px 80px",
            display: "flex",
            flexDirection: "column",
          }}
        >
          <TextSnap
            text="EVERY CALL. TRANSCRIBED. ANALYZED. SCORED."
            fontSize={18}
            fontWeight={700}
            color={COLORS.grayDark}
            uppercase
            letterSpacing={4}
            align="left"
            delay={0}
          />

          {/* Table */}
          <div
            style={{
              marginTop: 40,
              borderRadius: 12,
              overflow: "hidden",
              border: "1px solid #E5E7EB",
            }}
          >
            {/* Header */}
            <div
              style={{
                display: "flex",
                padding: "14px 24px",
                backgroundColor: "#F9FAFB",
                borderBottom: "1px solid #E5E7EB",
              }}
            >
              {["Lead", "Time", "Verdict", "Summary", "Score", "Duration"].map((h) => (
                <div
                  key={h}
                  style={{
                    flex: h === "Summary" ? 2 : 1,
                    fontFamily: FONTS.inter,
                    fontSize: 12,
                    fontWeight: 600,
                    color: COLORS.grayDark,
                    textTransform: "uppercase",
                    letterSpacing: 1,
                  }}
                >
                  {h}
                </div>
              ))}
            </div>

            {/* Rows */}
            {CALL_HISTORY.map((call, i) => {
              const rowProgress = spring({
                frame: frame - Math.round(0.3 * fps) - i * 5,
                fps,
                config: SPRING_SNAP,
              });
              const rowOpacity = interpolate(rowProgress, [0, 1], [0, 1], {
                extrapolateRight: "clamp",
              });

              return (
                <div
                  key={i}
                  style={{
                    display: "flex",
                    padding: "16px 24px",
                    borderBottom: i < CALL_HISTORY.length - 1 ? "1px solid #F3F4F6" : "none",
                    alignItems: "center",
                    opacity: rowOpacity,
                    backgroundColor: i === 0 ? "#FFFBEB" : "transparent",
                  }}
                >
                  <div style={{ flex: 1, fontFamily: FONTS.jetbrains, fontSize: 14, color: COLORS.black }}>
                    {call.lead}
                  </div>
                  <div style={{ flex: 1, fontFamily: FONTS.inter, fontSize: 14, color: COLORS.grayDark }}>
                    {call.time}
                  </div>
                  <div style={{ flex: 1, display: "flex", alignItems: "center", gap: 8 }}>
                    <div
                      style={{
                        width: 8,
                        height: 8,
                        borderRadius: "50%",
                        backgroundColor: VERDICT_COLORS[call.verdict] || COLORS.gray,
                      }}
                    />
                    <span
                      style={{
                        fontFamily: FONTS.inter,
                        fontSize: 14,
                        fontWeight: 500,
                        color: VERDICT_COLORS[call.verdict] || COLORS.grayDark,
                      }}
                    >
                      {call.verdict}
                    </span>
                  </div>
                  <div style={{ flex: 2, fontFamily: FONTS.inter, fontSize: 14, color: COLORS.grayDark }}>
                    {call.summary}
                  </div>
                  <div style={{ flex: 1 }}>
                    <span
                      style={{
                        fontFamily: FONTS.jetbrains,
                        fontSize: 16,
                        fontWeight: 700,
                        color: call.score >= 90 ? COLORS.interested : COLORS.black,
                      }}
                    >
                      {call.score}
                    </span>
                  </div>
                  <div style={{ flex: 1, fontFamily: FONTS.jetbrains, fontSize: 14, color: COLORS.grayDark }}>
                    {call.duration}
                  </div>
                </div>
              );
            })}
          </div>
        </AbsoluteFill>
      </Sequence>

      {/* Frame 17: Call detail panel (3 - 6s) — with rings bg */}
      <Sequence from={3 * fps} durationInFrames={3 * fps} premountFor={fps}>
        <AbsoluteFill
          style={{
            backgroundColor: COLORS.white,
            display: "flex",
            padding: "60px 80px",
            gap: 48,
          }}
        >
          <VisualBg variant="rings" opacity={0.25} />

          {/* Left: Transcript excerpt */}
          <div
            style={{
              flex: 1.5,
              padding: 32,
              backgroundColor: "rgba(249, 250, 251, 0.9)",
              borderRadius: 12,
              border: "1px solid #E5E7EB",
              position: "relative",
              zIndex: 1,
            }}
          >
            <div
              style={{
                fontFamily: FONTS.inter,
                fontSize: 14,
                fontWeight: 600,
                color: COLORS.grayDark,
                textTransform: "uppercase",
                letterSpacing: 2,
                marginBottom: 24,
              }}
            >
              Transcript
            </div>
            <div style={{ fontFamily: FONTS.jetbrains, fontSize: 15, lineHeight: 2, color: COLORS.black }}>
              <div><span style={{ color: COLORS.gray }}>AGENT</span>  Namaste ji, main Priya bol rahi hoon</div>
              <div style={{ paddingLeft: 70 }}>Skyline Properties se...</div>
              <div style={{ marginTop: 12 }}><span style={{ color: COLORS.gray }}>LEAD</span>   Haan, tell me the price.</div>
              <div style={{ marginTop: 12 }}><span style={{ color: COLORS.gray }}>AGENT</span>  Sure, the starting price is 85 lakhs.</div>
            </div>
          </div>

          {/* Right: Analytics */}
          <div
            style={{
              flex: 1,
              display: "flex",
              flexDirection: "column",
              gap: 20,
              position: "relative",
              zIndex: 1,
            }}
          >
            {Object.entries(CALL_DETAIL).map(([key, value], i) => {
              const itemProgress = spring({
                frame: frame - Math.round(0.3 * fps) - i * 6,
                fps,
                config: SPRING_SNAP,
              });

              return (
                <div
                  key={key}
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    padding: "18px 24px",
                    backgroundColor: "rgba(249, 250, 251, 0.9)",
                    borderRadius: 10,
                    border: "1px solid #E5E7EB",
                    opacity: interpolate(itemProgress, [0, 1], [0, 1], {
                      extrapolateRight: "clamp",
                    }),
                  }}
                >
                  <span
                    style={{
                      fontFamily: FONTS.inter,
                      fontSize: 15,
                      fontWeight: 500,
                      color: COLORS.grayDark,
                    }}
                  >
                    {key.replace(/([A-Z])/g, " $1").trim()}
                  </span>
                  <span
                    style={{
                      fontFamily: FONTS.jetbrains,
                      fontSize: 18,
                      fontWeight: 700,
                      color: COLORS.black,
                    }}
                  >
                    {typeof value === "number" ? `${value} / 100` : String(value)}
                  </span>
                </div>
              );
            })}
          </div>
        </AbsoluteFill>
      </Sequence>
    </AbsoluteFill>
  );
};
