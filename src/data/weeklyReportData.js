// ─── Weekly Report Data ──────────────────────────────────────────────────────
// Current week + 4 historical weeks of report data.
// Pulls from CEO Dashboard, Sales Pipeline, Client Success, Marketing,
// Scorecards, and Founder Ejection data.

// ── Week definitions ─────────────────────────────────────────────────────────
export const weeks = [
  { id: "w-2026-09", start: "2026-02-24", end: "2026-03-01", label: "Feb 24 – Mar 1" },
  { id: "w-2026-10", start: "2026-03-02", end: "2026-03-08", label: "Mar 2 – Mar 8" },
  { id: "w-2026-11", start: "2026-03-09", end: "2026-03-15", label: "Mar 9 – Mar 15" },
  { id: "w-2026-12", start: "2026-03-16", end: "2026-03-22", label: "Mar 16 – Mar 22" },
  { id: "w-2026-13", start: "2026-03-23", end: "2026-03-29", label: "Mar 23 – Mar 29" },
];

// ── Helper: derive status verdict ────────────────────────────────────────────
function deriveVerdict(w) {
  const revBehind = w.revenue.mtd < w.revenue.targetLow * 0.85;
  const revSlightlyBehind = w.revenue.mtd < w.revenue.targetLow;
  const criticalClients = w.clients.redCount >= 5;
  const teamOffTarget = w.team.members.filter(m => m.status === "red").length;
  const teamNeedAttention = w.team.members.filter(m => m.status !== "green").length;

  if (revBehind || criticalClients || teamOffTarget >= 3) return "red";
  if (revSlightlyBehind || teamNeedAttention >= 2) return "amber";
  return "green";
}

const VERDICTS = {
  green: "Strong week. Business running on track.",
  amber: "Attention needed. Review flagged items below.",
  red: "Critical week. Immediate action required.",
};

