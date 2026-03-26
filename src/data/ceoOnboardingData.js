// ─── CEO Onboarding & Hire Tracker Data ────────────────────────────────────
// Mock data for the CEO Onboarding Tracker page.
// Pre-hire mode: candidates, interviews, pipeline.
// Post-hire mode: 30/60/90 milestones, handoff tracker.

// ── Candidates ─────────────────────────────────────────────────────────────
export const candidates = [
  {
    id: "c1",
    name: "Marcus Rivera",
    source: "Referral",
    dateAdded: "2026-02-28",
    stage: "Interview",
    notes: "Strong ops background — ran 40-person agency. Will's top pick so far.",
    interviewFeedback: {
      cultureFit: 4,
      operationalCapability: 5,
      notes: "Excellent understanding of paid media operations. Asks great questions about team structure.",
      recommend: true,
    },
  },
  {
    id: "c2",
    name: "Danielle Cho",
    source: "LinkedIn",
    dateAdded: "2026-03-05",
    stage: "Interview",
    notes: "COO at a PE-backed services firm. Understands delegation.",
    interviewFeedback: {
      cultureFit: 3,
      operationalCapability: 4,
      notes: "Very structured thinker. Less hands-on than Marcus but strong at process design.",
      recommend: true,
    },
  },
  {
    id: "c3",
    name: "Jason Whitfield",
    source: "Referral",
    dateAdded: "2026-03-12",
    stage: "Screening",
    notes: "Former operator at a real estate fund. Still vetting culture fit.",
    interviewFeedback: null,
  },
];

// ── Interviews ─────────────────────────────────────────────────────────────
export const interviews = [
  {
    id: "i1",
    candidateId: "c1",
    candidateName: "Marcus Rivera",
    type: "Deep Dive",
    date: "2026-03-27",
    time: "10:00 AM",
    interviewer: "Will Yu",
    status: "Scheduled",
  },
  {
    id: "i2",
    candidateId: "c2",
    candidateName: "Danielle Cho",
    type: "Deep Dive",
    date: "2026-03-28",
    time: "2:00 PM",
    interviewer: "Will Yu",
    status: "Scheduled",
  },
  {
    id: "i3",
    candidateId: "c1",
    candidateName: "Marcus Rivera",
    type: "Intro Call",
    date: "2026-03-14",
    time: "11:00 AM",
    interviewer: "Will Yu",
    status: "Completed",
  },
  {
    id: "i4",
    candidateId: "c2",
    candidateName: "Danielle Cho",
    type: "Intro Call",
    date: "2026-03-18",
    time: "3:00 PM",
    interviewer: "Will Yu",
    status: "Completed",
  },
];

// ── Checklist Detail ───────────────────────────────────────────────────────
export const checklistDetail = {
  jd: {
    dateCompleted: "2026-02-10",
    link: "",
    notes: "Finalized with input from Nick and Bria on what they need from a CEO. Emphasis on operational ownership, not strategy-only.",
    approvedBy: "Will Yu",
  },
  pipeline: {
    sourceBreakdown: { referral: 2, linkedin: 1, other: 0 },
    targetMinCandidates: 5,
  },
  interviews: {},
  offer: {
    candidateName: "",
    baseSalary: "",
    equity: "",
    startDate: "",
    offerExpiry: "",
    status: "Draft",
    notes: "",
  },
  start: {
    startDate: "",
    noticePeriodDays: null,
    preStartChecklist: [
      { id: "ps1", label: "System access provisioned (Dashboard, ClickUp, Crisp, Meta)", done: false },
      { id: "ps2", label: "System walkthroughs scheduled with Christian", done: false },
      { id: "ps3", label: "Team intros planned (Nick, Bria, Kevin, Christian, Read)", done: false },
      { id: "ps4", label: "First week agenda drafted", done: false },
    ],
  },
};

// ── Pipeline Stages (Kanban) ───────────────────────────────────────────────
export const pipelineStages = [
  "Applied",
  "Screening",
  "Interview",
  "Final Round",
  "Offer",
  "Hired",
];

// ── Role Requirements ──────────────────────────────────────────────────────
export const roleRequirements = [
  { area: "Backend Operations", detail: "Full backend ownership and team management — Nick, Bria, Kevin, Christian, Read" },
  { area: "Scorecard Reviews", detail: "Weekly scorecard reviews for all team members. Understand scoring, weights, and when to intervene." },
  { area: "Client Escalations", detail: "Handle all client escalation routing currently going to Will. Zero founder involvement target." },
  { area: "Revenue Accountability", detail: "Q2 revenue target: $100K\u2013$150K/month. Own pipeline health and conversion metrics." },
  { area: "Break-Fix Protocol", detail: "Own the break-fix decision process for technical issues, ad account problems, and client emergencies." },
  { area: "System Health", detail: "ClickUp task oversight, system health monitoring, integration status. Work with Christian and Davis." },
  { area: "Referral Channel", detail: "Maintain referral partner relationships driving 50% of revenue. Formalize tracking and attribution." },
  { area: "Weekly Reports", detail: "Own Monday morning reporting package \u2014 review all dashboards and distribute to stakeholders." },
];

