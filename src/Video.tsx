import { AbsoluteFill, Sequence, useVideoConfig } from "remotion";
import { loadFont as loadInter } from "@remotion/google-fonts/Inter";
import { loadFont as loadJetBrains } from "@remotion/google-fonts/JetBrainsMono";

import { S01_Hook } from "./scenes/S01_Hook";
import { S02_Dashboard } from "./scenes/S02_Dashboard";
import { S03_Setup } from "./scenes/S03_Setup";
import { S04_Language } from "./scenes/S04_Language";
import { S05_OpenClaw } from "./scenes/S05_OpenClaw";
import { S06_Campaigns } from "./scenes/S06_Campaigns";
import { S07_Transcripts } from "./scenes/S07_Transcripts";
import { S08_SipProviders } from "./scenes/S08_SipProviders";
import { S09_Pricing } from "./scenes/S09_Pricing";
import { S10_Close } from "./scenes/S10_Close";
import { SCENES } from "./styles/tokens";

// Load fonts globally
loadInter("normal", { weights: ["400", "500", "600", "700"], subsets: ["latin"] });
loadJetBrains("normal", { weights: ["400", "700"], subsets: ["latin"] });

export const MonadeLaunchVideo: React.FC = () => {
  const { fps } = useVideoConfig();

  const scenes = [
    { key: "S01_Hook", Component: S01_Hook, ...SCENES.S01_Hook },
    { key: "S02_Dashboard", Component: S02_Dashboard, ...SCENES.S02_Dashboard },
    { key: "S03_Setup", Component: S03_Setup, ...SCENES.S03_Setup },
    { key: "S04_Language", Component: S04_Language, ...SCENES.S04_Language },
    { key: "S05_OpenClaw", Component: S05_OpenClaw, ...SCENES.S05_OpenClaw },
    { key: "S06_Campaigns", Component: S06_Campaigns, ...SCENES.S06_Campaigns },
    { key: "S07_Transcripts", Component: S07_Transcripts, ...SCENES.S07_Transcripts },
    { key: "S08_SipProviders", Component: S08_SipProviders, ...SCENES.S08_SipProviders },
    { key: "S09_Pricing", Component: S09_Pricing, ...SCENES.S09_Pricing },
    { key: "S10_Close", Component: S10_Close, ...SCENES.S10_Close },
  ];

  return (
    <AbsoluteFill style={{ backgroundColor: "#0A0A0A" }}>
      {scenes.map(({ key, Component, from, duration }) => (
        <Sequence
          key={key}
          from={from * fps}
          durationInFrames={duration * fps}
          premountFor={fps}
        >
          <Component />
        </Sequence>
      ))}
    </AbsoluteFill>
  );
};