// ── Week 9 (Feb 24 – Mar 1) ─────────────────────────────────────────────────
const week9 = {
  weekId: "w-2026-09",
  generatedAt: "2026-03-03T08:00:00Z",
  revenue: {
    mtd: 62400,
    targetLow: 100000,
    targetHigh: 150000,
    weekRevenue: 18200,
    prevWeekRevenue: 16800,
    bySource: [
      { name: "Referrals", value: 9100, pct: 50 },
      { name: "Paid Ads", value: 5460, pct: 30 },
      { name: "Recurring", value: 3640, pct: 20 },
    ],
    attributionTracked: 45,
    q2Current: 0,
    q2TargetLow: 300000,
    q2TargetHigh: 450000,
    q2Projected: 290000,
  },
  pipeline: {
    newLeads: 11,
    booked: 8,
    showed: 3,
    closed: 2,
    closedDeals: [
      { client: "Rachel Torres / Apex Property Solutions", value: 11200, source: "Referral" },
      { client: "Kevin Park / Redwood Property Group", value: 7200, source: "Recurring" },
    ],
    referralDeals: [
      { source: "Tom Anderson", client: "Rachel Torres", value: 11200 },
    ],
    cpa: 340,
    cpaPrev: 360,
    cpaTarget: 200,
    showUpRate: 38,
    showUpPrev: 30,
    showUpTarget: 50,
    founderAssisted: 0,
    conversionRate: 25,
  },
  clients: {
    totalActive: 53,
    greenCount: 36,
    yellowCount: 12,
    redCount: 5,
    onboardingCount: 3,
    healthMovement: { improved: 2, declined: 1 },
    wentRed: ["Claudia Vega"],
    wentGreen: ["Northstar REI Group", "Sapphire REI Solutions"],
    completedOnboarding: ["David Chen / Summit Transfer Group"],
    inOnboarding: [
      { name: "Amanda Rivera / Coastal REI", daysElapsed: 2, stage: "Tech Setup" },
      { name: "Kevin Park / Redwood Property Group", daysElapsed: 1, stage: "Discovery" },
      { name: "Brian Lopez / Evergreen REI", daysElapsed: 3, stage: "Activation" },
    ],
    overdueOnboarding: [],
    churnRiskAccounts: ["Claudia Vega", "Barry Grant", "Iris Yamamoto", "Greg Mitchell", "Tanya Roberts"],
    redOver7Days: [],
    churnEvents: [],
    avgResponseTime: 29,
    pctWithin30s: 81,
    prevAvgResponseTime: 31,
    ticketsOpened: 8,
    ticketsResolved: 7,
    ticketsOpen: 4,
    ticketsOver48h: 1,
    founderEscalations: 1,
  },
  marketing: {
    totalSpend: 2100,
    weeklyBudget: 2500,
    metaSpend: 1365,
    youtubeSpend: 735,
    monthPacing: "behind",
    channels: [
      { name: "Meta Ads", spend: 1365, leads: 8, cpa: 273 },
      { name: "YouTube", spend: 735, leads: 3, cpa: 368 },
      { name: "Referrals", spend: 0, leads: 5, cpa: 0 },
    ],
    capiHealthy: true,
    capiMatchRate: 85,
    capiErrors: 0,
    attributionGap: 55,
    attributionPrev: 58,
    attributionOnTrack: false,
    topCampaign: { name: "REI Transfer — Lookalike 1%", cpa: 242 },
    worstCampaign: { name: "REI Transfer — Bumper Ads", cpa: 580 },
  },
  team: {
    onTrackCount: 2,
    totalCount: 5,
    members: [
      { name: "Nick", score: 65, prevScore: 58, status: "amber", topWin: "Closed 2 deals — $18.4K revenue", watch: "Show rate 38%, below 50% target", latestNote: null },
      { name: "Bria", score: 62, prevScore: 58, status: "amber", topWin: "Response time improving — down to 74s", watch: "2 founder escalations this week", latestNote: null },
      { name: "Kevin", score: 72, prevScore: 70, status: "amber", topWin: "CPA improving — $310 this week", watch: "CPA still above $200 target", latestNote: null },
      { name: "Christian", score: 82, prevScore: 80, status: "green", topWin: "Tech Setup averaging 1.6 days", watch: "3 ClickUp tasks overdue", latestNote: null },
      { name: "Read", score: 88, prevScore: 85, status: "green", topWin: "Full task audit completed", watch: "1 meeting transcript delayed 36h", latestNote: null },
    ],
    criticalFlags: [
      { name: "Nick", kpi: "Show-Up Rate", value: "38%", target: "50%" },
    ],
  },
  founderEjection: {
    score: 48,
    prevScore: 44,
    founderCloses: 0,
    founderEscalations: 1,
    ceoHireStep: "1 of 5 — Job description finalized",
    founderInvolvement: [],
    paceNote: "At current pace, full ejection is behind schedule for Q2.",
  },
};

