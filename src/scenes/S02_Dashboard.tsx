import {
  AbsoluteFill,
  Sequence,
  useCurrentFrame,
  useVideoConfig,
  spring,
  interpolate,
} from "remotion";
import { COLORS, FONTS } from "../styles/tokens";
import { CountUp } from "../components/CountUp";
import { PaperCard } from "../components/PaperCard";
import { DASHBOARD_STATS } from "../data/stats";

// BEAT 2: THE PRODUCT (5s - 9s)
// Real dashboard UI. Sidebar, Header, KPI Cards, Line Chart.
// Style: Clean, paper-like, light mode.

export const S02_Dashboard: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Stagger delays
  const SIDEBAR_DELAY = 0;
  const HEADER_DELAY = 5;
  const CARDS_DELAY = 10;
  const CHART_DELAY = 15;

  return (
    <AbsoluteFill style={{ backgroundColor: "#F3F4F6" }}>
      
      {/* LAYOUT CONTAINER */}
      <div
        style={{
          display: "flex",
          width: "100%",
          height: "100%",
          padding: 32,
          gap: 32,
          boxSizing: "border-box",
        }}
      >
        {/* SIDEBAR */}
        <Sidebar delay={SIDEBAR_DELAY} />

        {/* MAIN CONTENT COLUMN */}
        <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: 32 }}>
          
          {/* HEADER */}
          <Header delay={HEADER_DELAY} />

          {/* DASHBOARD GRID */}
          <div style={{ display: "flex", flexDirection: "column", gap: 32, flex: 1 }}>
            
            {/* ROW 1: KPI CARDS */}
            <div style={{ display: "flex", gap: 32, height: 220 }}>
              <KpiCard
                label="Total Sessions"
                value={DASHBOARD_STATS.totalSessions}
                suffix=""
                delay={CARDS_DELAY}
                trend="+12%"
              />
              <KpiCard
                label="Success Rate"
                value={DASHBOARD_STATS.successRate}
                suffix="%"
                decimals={1}
                delay={CARDS_DELAY + 4}
                trend="+0.8%"
                trendColor={COLORS.collect}
              />
              <KpiCard
                label="Throughput / Hr"
                value={847}
                suffix=""
                delay={CARDS_DELAY + 8}
                trend="On Target"
                trendColor={COLORS.gray}
              />
            </div>

            {/* ROW 2: CHART + LIST */}
            <div style={{ display: "flex", gap: 32, flex: 1, minHeight: 0 }}>
              
              {/* LINE CHART (Spans 2/3) */}
              <PaperCard
                style={{ flex: 2, padding: 32, display: "flex", flexDirection: "column" }}
                delay={CHART_DELAY}
              >
                <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 32 }}>
                  <div style={{ fontFamily: FONTS.inter, fontSize: 18, fontWeight: 600, color: COLORS.black }}>
                    Conversation Volume
                  </div>
                  <div style={{ display: "flex", gap: 12 }}>
                    {["1H", "24H", "7D", "30D"].map((t, i) => (
                      <span key={t} style={{ 
                        fontFamily: FONTS.inter, 
                        fontSize: 14, 
                        fontWeight: 500, 
                        color: i === 2 ? COLORS.black : COLORS.gray,
                        backgroundColor: i === 2 ? "#F3F4F6" : "transparent",
                        padding: "4px 12px",
                        borderRadius: 6
                      }}>{t}</span>
                    ))}
                  </div>
                </div>
                
                {/* Chart Area */}
                <div style={{ flex: 1, position: "relative" }}>
                   <LineChart />
                </div>
              </PaperCard>

              {/* ACTIVE AGENTS (Spans 1/3) */}
              <PaperCard
                style={{ flex: 1, padding: 32, display: "flex", flexDirection: "column" }}
                delay={CHART_DELAY + 5}
              >
                 <div style={{ fontFamily: FONTS.inter, fontSize: 18, fontWeight: 600, color: COLORS.black, marginBottom: 24 }}>
                    Active Agents
                  </div>
                  <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
                    <AgentRow name="Priya - Real Estate" status="Active" time="4m 12s" />
                    <AgentRow name="Rahul - Collections" status="Active" time="2m 04s" />
                    <AgentRow name="Support Bot V2" status="Training" time="-" color={COLORS.operate} />
                    <AgentRow name="Sales Qualifier" status="Active" time="1m 30s" />
                  </div>
              </PaperCard>

            </div>

          </div>
        </div>
      </div>

      {/* FOOTER LABEL */}
      <Sequence from={20}>
        <div style={{
          position: "absolute",
          bottom: 40,
          left: 40,
          backgroundColor: COLORS.black,
          padding: "8px 16px",
          borderRadius: 8,
          color: COLORS.white,
          fontFamily: FONTS.jetbrains,
          fontSize: 14,
          fontWeight: 700,
          boxShadow: "0 4px 12px rgba(0,0,0,0.2)"
        }}>
          THE DASHBOARD
        </div>
      </Sequence>
      
    </AbsoluteFill>
  );
};

// --- SUBCOMPONENTS ---