// ── Post-Hire: 30/60/90 Milestones ────────────────────────────────────────
export const milestones = {
  phase1: {
    label: "Foundation",
    range: "Day 1\u201330",
    weeks: [
      {
        label: "Week 1 \u2014 System Access & Orientation",
        items: [
          { id: "m1", task: "Dashboard access granted and walkthrough completed", owner: "Will", done: false },
          { id: "m2", task: "ClickUp workspace access and orientation", owner: "Read", done: false },
          { id: "m3", task: "All tool credentials transferred", owner: "Christian", done: false },
          { id: "m4", task: "Meet each team member 1:1", owner: "CEO", done: false },
          { id: "m5", task: "Review all active client accounts in Client Success Dashboard", owner: "CEO", done: false },
        ],
      },
      {
        label: "Week 2 \u2014 Operational Understanding",
        items: [
          { id: "m6", task: "Shadow Nick on 3 sales calls", owner: "CEO", done: false },
          { id: "m7", task: "Review full Sales Pipeline and referral attribution log", owner: "CEO", done: false },
          { id: "m8", task: "Review Marketing Dashboard with Kevin \u2014 understand ad strategy", owner: "CEO + Kevin", done: false },
          { id: "m9", task: "Review all open issues in Resolution Queue", owner: "CEO + Bria", done: false },
          { id: "m10", task: "Review System Health and break-fix protocol", owner: "CEO + Christian", done: false },
        ],
      },
      {
        label: "Week 3 \u2014 Process Deep Dive",
        items: [
          { id: "m11", task: "Attend all weekly team meetings", owner: "CEO", done: false },
          { id: "m12", task: "Review last 4 weekly reports", owner: "CEO", done: false },
          { id: "m13", task: "Shadow 1 new client onboard end-to-end", owner: "CEO + Christian + Bria", done: false },
          { id: "m14", task: "Review all director scorecards and understand weighting", owner: "CEO", done: false },
        ],
      },
      {
        label: "Week 4 \u2014 Handoff Begins",
        items: [
          { id: "m15", task: "CEO takes first escalation independently", owner: "CEO", done: false },
          { id: "m16", task: "CEO runs first scorecard review meeting", owner: "CEO", done: false },
          { id: "m17", task: "Will stops attending daily operations", owner: "Will", done: false },
          { id: "m18", task: "CEO posts first CEO Note in scorecards", owner: "CEO", done: false },
        ],
      },
    ],
  },
  phase2: {
    label: "Ownership",
    range: "Day 31\u201360",
    items: [
      { id: "m19", task: "CEO owns all team 1:1s", owner: "CEO", done: false },
      { id: "m20", task: "CEO owns all client escalations \u2014 zero routing to Will", owner: "CEO", done: false },
      { id: "m21", task: "CEO owns weekly report review and distribution", owner: "CEO", done: false },
      { id: "m22", task: "CEO owns KPI target adjustments in settings", owner: "CEO", done: false },
      { id: "m23", task: "Will's involvement score below 20%", owner: "Will + CEO", done: false },
      { id: "m24", task: "CEO has adjusted at least one KPI target based on real performance data", owner: "CEO", done: false },
      { id: "m25", task: "Referral partner relationships introduced to CEO", owner: "Will + CEO", done: false },
      { id: "m26", task: "CEO running scorecard reviews independently", owner: "CEO", done: false },
    ],
  },
  phase3: {
    label: "Independence",
    range: "Day 61\u201390",
    items: [
      { id: "m27", task: "Will has zero open issues assigned to him", owner: "CEO", done: false },
      { id: "m28", task: "CEO owns Q3 planning and target setting", owner: "CEO", done: false },
      { id: "m29", task: "All team members reporting to CEO not Will", owner: "Will + CEO", done: false },
      { id: "m30", task: "Will's involvement score at 0%", owner: "Will", done: false },
      { id: "m31", task: "CEO has hired or promoted at least one team member independently", owner: "CEO", done: false },
      { id: "m32", task: "Will focused exclusively on brand, content, and networking", owner: "Will", done: false },
      { id: "m33", task: "90-day review meeting completed", owner: "Will + CEO", done: false },
    ],
  },
};

// ── Handoff Tracker ────────────────────────────────────────────────────────
export const handoffAreas = [
  { id: "h1", area: "Sales oversight", currentOwner: "Will / Nick", targetOwner: "CEO", status: "Not Started" },
  { id: "h2", area: "Client escalations", currentOwner: "Will", targetOwner: "CEO", status: "Not Started" },
  { id: "h3", area: "Scorecard reviews", currentOwner: "Will", targetOwner: "CEO", status: "Not Started" },
  { id: "h4", area: "Team 1:1s", currentOwner: "Will", targetOwner: "CEO", status: "Not Started" },
  { id: "h5", area: "KPI target setting", currentOwner: "Will", targetOwner: "CEO", status: "Not Started" },
  { id: "h6", area: "Break-fix decisions", currentOwner: "Will", targetOwner: "CEO", status: "Not Started" },
  { id: "h7", area: "Referral relationships", currentOwner: "Will", targetOwner: "CEO", status: "Not Started" },
  { id: "h8", area: "Weekly report review", currentOwner: "Will", targetOwner: "CEO", status: "Not Started" },
  { id: "h9", area: "Hiring decisions", currentOwner: "Will", targetOwner: "CEO", status: "Not Started" },
  { id: "h10", area: "Vendor relationships", currentOwner: "Will", targetOwner: "CEO", status: "Not Started" },
];

// ── Will's Involvement Trend (mock for post-hire chart) ────────────────────
export const involvementTrend = [
  { day: 0, pct: 60 },
  { day: 7, pct: 55 },
  { day: 14, pct: 48 },
  { day: 21, pct: 40 },
  { day: 30, pct: 32 },
  { day: 45, pct: 20 },
  { day: 60, pct: 10 },
  { day: 75, pct: 4 },
  { day: 90, pct: 0 },
];