// ── Week 10 (Mar 2 – Mar 8) ─────────────────────────────────────────────────
const week10 = {
  weekId: "w-2026-10",
  generatedAt: "2026-03-09T08:00:00Z",
  revenue: {
    mtd: 24800,
    targetLow: 100000,
    targetHigh: 150000,
    weekRevenue: 19400,
    prevWeekRevenue: 18200,
    bySource: [
      { name: "Referrals", value: 9700, pct: 50 },
      { name: "Paid Ads", value: 5820, pct: 30 },
      { name: "Recurring", value: 3880, pct: 20 },
    ],
    attributionTracked: 48,
    q2Current: 0,
    q2TargetLow: 300000,
    q2TargetHigh: 450000,
    q2Projected: 298000,
  },
  pipeline: {
    newLeads: 12,
    booked: 9,
    showed: 4,
    closed: 2,
    closedDeals: [
      { client: "Sarah Kim / Horizon REI Solutions", value: 7800, source: "Paid — Meta" },
      { client: "David Chen / Summit Transfer Group", value: 8200, source: "Referral" },
    ],
    referralDeals: [
      { source: "Lisa Chen", client: "David Chen", value: 8200 },
    ],
    cpa: 310,
    cpaPrev: 340,
    cpaTarget: 200,
    showUpRate: 33,
    showUpPrev: 38,
    showUpTarget: 50,
    founderAssisted: 1,
    conversionRate: 22,
  },
  clients: {
    totalActive: 55,
    greenCount: 37,
    yellowCount: 12,
    redCount: 6,
    onboardingCount: 3,
    healthMovement: { improved: 3, declined: 2 },
    wentRed: ["Iris Yamamoto", "Barry Grant"],
    wentGreen: ["Coastal REI Transfers"],
    completedOnboarding: ["Amanda Rivera / Coastal REI"],
    inOnboarding: [
      { name: "Marcus Johnson / Peak Property Transfers", daysElapsed: 2, stage: "Tech Setup" },
      { name: "Sarah Kim / Horizon REI", daysElapsed: 3, stage: "Activation" },
      { name: "James Wright / Liberty Transfer", daysElapsed: 1, stage: "Discovery" },
    ],
    overdueOnboarding: [],
    churnRiskAccounts: ["Claudia Vega", "Barry Grant", "Iris Yamamoto", "Greg Mitchell", "Tanya Roberts", "Leo Simmons"],
    redOver7Days: [],
    churnEvents: [],
    avgResponseTime: 27,
    pctWithin30s: 83,
    prevAvgResponseTime: 29,
    ticketsOpened: 9,
    ticketsResolved: 8,
    ticketsOpen: 5,
    ticketsOver48h: 1,
    founderEscalations: 1,
  },
  marketing: {
    totalSpend: 2250,
    weeklyBudget: 2500,
    metaSpend: 1463,
    youtubeSpend: 787,
    monthPacing: "on-track",
    channels: [
      { name: "Meta Ads", spend: 1463, leads: 9, cpa: 260 },
      { name: "YouTube", spend: 787, leads: 3, cpa: 394 },
      { name: "Referrals", spend: 0, leads: 6, cpa: 0 },
    ],
    capiHealthy: true,
    capiMatchRate: 86,
    capiErrors: 0,
    attributionGap: 52,
    attributionPrev: 55,
    attributionOnTrack: false,
    topCampaign: { name: "REI Transfer — Retargeting", cpa: 248 },
    worstCampaign: { name: "REI Transfer — Video Testimonial", cpa: 520 },
  },
  team: {
    onTrackCount: 2,
    totalCount: 5,
    members: [
      { name: "Nick", score: 68, prevScore: 65, status: "amber", topWin: "Closed 2 deals — $16K revenue", watch: "1 founder-assisted close this week", latestNote: "Good week on closes. The founder-assisted close with Keystone should not have happened." },
      { name: "Bria", score: 66, prevScore: 62, status: "amber", topWin: "Onboarding completions on track", watch: "1 founder escalation this week", latestNote: null },
      { name: "Kevin", score: 78, prevScore: 72, status: "amber", topWin: "CPA down to $300 — improving", watch: "YouTube ROI still poor", latestNote: null },
      { name: "Christian", score: 88, prevScore: 82, status: "green", topWin: "All automations healthy", watch: "2 ClickUp tasks overdue", latestNote: "Christian is becoming the most reliable operator on the team." },
      { name: "Read", score: 86, prevScore: 88, status: "green", topWin: "Transcription ingestion 100%", watch: "Slight dip in bookings accuracy", latestNote: null },
    ],
    criticalFlags: [
      { name: "Nick", kpi: "Founder-Assisted Closes", value: "1", target: "0" },
    ],
  },
  founderEjection: {
    score: 52,
    prevScore: 48,
    founderCloses: 1,
    founderEscalations: 1,
    ceoHireStep: "2 of 5 — Candidates in pipeline",
    founderInvolvement: ["Will assisted on 1 close this week — Keystone Transfer Partners"],
    paceNote: "At current pace, full ejection is behind schedule for Q2.",
  },
};