const Sidebar: React.FC<{ delay: number }> = ({ delay }) => {
  return (
    <PaperCard
      width={100}
      height="100%"
      delay={delay}
      style={{ display: "flex", flexDirection: "column", alignItems: "center", padding: "40px 0" }}
    >
      {/* Logo Placeholder */}
      <div style={{ width: 48, height: 48, backgroundColor: COLORS.lemon, borderRadius: 12, marginBottom: 60 }} />
      
      {/* Nav Icons */}
      <div style={{ display: "flex", flexDirection: "column", gap: 32 }}>
        {[0, 1, 2, 3].map((i) => (
          <div key={i} style={{ 
            width: 40, 
            height: 40, 
            borderRadius: 10, 
            backgroundColor: i === 0 ? COLORS.black : "#F3F4F6",
            opacity: i === 0 ? 1 : 0.6
          }} />
        ))}
      </div>
    </PaperCard>
  );
};

const Header: React.FC<{ delay: number }> = ({ delay }) => {
  return (
    <PaperCard height={80} delay={delay} style={{ display: "flex", alignItems: "center", padding: "0 32px" }}>
      <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
        <span style={{ fontFamily: FONTS.inter, fontSize: 16, fontWeight: 500, color: COLORS.gray }}>Dashboard</span>
        <span style={{ color: COLORS.gray }}>/</span>
        <span style={{ fontFamily: FONTS.inter, fontSize: 16, fontWeight: 600, color: COLORS.black }}>Overview</span>
      </div>
      <div style={{ flex: 1 }} />
      <div style={{ width: 40, height: 40, borderRadius: 20, backgroundColor: "#F3F4F6" }} />
    </PaperCard>
  );
};

const KpiCard: React.FC<{
  label: string;
  value: number;
  suffix: string;
  decimals?: number;
  delay: number;
  trend: string;
  trendColor?: string;
}> = ({ label, value, suffix, decimals = 0, delay, trend, trendColor = COLORS.interested }) => {
  return (
    <PaperCard style={{ flex: 1, padding: 32, display: "flex", flexDirection: "column", justifyContent: "space-between" }} delay={delay}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
        <div style={{ fontFamily: FONTS.inter, fontSize: 14, fontWeight: 600, color: COLORS.gray, textTransform: "uppercase", letterSpacing: 1 }}>
          {label}
        </div>
        <div style={{ 
          fontFamily: FONTS.inter, 
          fontSize: 12, 
          fontWeight: 600, 
          color: trendColor,
          backgroundColor: `${trendColor}15`,
          padding: "4px 8px",
          borderRadius: 4
        }}>
          {trend}
        </div>
      </div>
      <CountUp
        to={value}
        suffix={suffix}
        decimals={decimals}
        fontSize={56}
        color={COLORS.black}
        delay={delay + 10}
      />
    </PaperCard>
  );
};

const AgentRow: React.FC<{ name: string; status: string; time: string; color?: string }> = ({ name, status, time, color = COLORS.interested }) => (
  <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
    <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
      <div style={{ width: 32, height: 32, borderRadius: 16, backgroundColor: "#F3F4F6" }} />
      <div style={{ display: "flex", flexDirection: "column" }}>
        <span style={{ fontFamily: FONTS.inter, fontSize: 14, fontWeight: 600, color: COLORS.black }}>{name}</span>
        <span style={{ fontFamily: FONTS.inter, fontSize: 12, color: COLORS.gray }}>{status}</span>
      </div>
    </div>
    <div style={{ fontFamily: FONTS.jetbrains, fontSize: 14, color: COLORS.black }}>{time}</div>
  </div>
);

const LineChart: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  
  // Simple path for demonstration
  const points = [
    [0, 80], [100, 60], [200, 90], [300, 40], [400, 50], [500, 20], [600, 30], [700, 10], [800, 45]
  ];
  const d = `M ${points.map(p => `${p[0]},${p[1]}`).join(" L ")}`;
  const length = 1000; // approx
  
  const draw = spring({
    frame: frame - 20,
    fps,
    config: { damping: 100, stiffness: 50 } // slow draw
  });
  
  const strokeDashoffset = interpolate(draw, [0, 1], [length, 0]);
  
  return (
    <svg width="100%" height="100%" viewBox="0 0 800 120" preserveAspectRatio="none">
      {/* Grid lines */}
      <line x1="0" y1="30" x2="800" y2="30" stroke="#F3F4F6" strokeWidth="2" />
      <line x1="0" y1="60" x2="800" y2="60" stroke="#F3F4F6" strokeWidth="2" />
      <line x1="0" y1="90" x2="800" y2="90" stroke="#F3F4F6" strokeWidth="2" />
      
      {/* Chart Line */}
      <path
        d={d}
        fill="none"
        stroke={COLORS.lemon}
        strokeWidth="4"
        strokeDasharray={length}
        strokeDashoffset={strokeDashoffset}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      
      {/* Area fill (optional, simplified) */}
      <path
        d={`${d} L 800,120 L 0,120 Z`}
        fill={`${COLORS.lemon}15`}
        stroke="none"
        opacity={interpolate(draw, [0, 1], [0, 1])}
      />
    </svg>
  );
};
