// All dummy statistics centralized

export const DASHBOARD_STATS = {
  totalSessions: 14328,
  avgConversation: "3m 42s",
  successRate: 94.7,
  throughput: 847,
  activeAgents: 12,
  topAgent: { name: "Priya - Real Estate", adherence: 97.2 },
};

export const CAMPAIGN_DATA = {
  name: "Diwali Outreach - Mumbai",
  contacts: 2400,
  completed: 1847,
  interested: 612,
  interestedPct: 33.1,
  callbacks: 284,
  notInterested: 741,
  noAnswer: 210,
};

export const CALL_HISTORY = [
  { lead: "+91 98XXX XXXXX", time: "2:34 PM", verdict: "Interested", summary: "Wants 3BHK site visit Saturday", score: 94, duration: "4:12" },
  { lead: "+91 87XXX XXXXX", time: "2:31 PM", verdict: "Callback", summary: "Asked to call after 6 PM", score: 88, duration: "1:47" },
  { lead: "+91 76XXX XXXXX", time: "2:28 PM", verdict: "Interested", summary: "Ready for EMI discussion", score: 91, duration: "3:58" },
  { lead: "+91 99XXX XXXXX", time: "2:25 PM", verdict: "Not Interested", summary: "Already purchased elsewhere", score: 82, duration: "0:54" },
  { lead: "+91 88XXX XXXXX", time: "2:22 PM", verdict: "Interested", summary: "Wants brochure on WhatsApp", score: 96, duration: "5:03" },
];

export const BUSINESS_KITS = {
  acquire: [
    { name: "Speed-to-Lead", metric: "< 30s response" },
    { name: "Site-Visit Sched.", metric: "3.4x site visits" },
    { name: "EMI Closer", metric: "2.1x conversion" },
    { name: "Referral Harvester", metric: "+40% referrals" },
  ],
  retain: [
    { name: "Churn Interceptor", metric: "29% save rate" },
    { name: "Renewal Reminder", metric: "+40% retention" },
    { name: "Service Retention", metric: "+37% bookings" },
    { name: "Parent Whisperer", metric: "2x enrollment" },
  ],
  collect: [
    { name: "Collections CFO", metric: "+27% recovered" },
    { name: "Fee Reminder", metric: "+23% collection" },
    { name: "Payment Nudge", metric: "+38% recovery" },
    { name: "Promise-to-Pay", metric: "+45% fulfillment" },
  ],
  operate: [
    { name: "3 AM Dispatcher", metric: "0% missed rides" },
    { name: "ETA Truth Machine", metric: "-47% escalations" },
    { name: "KYC Finisher", metric: "+32% completion" },
    { name: "Clinic Front Desk", metric: "+44% consults" },
  ],
};

export const PLATFORM_STATS = {
  concurrentCalls: "10,000+",
  languages: "24+",
  latency: "< 200ms",
  sipProviders: 26,
  businessKits: 20,
  uptime: "99.97%",
  callsProcessed: "2.3M+",
};

export const SIP_PROVIDERS = [
  "Twilio", "Plivo", "Vobiz", "Exotel",
  "Knowlarity", "Ozonetel", "Tata Comm", "Airtel IQ",
];

export const INTEGRATIONS = {
  crm: ["HubSpot", "Salesforce", "Zoho", "Google Sheets", "Notion"],
  payment: ["Stripe", "Razorpay", "Chargebee"],
  comms: ["WhatsApp", "SMS", "Slack", "Email"],
};

export const TRANSCRIPT_LINES = [
  { speaker: "AGENT", text: "Namaste ji, main Priya bol rahi hoon" },
  { speaker: "AGENT", text: "Skyline Properties se. Aapne 3BHK" },
  { speaker: "AGENT", text: "ke baare mein enquiry ki thi..." },
  { speaker: "LEAD", text: "Haan, tell me the price." },
  { speaker: "AGENT", text: "Sure, the starting price is 85 lakhs." },
  { speaker: "AGENT", text: "Kya aap site visit ke liye available" },
  { speaker: "AGENT", text: "hain is weekend?" },
];

export const CALL_DETAIL = {
  sentiment: "Positive",
  verdict: "Interested",
  talkRatio: "43 : 57",
  quality: 94,
  duration: "4m 12s",
};