// ── Week 11 (Mar 9 – Mar 15) ────────────────────────────────────────────────
const week11 = {
  weekId: "w-2026-11",
  generatedAt: "2026-03-16T08:00:00Z",
  revenue: {
    mtd: 46200,
    targetLow: 100000,
    targetHigh: 150000,
    weekRevenue: 21400,
    prevWeekRevenue: 19400,
    bySource: [
      { name: "Referrals", value: 10700, pct: 50 },
      { name: "Paid Ads", value: 6420, pct: 30 },
      { name: "Recurring", value: 4280, pct: 20 },
    ],
    attributionTracked: 52,
    q2Current: 0,
    q2TargetLow: 300000,
    q2TargetHigh: 450000,
    q2Projected: 305000,
  },
  pipeline: {
    newLeads: 13,
    booked: 10,
    showed: 4,
    closed: 3,
    closedDeals: [
      { client: "Michelle Foster / Pinnacle Transfers", value: 9100, source: "Referral" },
      { client: "James Wright / Liberty Transfer Co", value: 6500, source: "Paid — Google" },
      { client: "Amanda Rivera / Coastal REI", value: 8800, source: "Referral" },
    ],
    referralDeals: [
      { source: "Lisa Chen", client: "Michelle Foster", value: 9100 },
      { source: "Mike Patterson", client: "Amanda Rivera", value: 8800 },
    ],
    cpa: 295,
    cpaPrev: 310,
    cpaTarget: 200,
    showUpRate: 33,
    showUpPrev: 33,
    showUpTarget: 50,
    founderAssisted: 0,
    conversionRate: 30,
  },
  clients: {
    totalActive: 56,
    greenCount: 37,
    yellowCount: 13,
    redCount: 6,
    onboardingCount: 4,
    healthMovement: { improved: 2, declined: 1 },
    wentRed: ["Leo Simmons"],
    wentGreen: ["Northstar REI Group"],
    completedOnboarding: ["Marcus Johnson / Peak Property"],
    inOnboarding: [
      { name: "Michelle Foster / Pinnacle Transfers", daysElapsed: 2, stage: "Tech Setup" },
      { name: "James Wright / Liberty Transfer", daysElapsed: 3, stage: "Activation" },
      { name: "Amanda Rivera / Coastal REI", daysElapsed: 1, stage: "Discovery" },
      { name: "Brian Lopez / Evergreen REI", daysElapsed: 4, stage: "Activation" },
    ],
    overdueOnboarding: [
      { name: "Brian Lopez / Evergreen REI", daysElapsed: 4, stage: "Activation" },
    ],
    churnRiskAccounts: ["Claudia Vega", "Barry Grant", "Iris Yamamoto", "Greg Mitchell", "Tanya Roberts", "Leo Simmons"],
    redOver7Days: ["Claudia Vega"],
    churnEvents: [],
    avgResponseTime: 26,
    pctWithin30s: 85,
    prevAvgResponseTime: 27,
    ticketsOpened: 10,
    ticketsResolved: 9,
    ticketsOpen: 6,
    ticketsOver48h: 2,
    founderEscalations: 0,
  },
  marketing: {
    totalSpend: 2100,
    weeklyBudget: 2500,
    metaSpend: 1365,
    youtubeSpend: 735,
    monthPacing: "on-track",
    channels: [
      { name: "Meta Ads", spend: 1365, leads: 10, cpa: 248 },
      { name: "YouTube", spend: 735, leads: 3, cpa: 368 },
      { name: "Referrals", spend: 0, leads: 5, cpa: 0 },
    ],
    capiHealthy: true,
    capiMatchRate: 87,
    capiErrors: 0,
    attributionGap: 48,
    attributionPrev: 52,
    attributionOnTrack: false,
    topCampaign: { name: "REI Transfer — Lookalike 1%", cpa: 236 },
    worstCampaign: { name: "REI Transfer — Bumper Ads", cpa: 580 },
  },
  team: {
    onTrackCount: 3,
    totalCount: 5,
    members: [
      { name: "Nick", score: 70, prevScore: 68, status: "amber", topWin: "Closed 3 deals — $24.4K revenue", watch: "Show rate stuck at 33%", latestNote: "Nick needs to work on show rate. Talk to Kevin about lead quality." },
      { name: "Bria", score: 70, prevScore: 66, status: "amber", topWin: "Zero founder escalations this week", watch: "Response time still 58s, above 30s target", latestNote: "Response time trending in the right direction." },
      { name: "Kevin", score: 82, prevScore: 78, status: "green", topWin: "CPA down to $295 — 4-week downtrend", watch: "YouTube CPA still 2x target", latestNote: "Kevin is doing exactly what I need — steady CPA improvement." },
      { name: "Christian", score: 90, prevScore: 88, status: "green", topWin: "Tech Setup averaging 1.0 days", watch: "2 ClickUp tasks overdue (non-critical)", latestNote: null },
      { name: "Read", score: 92, prevScore: 86, status: "green", topWin: "100% bookings accuracy + full audit", watch: "No concerns this week", latestNote: "Read is running operations cleanly." },
    ],
    criticalFlags: [],
  },
  founderEjection: {
    score: 55,
    prevScore: 52,
    founderCloses: 0,
    founderEscalations: 0,
    ceoHireStep: "2 of 5 — Candidates in pipeline",
    founderInvolvement: [],
    paceNote: "At current pace, full ejection is on track for Q2.",
  },
};

