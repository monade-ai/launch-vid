// Design tokens matching storyboard creative direction

export const COLORS = {
  white: "#FFFFFF",
  black: "#0A0A0A",
  lemon: "#facc15",
  orange: "#FF4D00",
  gray: "#9CA3AF",
  grayLight: "#E5E7EB",
  grayDark: "#374151",

  // Business Kit categories
  acquire: "#D94126",
  retain: "#0EA5E9",
  collect: "#10B981",
  operate: "#F59E0B",

  // Verdict colors
  interested: "#22C55E",
  callback: "#EAB308",
  notInterested: "#EF4444",
} as const;

export const FONTS = {
  inter: "Inter",
  jetbrains: "JetBrains Mono",
} as const;

export const FONT_SIZES = {
  headline: 72,
  headlineLg: 80,
  subheadline: 48,
  body: 32,
  label: 24,
  labelSm: 20,
  metric: 120,
  metricSm: 64,
} as const;

export const FPS = 60;
export const WIDTH = 1920;
export const HEIGHT = 1080;
export const DURATION_SECONDS = 72;
export const TOTAL_FRAMES = FPS * DURATION_SECONDS; // 4320

// Scene timing (in seconds)
export const SCENES = {
  S01_Hook: { from: 0, duration: 5 },
  S02_Dashboard: { from: 5, duration: 4 },
  S03_Setup: { from: 9, duration: 8 },
  S04_Language: { from: 17, duration: 10 },
  S05_OpenClaw: { from: 27, duration: 12 },
  S06_Campaigns: { from: 39, duration: 5 },
  S07_Transcripts: { from: 44, duration: 6 },
  S08_SipProviders: { from: 50, duration: 4 },
  S09_Pricing: { from: 54, duration: 6 },
  S10_Close: { from: 60, duration: 12 },
} as const;
