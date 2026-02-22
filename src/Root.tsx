import { Composition, Folder } from "remotion";
import { MonadeLaunchVideo } from "./Video";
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
import { FPS, WIDTH, HEIGHT, TOTAL_FRAMES, SCENES } from "./styles/tokens";

export const RemotionRoot: React.FC = () => {
  return (
    <>
      {/* Full video */}
      <Composition
        id="MonadeLaunchVideo"
        component={MonadeLaunchVideo}
        durationInFrames={TOTAL_FRAMES}
        fps={FPS}
        width={WIDTH}
        height={HEIGHT}
      />

      {/* Individual scenes for preview/iteration */}
      <Folder name="Scenes">
        <Composition
          id="S01-Hook"
          component={S01_Hook}
          durationInFrames={SCENES.S01_Hook.duration * FPS}
          fps={FPS}
          width={WIDTH}
          height={HEIGHT}
        />
        <Composition
          id="S02-Dashboard"
          component={S02_Dashboard}
          durationInFrames={SCENES.S02_Dashboard.duration * FPS}
          fps={FPS}
          width={WIDTH}
          height={HEIGHT}
        />
        <Composition
          id="S03-Setup"
          component={S03_Setup}
          durationInFrames={SCENES.S03_Setup.duration * FPS}
          fps={FPS}
          width={WIDTH}
          height={HEIGHT}
        />
        <Composition
          id="S04-Language"
          component={S04_Language}
          durationInFrames={SCENES.S04_Language.duration * FPS}
          fps={FPS}
          width={WIDTH}
          height={HEIGHT}
        />
        <Composition
          id="S05-OpenClaw"
          component={S05_OpenClaw}
          durationInFrames={SCENES.S05_OpenClaw.duration * FPS}
          fps={FPS}
          width={WIDTH}
          height={HEIGHT}
        />
        <Composition
          id="S06-Campaigns"
          component={S06_Campaigns}
          durationInFrames={SCENES.S06_Campaigns.duration * FPS}
          fps={FPS}
          width={WIDTH}
          height={HEIGHT}
        />
        <Composition
          id="S07-Transcripts"
          component={S07_Transcripts}
          durationInFrames={SCENES.S07_Transcripts.duration * FPS}
          fps={FPS}
          width={WIDTH}
          height={HEIGHT}
        />
        <Composition
          id="S08-SipProviders"
          component={S08_SipProviders}
          durationInFrames={SCENES.S08_SipProviders.duration * FPS}
          fps={FPS}
          width={WIDTH}
          height={HEIGHT}
        />
        <Composition
          id="S09-Pricing"
          component={S09_Pricing}
          durationInFrames={SCENES.S09_Pricing.duration * FPS}
          fps={FPS}
          width={WIDTH}
          height={HEIGHT}
        />
        <Composition
          id="S10-Close"
          component={S10_Close}
          durationInFrames={SCENES.S10_Close.duration * FPS}
          fps={FPS}
          width={WIDTH}
          height={HEIGHT}
        />
      </Folder>
    </>
  );
};