// ── Week 12 (Mar 16 – Mar 22) ───────────────────────────────────────────────
const week12 = {
  weekId: "w-2026-12",
  generatedAt: "2026-03-23T08:00:00Z",
  revenue: {
    mtd: 68400,
    targetLow: 100000,
    targetHigh: 150000,
    weekRevenue: 22200,
    prevWeekRevenue: 21400,
    bySource: [
      { name: "Referrals", value: 11100, pct: 50 },
      { name: "Paid Ads", value: 6660, pct: 30 },
      { name: "Recurring", value: 4440, pct: 20 },
    ],
    attributionTracked: 55,
    q2Current: 0,
    q2TargetLow: 300000,
    q2TargetHigh: 450000,
    q2Projected: 308000,
  },
  pipeline: {
    newLeads: 14,
    booked: 11,
    showed: 4,
    closed: 3,
    closedDeals: [
      { client: "Brian Lopez / Evergreen REI Services", value: 6800, source: "Recurring" },
      { client: "Stephanie Hayes / Keystone Transfer", value: 7300, source: "Paid — YouTube" },
      { client: "Nicole Pham / Crestview REI", value: 5900, source: "Paid — Meta" },
    ],
    referralDeals: [],
    cpa: 240,
    cpaPrev: 295,
    cpaTarget: 200,
    showUpRate: 31,
    showUpPrev: 33,
    showUpTarget: 50,
    founderAssisted: 1,
    conversionRate: 27,
  },
  clients: {
    totalActive: 56,
    greenCount: 37,
    yellowCount: 13,
    redCount: 6,
    onboardingCount: 3,
    healthMovement: { improved: 3, declined: 1 },
    wentRed: [],
    wentGreen: ["Diana Park", "Northstar REI Group"],
    completedOnboarding: ["James Wright / Liberty Transfer"],
    inOnboarding: [
      { name: "Brian Lopez / Evergreen REI", daysElapsed: 2, stage: "Activation" },
      { name: "Nicole Pham / Crestview REI", daysElapsed: 1, stage: "Discovery" },
      { name: "Priya Nair / new client", daysElapsed: 3, stage: "Tech Setup" },
    ],
    overdueOnboarding: [],
    churnRiskAccounts: ["Claudia Vega", "Barry Grant", "Iris Yamamoto", "Greg Mitchell", "Tanya Roberts", "Leo Simmons", "Maria Santos"],
    redOver7Days: ["Claudia Vega"],
    churnEvents: [],
    avgResponseTime: 24,
    pctWithin30s: 87,
    prevAvgResponseTime: 26,
    ticketsOpened: 11,
    ticketsResolved: 10,
    ticketsOpen: 7,
    ticketsOver48h: 1,
    founderEscalations: 1,
  },
  marketing: {
    totalSpend: 2000,
    weeklyBudget: 2500,
    metaSpend: 1300,
    youtubeSpend: 700,
    monthPacing: "on-track",
    channels: [
      { name: "Meta Ads", spend: 1300, leads: 10, cpa: 240 },
      { name: "YouTube", spend: 700, leads: 4, cpa: 350 },
      { name: "Referrals", spend: 0, leads: 6, cpa: 0 },
    ],
    capiHealthy: true,
    capiMatchRate: 88,
    capiErrors: 0,
    attributionGap: 45,
    attributionPrev: 48,
    attributionOnTrack: false,
    topCampaign: { name: "REI Transfer — Retargeting", cpa: 230 },
    worstCampaign: { name: "REI Transfer — Video Testimonial", cpa: 490 },
  },
  team: {
    onTrackCount: 3,
    totalCount: 5,
    members: [
      { name: "Nick", score: 72, prevScore: 70, status: "amber", topWin: "Closed 3 deals — $20K revenue", watch: "Show rate dipped to 31%, 1 founder-assisted close", latestNote: null },
      { name: "Bria", score: 74, prevScore: 70, status: "amber", topWin: "Onboarding completions 100%", watch: "1 founder escalation — BlueLine Investments", latestNote: "Bria is improving steadily. The BlueLine escalation should have been handled independently." },
      { name: "Kevin", score: 88, prevScore: 82, status: "green", topWin: "CPA improved to $240, down 20% over 4 weeks", watch: "CPA still above $200 target", latestNote: "Kevin is doing exactly what I need — steady CPA improvement." },
      { name: "Christian", score: 91, prevScore: 90, status: "green", topWin: "Tech Setup averaging 0.8 days", watch: "2 ClickUp tasks overdue", latestNote: "Christian is becoming the most reliable operator on the team." },
      { name: "Read", score: 90, prevScore: 92, status: "green", topWin: "Full task audit — all overdue items caught", watch: "1 booking rescheduled (double-booking error)", latestNote: "Read is running operations cleanly." },
    ],
    criticalFlags: [
      { name: "Nick", kpi: "Show-Up Rate", value: "31%", target: "50%" },
      { name: "Nick", kpi: "Founder-Assisted Closes", value: "1", target: "0" },
    ],
  },
  founderEjection: {
    score: 58,
    prevScore: 55,
    founderCloses: 1,
    founderEscalations: 1,
    ceoHireStep: "2 of 5 — Candidates in pipeline",
    founderInvolvement: ["Will assisted on Keystone Transfer Partners close — review with Nick"],
    paceNote: "At current pace, full ejection is on track for Q2.",
  },
};

// ── Week 13 — CURRENT WEEK (Mar 23 – Mar 29) ────────────────────────────────
const week13 = {
  weekId: "w-2026-13",
  generatedAt: "2026-03-25T08:00:00Z",
  revenue: {
    mtd: 85200,
    targetLow: 100000,
    targetHigh: 150000,
    weekRevenue: 21400,
    prevWeekRevenue: 22200,
    bySource: [
      { name: "Referrals", value: 10700, pct: 50 },
      { name: "Paid Ads", value: 6420, pct: 30 },
      { name: "Recurring", value: 4280, pct: 20 },
    ],
    attributionTracked: 60,
    q2Current: 0,
    q2TargetLow: 300000,
    q2TargetHigh: 450000,
    q2Projected: 310128,
  },
  pipeline: {
    newLeads: 14,
    booked: 14,
    showed: 4,
    closed: 3,
    closedDeals: [
      { client: "Evergreen REI Services — Brian Lopez", value: 6800, source: "Recurring (upsell)" },
      { client: "Pinnacle Transfers LLC — Michelle Foster", value: 9100, source: "Referral (Lisa Chen)" },
      { client: "Jordan Williams — new client", value: 5500, source: "Referral (Tom Anderson)" },
    ],
    referralDeals: [
      { source: "Lisa Chen", client: "Michelle Foster / Pinnacle Transfers", value: 9100 },
      { source: "Tom Anderson", client: "Jordan Williams", value: 5500 },
    ],
    cpa: 240,
    cpaPrev: 240,
    cpaTarget: 200,
    showUpRate: 31,
    showUpPrev: 31,
    showUpTarget: 50,
    founderAssisted: 1,
    conversionRate: 22,
  },
  clients: {
    totalActive: 57,
    greenCount: 38,
    yellowCount: 13,
    redCount: 6,
    onboardingCount: 4,
    healthMovement: { improved: 3, declined: 1 },
    wentRed: [],
    wentGreen: ["Diana Park", "Coastal REI Transfers"],
    completedOnboarding: ["Priya Nair"],
    inOnboarding: [
      { name: "Jordan Williams", daysElapsed: 1, stage: "Tech Setup" },
      { name: "Samantha Reed", daysElapsed: 2, stage: "Activation" },
      { name: "Derek Okafor", daysElapsed: 1, stage: "Discovery" },
      { name: "Summit REI Group", daysElapsed: 5, stage: "Activation" },
    ],
    overdueOnboarding: [
      { name: "Summit REI Group", daysElapsed: 5, stage: "Activation" },
    ],
    churnRiskAccounts: ["Claudia Vega", "Barry Grant", "Iris Yamamoto", "Greg Mitchell", "Tanya Roberts", "Leo Simmons", "Maria Santos"],
    redOver7Days: ["Claudia Vega"],
    churnEvents: [],
    avgResponseTime: 24,
    pctWithin30s: 87,
    prevAvgResponseTime: 24,
    ticketsOpened: 12,
    ticketsResolved: 10,
    ticketsOpen: 9,
    ticketsOver48h: 2,
    founderEscalations: 1,
  },
  marketing: {
    totalSpend: 667,
    weeklyBudget: 2500,
    metaSpend: 435,
    youtubeSpend: 232,
    monthPacing: "on-track",
    channels: [
      { name: "Meta Ads", spend: 435, leads: 4, cpa: 240 },
      { name: "YouTube", spend: 232, leads: 2, cpa: 390 },
      { name: "Referrals", spend: 0, leads: 6, cpa: 0 },
    ],
    capiHealthy: true,
    capiMatchRate: 88,
    capiErrors: 0,
    attributionGap: 40,
    attributionPrev: 45,
    attributionOnTrack: true,
    topCampaign: { name: "REI Transfer — Retargeting", cpa: 230 },
    worstCampaign: { name: "REI Transfer — Bumper Ads", cpa: 580 },
  },
  team: {
    onTrackCount: 3,
    totalCount: 5,
    members: [
      { name: "Nick", score: 72, prevScore: 70, status: "amber", topWin: "Closed 3 deals — $21.4K revenue", watch: "Show rate 31%, 1 founder-assisted close", latestNote: "Nick needs to work on show rate. Talk to Kevin about lead quality." },
      { name: "Bria", score: 74, prevScore: 70, status: "amber", topWin: "Onboarding completions hitting 4-day target", watch: "1 founder escalation — BlueLine Investments", latestNote: "Bria is improving steadily. The BlueLine escalation should have been handled independently." },
      { name: "Kevin", score: 88, prevScore: 82, status: "green", topWin: "CPA improved to $240, down 20% over 4 weeks", watch: "CPA still above $200 target", latestNote: "Kevin is doing exactly what I need — steady CPA improvement." },
      { name: "Christian", score: 91, prevScore: 90, status: "green", topWin: "Tech Setup averaging 0.8 days — fastest ever", watch: "2 ClickUp tasks overdue", latestNote: "Christian is becoming the most reliable operator on the team." },
      { name: "Read", score: 90, prevScore: 92, status: "green", topWin: "Full task audit complete — all overdue items caught", watch: "1 booking rescheduled due to scheduling error", latestNote: "Read is running operations cleanly." },
    ],
    criticalFlags: [
      { name: "Nick", kpi: "Show-Up Rate", value: "31%", target: "50%" },
      { name: "Nick", kpi: "Founder-Assisted Closes", value: "1", target: "0" },
    ],
  },
  founderEjection: {
    score: 60,
    prevScore: 58,
    founderCloses: 1,
    founderEscalations: 1,
    ceoHireStep: "3 of 5 — First-round interviews (2 scheduled)",
    founderInvolvement: ["Will assisted on 1 close this week. Review with Nick."],
    paceNote: "At current pace, full ejection is on track for Q2.",
  },
};

// ── Assemble all weeks with derived verdicts ─────────────────────────────────
function buildWeek(raw) {
  const verdict = deriveVerdict(raw);
  return { ...raw, verdict, verdictLabel: VERDICTS[verdict] };
}

export const allWeeklyReports = [
  buildWeek(week9),
  buildWeek(week10),
  buildWeek(week11),
  buildWeek(week12),
  buildWeek(week13),
];

export const currentWeekId = "w-2026-13";

export function getWeekReport(weekId) {
  return allWeeklyReports.find(w => w.weekId === weekId) || null;
}

export function getWeekMeta(weekId) {
  return weeks.find(w => w.id === weekId) || null;
}

// ── Generate action items from flags ─────────────────────────────────────────
export function generateActionItems(report) {
  const items = [];
  const p = report.pipeline;
  const c = report.clients;
  const t = report.team;
  const f = report.founderEjection;

  if (p.cpa > 250) {
    items.push({ text: `Review Meta campaign spend with Kevin — CPA at $${p.cpa}`, owner: "Kevin", due: "This week" });
  }
  if (p.showUpRate < 33) {
    items.push({ text: `Investigate show-up rate decline — ${p.showUpRate}% vs 50% target`, owner: "Nick", due: "This week" });
  }
  if (p.founderAssisted > 0) {
    items.push({ text: `Debrief with Nick on ${p.founderAssisted} founder-assisted close(s)`, owner: "Will", due: "This week" });
  }
  c.wentRed.forEach(name => {
    items.push({ text: `Review ${name} account — went red this week`, owner: "Bria", due: "24 hours" });
  });
  c.redOver7Days.forEach(name => {
    items.push({ text: `Escalation review: ${name} red for 7+ days`, owner: "Bria", due: "Today" });
  });
  c.overdueOnboarding.forEach(ob => {
    items.push({ text: `Check ${ob.name} onboarding status — ${ob.daysElapsed} days in ${ob.stage}`, owner: "Christian", due: "Today" });
  });
  if (c.ticketsOver48h > 0) {
    items.push({ text: `Resolve ${c.ticketsOver48h} ticket(s) open over 48 hours`, owner: "Bria", due: "Today" });
  }
  if (c.founderEscalations > 0) {
    items.push({ text: `Review ${c.founderEscalations} founder escalation(s) — target is 0`, owner: "Will", due: "This week" });
  }
  t.criticalFlags.forEach(flag => {
    items.push({ text: `Address ${flag.name}'s ${flag.kpi}: ${flag.value} vs ${flag.target} target`, owner: flag.name, due: "This week" });
  });
  if (f.founderCloses > 0) {
    items.push({ text: `Review founder-assisted closes with Nick — ejection target is 0`, owner: "Will + Nick", due: "This week" });
  }

  return items;
}

// ── Format Telegram message ──────────────────────────────────────────────────
export function formatTelegramReport(report, weekMeta) {
  const r = report.revenue;
  const p = report.pipeline;
  const c = report.clients;
  const t = report.team;
  const f = report.founderEjection;
  const onTrack = t.members.filter(m => m.status === "green").length;
  const actionItems = generateActionItems(report);

  const lines = [
    `<b>Weekly Report — REI Transfer</b>`,
    `<i>Week of ${weekMeta.label}</i>`,
    ``,
    `<b>Status:</b> ${report.verdictLabel}`,
    ``,
    `REI Transfer closed ${p.closed} deals this week at an average CPA of $${p.cpa}, ${r.mtd >= r.targetLow ? "on pace" : "behind pace"} for the $${Math.round(r.targetLow / 1000)}K monthly target. ${c.greenCount} of ${c.totalActive} clients are in good health with ${c.redCount} accounts flagged. ${onTrack} of ${t.totalCount} team members are on track.`,
    ``,
    `<b>Key Numbers:</b>`,
    `• Revenue MTD: $${(r.mtd / 1000).toFixed(1)}K / $${r.targetLow / 1000}K–$${r.targetHigh / 1000}K`,
    `• Pipeline: ${p.newLeads} leads → ${p.closed} closed, CPA $${p.cpa}`,
    `• Clients: ${c.totalActive} active, ${c.redCount} red, ${c.churnRiskAccounts.length} churn risk`,
    `• Team: ${onTrack}/${t.totalCount} on track`,
    `• Ejection: ${f.score}% (${f.score > f.prevScore ? "+" : ""}${f.score - f.prevScore} vs last week)`,
  ];

  if (actionItems.length > 0) {
    lines.push(``, `<b>Action Items:</b>`);
    actionItems.forEach(item => {
      lines.push(`• ${item.text} — ${item.owner} — ${item.due}`);
    });
  }

  lines.push(``, `Full report at dashboard → Weekly Reports`);
  return lines.join("\n");
}
