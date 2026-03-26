// Client Success Dashboard — Mock Data
// 38 active clients, 5 team members, response trends, and helper functions

export const teamMembers = [
  {
    id: "tm-01",
    name: "Sarah Chen",
    role: "Senior CSM",
    avgResponseSeconds: 19,
    pctWithin30s: 94,
    dailyTrend: [
      { day: "Mon", avgSeconds: 16 },
      { day: "Tue", avgSeconds: 21 },
      { day: "Wed", avgSeconds: 18 },
      { day: "Thu", avgSeconds: 20 },
      { day: "Fri", avgSeconds: 22 },
    ],
    activeClients: 10,
    openTickets: 2,
  },
  {
    id: "tm-02",
    name: "Mike Torres",
    role: "CSM",
    avgResponseSeconds: 26,
    pctWithin30s: 86,
    dailyTrend: [
      { day: "Mon", avgSeconds: 24 },
      { day: "Tue", avgSeconds: 28 },
      { day: "Wed", avgSeconds: 22 },
      { day: "Thu", avgSeconds: 30 },
      { day: "Fri", avgSeconds: 27 },
    ],
    activeClients: 9,
    openTickets: 4,
  },
  {
    id: "tm-03",
    name: "Jessica Park",
    role: "CSM",
    avgResponseSeconds: 23,
    pctWithin30s: 89,
    dailyTrend: [
      { day: "Mon", avgSeconds: 20 },
      { day: "Tue", avgSeconds: 25 },
      { day: "Wed", avgSeconds: 21 },
      { day: "Thu", avgSeconds: 24 },
      { day: "Fri", avgSeconds: 26 },
    ],
    activeClients: 8,
    openTickets: 3,
  },
  {
    id: "tm-04",
    name: "David Kim",
    role: "CSM",
    avgResponseSeconds: 31,
    pctWithin30s: 78,
    dailyTrend: [
      { day: "Mon", avgSeconds: 28 },
      { day: "Tue", avgSeconds: 34 },
      { day: "Wed", avgSeconds: 30 },
      { day: "Thu", avgSeconds: 32 },
      { day: "Fri", avgSeconds: 35 },
    ],
    activeClients: 7,
    openTickets: 2,
  },
  {
    id: "tm-05",
    name: "Amanda Rivera",
    role: "Junior CSM",
    avgResponseSeconds: 34,
    pctWithin30s: 72,
    dailyTrend: [
      { day: "Mon", avgSeconds: 32 },
      { day: "Tue", avgSeconds: 36 },
      { day: "Wed", avgSeconds: 30 },
      { day: "Thu", avgSeconds: 38 },
      { day: "Fri", avgSeconds: 34 },
    ],
    activeClients: 4,
    openTickets: 1,
  },
];

export const weeklyResponseTrend = [
  { week: "Feb 10", avgSeconds: 29, pctWithin30s: 81 },
  { week: "Feb 17", avgSeconds: 27, pctWithin30s: 83 },
  { week: "Feb 24", avgSeconds: 26, pctWithin30s: 85 },
  { week: "Mar 3", avgSeconds: 25, pctWithin30s: 86 },
  { week: "Mar 10", avgSeconds: 24, pctWithin30s: 87 },
  { week: "Mar 17", avgSeconds: 24, pctWithin30s: 87 },
];

export const clients = [
  // === GREEN / ACTIVE CLIENTS (28) ===
  {
    id: "cl-001",
    name: "Riverside Capital Group",
    status: "green",
    lifecycleStage: "active",
    assignedTo: "Sarah Chen",
    lastContactDate: "2026-03-23",
    startDate: "2025-08-12",
    monthlyValue: 2400,
    statusSince: "2026-02-01",
    onboarding: null,
    engagement: { lastLoginDate: "2026-03-24", loginsLast7Days: 5, loginsLast30Days: 18, trend: "stable" },
    tickets: [],
  },
  {
    id: "cl-002",
    name: "Summit Property Holdings",
    status: "green",
    lifecycleStage: "active",
    assignedTo: "Sarah Chen",
    lastContactDate: "2026-03-22",
    startDate: "2025-06-20",
    monthlyValue: 3200,
    statusSince: "2026-01-15",
    onboarding: null,
    engagement: { lastLoginDate: "2026-03-24", loginsLast7Days: 6, loginsLast30Days: 22, trend: "growing" },
    tickets: [
      { id: "tk-001", subject: "Feature request: bulk export", category: "feature-request", status: "open", priority: "low", createdDate: "2026-03-22T14:00:00Z", resolvedDate: null, assignedTo: "Sarah Chen" },
    ],
  },
  {
    id: "cl-003",
    name: "Apex REI Solutions",
    status: "green",
    lifecycleStage: "active",
    assignedTo: "Mike Torres",
    lastContactDate: "2026-03-24",
    startDate: "2025-09-05",
    monthlyValue: 1800,
    statusSince: "2026-02-10",
    onboarding: null,
    engagement: { lastLoginDate: "2026-03-24", loginsLast7Days: 4, loginsLast30Days: 16, trend: "stable" },
    tickets: [],
  },
  {
    id: "cl-004",
    name: "Pinecrest Investments",
    status: "green",
    lifecycleStage: "active",
    assignedTo: "Jessica Park",
    lastContactDate: "2026-03-21",
    startDate: "2025-07-14",
    monthlyValue: 2800,
    statusSince: "2026-01-20",
    onboarding: null,
    engagement: { lastLoginDate: "2026-03-23", loginsLast7Days: 3, loginsLast30Days: 14, trend: "stable" },
    tickets: [],
  },
  {
    id: "cl-005",
    name: "Trident Real Estate Co",
    status: "green",
    lifecycleStage: "active",
    assignedTo: "Sarah Chen",
    lastContactDate: "2026-03-23",
    startDate: "2025-05-30",
    monthlyValue: 4200,
    statusSince: "2026-02-15",
    onboarding: null,
    engagement: { lastLoginDate: "2026-03-24", loginsLast7Days: 7, loginsLast30Days: 25, trend: "growing" },
    tickets: [],
  },
  {
    id: "cl-006",
    name: "Blue Harbor Properties",
    status: "green",
    lifecycleStage: "active",
    assignedTo: "Mike Torres",
    lastContactDate: "2026-03-20",
    startDate: "2025-10-01",
    monthlyValue: 2200,
    statusSince: "2026-03-01",
    onboarding: null,
    engagement: { lastLoginDate: "2026-03-23", loginsLast7Days: 4, loginsLast30Days: 15, trend: "stable" },
    tickets: [
      { id: "tk-002", subject: "Question about reporting filters", category: "general", status: "resolved", priority: "low", createdDate: "2026-03-18T09:00:00Z", resolvedDate: "2026-03-18T11:30:00Z", assignedTo: "Mike Torres" },
    ],
  },
  {
    id: "cl-007",
    name: "Evergreen Asset Management",
    status: "green",
    lifecycleStage: "active",
    assignedTo: "Jessica Park",
    lastContactDate: "2026-03-22",
    startDate: "2025-04-18",
    monthlyValue: 3600,
    statusSince: "2026-01-05",
    onboarding: null,
    engagement: { lastLoginDate: "2026-03-24", loginsLast7Days: 5, loginsLast30Days: 20, trend: "stable" },
    tickets: [],
  },
  {
    id: "cl-008",
    name: "Falcon Ridge Capital",
    status: "green",
    lifecycleStage: "active",
    assignedTo: "David Kim",
    lastContactDate: "2026-03-23",
    startDate: "2025-11-08",
    monthlyValue: 1600,
    statusSince: "2026-02-20",
    onboarding: null,
    engagement: { lastLoginDate: "2026-03-24", loginsLast7Days: 3, loginsLast30Days: 12, trend: "stable" },
    tickets: [],
  },
  {
    id: "cl-009",
    name: "Northwind REI Group",
    status: "green",
    lifecycleStage: "active",
    assignedTo: "Sarah Chen",
    lastContactDate: "2026-03-21",
    startDate: "2025-08-25",
    monthlyValue: 2600,
    statusSince: "2026-02-28",
    onboarding: null,
    engagement: { lastLoginDate: "2026-03-23", loginsLast7Days: 4, loginsLast30Days: 17, trend: "stable" },
    tickets: [],
  },
  {
    id: "cl-010",
    name: "Coastal Equity Partners",
    status: "green",
    lifecycleStage: "active",
    assignedTo: "Mike Torres",
    lastContactDate: "2026-03-24",
    startDate: "2025-06-10",
    monthlyValue: 3000,
    statusSince: "2026-01-10",
    onboarding: null,
    engagement: { lastLoginDate: "2026-03-24", loginsLast7Days: 6, loginsLast30Days: 21, trend: "growing" },
    tickets: [],
  },
  {
    id: "cl-011",
    name: "Keystone Property Ventures",
    status: "green",
    lifecycleStage: "active",
    assignedTo: "Jessica Park",
    lastContactDate: "2026-03-22",
    startDate: "2025-09-18",
    monthlyValue: 2000,
    statusSince: "2026-03-05",
    onboarding: null,
    engagement: { lastLoginDate: "2026-03-23", loginsLast7Days: 3, loginsLast30Days: 13, trend: "stable" },
    tickets: [],
  },
  {
    id: "cl-012",
    name: "Crestview Holdings LLC",
    status: "green",
    lifecycleStage: "active",
    assignedTo: "David Kim",
    lastContactDate: "2026-03-20",
    startDate: "2025-07-22",
    monthlyValue: 2800,
    statusSince: "2026-02-12",
    onboarding: null,
    engagement: { lastLoginDate: "2026-03-22", loginsLast7Days: 4, loginsLast30Days: 16, trend: "stable" },
    tickets: [
      { id: "tk-003", subject: "API integration help", category: "technical", status: "resolved", priority: "medium", createdDate: "2026-03-15T10:00:00Z", resolvedDate: "2026-03-15T14:20:00Z", assignedTo: "David Kim" },
    ],
  },
  {
    id: "cl-013",
    name: "Pacific Rim Realty",
    status: "green",
    lifecycleStage: "active",
    assignedTo: "Sarah Chen",
    lastContactDate: "2026-03-23",
    startDate: "2025-05-14",
    monthlyValue: 3400,
    statusSince: "2026-01-25",
    onboarding: null,
    engagement: { lastLoginDate: "2026-03-24", loginsLast7Days: 5, loginsLast30Days: 19, trend: "stable" },
    tickets: [],
  },
  {
    id: "cl-014",
    name: "Irongate Acquisitions",
    status: "green",
    lifecycleStage: "active",
    assignedTo: "Mike Torres",
    lastContactDate: "2026-03-21",
    startDate: "2025-10-30",
    monthlyValue: 2200,
    statusSince: "2026-03-10",
    onboarding: null,
    engagement: { lastLoginDate: "2026-03-23", loginsLast7Days: 3, loginsLast30Days: 14, trend: "stable" },
    tickets: [],
  },
  {
    id: "cl-015",
    name: "Silverline Property Group",
    status: "green",
    lifecycleStage: "active",
    assignedTo: "Jessica Park",
    lastContactDate: "2026-03-24",
    startDate: "2025-08-03",
    monthlyValue: 2600,
    statusSince: "2026-02-08",
    onboarding: null,
    engagement: { lastLoginDate: "2026-03-24", loginsLast7Days: 6, loginsLast30Days: 22, trend: "growing" },
    tickets: [],
  },
  {
    id: "cl-016",
    name: "Redwood Real Estate Fund",
    status: "green",
    lifecycleStage: "active",
    assignedTo: "Sarah Chen",
    lastContactDate: "2026-03-22",
    startDate: "2025-04-28",
    monthlyValue: 4800,
    statusSince: "2026-01-18",
    onboarding: null,
    engagement: { lastLoginDate: "2026-03-24", loginsLast7Days: 5, loginsLast30Days: 20, trend: "stable" },
    tickets: [],
  },
  {
    id: "cl-017",
    name: "Granite Peak Investments",
    status: "green",
    lifecycleStage: "active",
    assignedTo: "David Kim",
    lastContactDate: "2026-03-23",
    startDate: "2025-12-01",
    monthlyValue: 1400,
    statusSince: "2026-03-01",
    onboarding: null,
    engagement: { lastLoginDate: "2026-03-23", loginsLast7Days: 3, loginsLast30Days: 11, trend: "stable" },
    tickets: [],
  },
  {
    id: "cl-018",
    name: "Beacon Hill REI",
    status: "green",
    lifecycleStage: "active",
    assignedTo: "Mike Torres",
    lastContactDate: "2026-03-22",
    startDate: "2025-06-05",
    monthlyValue: 3200,
    statusSince: "2026-02-22",
    onboarding: null,
    engagement: { lastLoginDate: "2026-03-24", loginsLast7Days: 4, loginsLast30Days: 17, trend: "stable" },
    tickets: [],
  },
  {
    id: "cl-019",
    name: "Compass Point Capital",
    status: "green",
    lifecycleStage: "active",
    assignedTo: "Amanda Rivera",
    lastContactDate: "2026-03-23",
    startDate: "2025-11-20",
    monthlyValue: 1800,
    statusSince: "2026-03-08",
    onboarding: null,
    engagement: { lastLoginDate: "2026-03-24", loginsLast7Days: 4, loginsLast30Days: 15, trend: "stable" },
    tickets: [],
  },
  {
    id: "cl-020",
    name: "Sterling Equity Holdings",
    status: "green",
    lifecycleStage: "active",
    assignedTo: "Sarah Chen",
    lastContactDate: "2026-03-24",
    startDate: "2025-07-08",
    monthlyValue: 3000,
    statusSince: "2026-01-30",
    onboarding: null,
    engagement: { lastLoginDate: "2026-03-24", loginsLast7Days: 5, loginsLast30Days: 19, trend: "stable" },
    tickets: [],
  },
  {
    id: "cl-021",
    name: "Vanguard Property Trust",
    status: "green",
    lifecycleStage: "active",
    assignedTo: "Jessica Park",
    lastContactDate: "2026-03-21",
    startDate: "2025-09-12",
    monthlyValue: 2400,
    statusSince: "2026-02-18",
    onboarding: null,
    engagement: { lastLoginDate: "2026-03-23", loginsLast7Days: 3, loginsLast30Days: 13, trend: "stable" },
    tickets: [],
  },
  {
    id: "cl-022",
    name: "Atlas REI Ventures",
    status: "green",
    lifecycleStage: "active",
    assignedTo: "David Kim",
    lastContactDate: "2026-03-22",
    startDate: "2025-10-15",
    monthlyValue: 2000,
    statusSince: "2026-03-02",
    onboarding: null,
    engagement: { lastLoginDate: "2026-03-23", loginsLast7Days: 4, loginsLast30Days: 16, trend: "stable" },
    tickets: [],
  },

  // === YELLOW / AT-RISK CLIENTS (7) ===
  {
    id: "cl-023",
    name: "Horizon Land Partners",
    status: "yellow",
    lifecycleStage: "at-risk",
    assignedTo: "Mike Torres",
    lastContactDate: "2026-03-19",
    startDate: "2025-07-01",
    monthlyValue: 2600,
    statusSince: "2026-03-15",
    onboarding: null,
    engagement: { lastLoginDate: "2026-03-20", loginsLast7Days: 1, loginsLast30Days: 8, trend: "declining" },
    tickets: [
      { id: "tk-004", subject: "Data sync not working", category: "technical", status: "open", priority: "high", createdDate: "2026-03-20T08:00:00Z", resolvedDate: null, assignedTo: "Mike Torres" },
    ],
  },
  {
    id: "cl-024",
    name: "Legacy Home Buyers",
    status: "yellow",
    lifecycleStage: "at-risk",
    assignedTo: "Jessica Park",
    lastContactDate: "2026-03-18",
    startDate: "2025-08-22",
    monthlyValue: 2200,
    statusSince: "2026-03-12",
    onboarding: null,
    engagement: { lastLoginDate: "2026-03-19", loginsLast7Days: 1, loginsLast30Days: 6, trend: "declining" },
    tickets: [],
  },
  {
    id: "cl-025",
    name: "Meridian Asset Group",
    status: "yellow",
    lifecycleStage: "at-risk",
    assignedTo: "Sarah Chen",
    lastContactDate: "2026-03-20",
    startDate: "2025-06-15",
    monthlyValue: 3000,
    statusSince: "2026-03-18",
    onboarding: null,
    engagement: { lastLoginDate: "2026-03-21", loginsLast7Days: 2, loginsLast30Days: 9, trend: "declining" },
    tickets: [
      { id: "tk-005", subject: "Billing discrepancy", category: "billing", status: "open", priority: "medium", createdDate: "2026-03-19T11:00:00Z", resolvedDate: null, assignedTo: "Sarah Chen" },
    ],
  },
  {
    id: "cl-026",
    name: "Oakmont Realty Investments",
    status: "yellow",
    lifecycleStage: "at-risk",
    assignedTo: "David Kim",
    lastContactDate: "2026-03-17",
    startDate: "2025-09-28",
    monthlyValue: 1800,
    statusSince: "2026-03-10",
    onboarding: null,
    engagement: { lastLoginDate: "2026-03-18", loginsLast7Days: 1, loginsLast30Days: 5, trend: "declining" },
    tickets: [
      { id: "tk-006", subject: "Performance issues on dashboard", category: "technical", status: "in-progress", priority: "high", createdDate: "2026-03-17T15:00:00Z", resolvedDate: null, assignedTo: "David Kim" },
    ],
  },
  {
    id: "cl-027",
    name: "Pinnacle REI Corp",
    status: "yellow",
    lifecycleStage: "active",
    assignedTo: "Mike Torres",
    lastContactDate: "2026-03-19",
    startDate: "2025-11-05",
    monthlyValue: 2000,
    statusSince: "2026-03-16",
    onboarding: null,
    engagement: { lastLoginDate: "2026-03-21", loginsLast7Days: 2, loginsLast30Days: 10, trend: "declining" },
    tickets: [],
  },
  {
    id: "cl-028",
    name: "Lakeview Property Fund",
    status: "yellow",
    lifecycleStage: "active",
    assignedTo: "Amanda Rivera",
    lastContactDate: "2026-03-18",
    startDate: "2025-10-20",
    monthlyValue: 1600,
    statusSince: "2026-03-14",
    onboarding: null,
    engagement: { lastLoginDate: "2026-03-20", loginsLast7Days: 1, loginsLast30Days: 7, trend: "declining" },
    tickets: [
      { id: "tk-007", subject: "Need training on new features", category: "general", status: "open", priority: "medium", createdDate: "2026-03-18T10:00:00Z", resolvedDate: null, assignedTo: "Amanda Rivera" },
    ],
  },
  {
    id: "cl-029",
    name: "Prairie Wind Holdings",
    status: "yellow",
    lifecycleStage: "active",
    assignedTo: "Jessica Park",
    lastContactDate: "2026-03-20",
    startDate: "2025-05-10",
    monthlyValue: 3400,
    statusSince: "2026-03-17",
    onboarding: null,
    engagement: { lastLoginDate: "2026-03-22", loginsLast7Days: 2, loginsLast30Days: 11, trend: "stable" },
    tickets: [],
  },

  // === RED / CRITICAL CLIENTS (3) ===
  {
    id: "cl-030",
    name: "Westfield REI Group",
    status: "red",
    lifecycleStage: "at-risk",
    assignedTo: "Sarah Chen",
    lastContactDate: "2026-03-15",
    startDate: "2025-05-22",
    monthlyValue: 3800,
    statusSince: "2026-03-10",
    onboarding: null,
    engagement: { lastLoginDate: "2026-03-16", loginsLast7Days: 0, loginsLast30Days: 3, trend: "declining" },
    tickets: [
      { id: "tk-008", subject: "Service outage affecting transfers", category: "technical", status: "open", priority: "high", createdDate: "2026-03-14T09:00:00Z", resolvedDate: null, assignedTo: "Sarah Chen" },
      { id: "tk-009", subject: "Requesting contract review", category: "billing", status: "open", priority: "high", createdDate: "2026-03-16T14:00:00Z", resolvedDate: null, assignedTo: "Sarah Chen" },
    ],
  },
  {
    id: "cl-031",
    name: "Canyon Creek Capital",
    status: "red",
    lifecycleStage: "at-risk",
    assignedTo: "Mike Torres",
    lastContactDate: "2026-03-14",
    startDate: "2025-06-30",
    monthlyValue: 2800,
    statusSince: "2026-03-08",
    onboarding: null,
    engagement: { lastLoginDate: "2026-03-15", loginsLast7Days: 0, loginsLast30Days: 2, trend: "declining" },
    tickets: [
      { id: "tk-010", subject: "Missing transaction records", category: "technical", status: "open", priority: "high", createdDate: "2026-03-13T16:00:00Z", resolvedDate: null, assignedTo: "Mike Torres" },
    ],
  },
  {
    id: "cl-032",
    name: "Blackstone Ridge LLC",
    status: "red",
    lifecycleStage: "at-risk",
    assignedTo: "David Kim",
    lastContactDate: "2026-03-16",
    startDate: "2025-01-15",
    monthlyValue: 4400,
    statusSince: "2026-03-16",
    onboarding: null,
    engagement: { lastLoginDate: "2026-03-17", loginsLast7Days: 0, loginsLast30Days: 4, trend: "declining" },
    tickets: [
      { id: "tk-011", subject: "Unhappy with recent changes", category: "general", status: "open", priority: "high", createdDate: "2026-03-16T08:00:00Z", resolvedDate: null, assignedTo: "David Kim" },
    ],
  },

  // === ONBOARDING CLIENTS (6) ===
  {
    id: "cl-033",
    name: "Harmony Real Estate Co",
    status: "green",
    lifecycleStage: "onboarding",
    assignedTo: "Amanda Rivera",
    lastContactDate: "2026-03-24",
    startDate: "2026-03-22",
    monthlyValue: 2200,
    statusSince: "2026-03-22",
    onboarding: {
      currentStage: "kickoff",
      stageEnteredDate: "2026-03-22",
      stageHistory: [
        { stage: "kickoff", enteredDate: "2026-03-22", completedDate: null },
      ],
      totalDaysInOnboarding: 2,
    },
    engagement: { lastLoginDate: "2026-03-24", loginsLast7Days: 3, loginsLast30Days: 3, trend: "growing" },
    tickets: [],
  },
  {
    id: "cl-034",
    name: "Emerald City Investors",
    status: "green",
    lifecycleStage: "onboarding",
    assignedTo: "Jessica Park",
    lastContactDate: "2026-03-23",
    startDate: "2026-03-21",
    monthlyValue: 2800,
    statusSince: "2026-03-21",
    onboarding: {
      currentStage: "setup",
      stageEnteredDate: "2026-03-22",
      stageHistory: [
        { stage: "kickoff", enteredDate: "2026-03-21", completedDate: "2026-03-22" },
        { stage: "setup", enteredDate: "2026-03-22", completedDate: null },
      ],
      totalDaysInOnboarding: 3,
    },
    engagement: { lastLoginDate: "2026-03-23", loginsLast7Days: 3, loginsLast30Days: 3, trend: "growing" },
    tickets: [],
  },
  {
    id: "cl-035",
    name: "Titan Property Advisors",
    status: "green",
    lifecycleStage: "onboarding",
    assignedTo: "Mike Torres",
    lastContactDate: "2026-03-24",
    startDate: "2026-03-20",
    monthlyValue: 3000,
    statusSince: "2026-03-20",
    onboarding: {
      currentStage: "setup",
      stageEnteredDate: "2026-03-22",
      stageHistory: [
        { stage: "kickoff", enteredDate: "2026-03-20", completedDate: "2026-03-21" },
        { stage: "setup", enteredDate: "2026-03-22", completedDate: null },
      ],
      totalDaysInOnboarding: 4,
    },
    engagement: { lastLoginDate: "2026-03-24", loginsLast7Days: 4, loginsLast30Days: 4, trend: "growing" },
    tickets: [
      { id: "tk-012", subject: "Setup configuration questions", category: "onboarding", status: "in-progress", priority: "medium", createdDate: "2026-03-22T10:00:00Z", resolvedDate: null, assignedTo: "Mike Torres" },
    ],
  },
  {
    id: "cl-036",
    name: "Maple Leaf REI",
    status: "yellow",
    lifecycleStage: "onboarding",
    assignedTo: "Sarah Chen",
    lastContactDate: "2026-03-23",
    startDate: "2026-03-18",
    monthlyValue: 2400,
    statusSince: "2026-03-22",
    onboarding: {
      currentStage: "training",
      stageEnteredDate: "2026-03-22",
      stageHistory: [
        { stage: "kickoff", enteredDate: "2026-03-18", completedDate: "2026-03-19" },
        { stage: "setup", enteredDate: "2026-03-19", completedDate: "2026-03-21" },
        { stage: "training", enteredDate: "2026-03-22", completedDate: null },
      ],
      totalDaysInOnboarding: 6,
    },
    engagement: { lastLoginDate: "2026-03-23", loginsLast7Days: 5, loginsLast30Days: 5, trend: "growing" },
    tickets: [
      { id: "tk-013", subject: "Training materials unclear", category: "onboarding", status: "open", priority: "medium", createdDate: "2026-03-23T09:00:00Z", resolvedDate: null, assignedTo: "Sarah Chen" },
    ],
  },
  {
    id: "cl-037",
    name: "Aspen Grove Holdings",
    status: "green",
    lifecycleStage: "onboarding",
    assignedTo: "David Kim",
    lastContactDate: "2026-03-24",
    startDate: "2026-03-19",
    monthlyValue: 3200,
    statusSince: "2026-03-19",
    onboarding: {
      currentStage: "training",
      stageEnteredDate: "2026-03-23",
      stageHistory: [
        { stage: "kickoff", enteredDate: "2026-03-19", completedDate: "2026-03-20" },
        { stage: "setup", enteredDate: "2026-03-20", completedDate: "2026-03-22" },
        { stage: "training", enteredDate: "2026-03-23", completedDate: null },
      ],
      totalDaysInOnboarding: 5,
    },
    engagement: { lastLoginDate: "2026-03-24", loginsLast7Days: 5, loginsLast30Days: 5, trend: "growing" },
    tickets: [],
  },
  {
    id: "cl-038",
    name: "Iron Bridge Capital",
    status: "green",
    lifecycleStage: "onboarding",
    assignedTo: "Amanda Rivera",
    lastContactDate: "2026-03-24",
    startDate: "2026-03-17",
    monthlyValue: 2600,
    statusSince: "2026-03-17",
    onboarding: {
      currentStage: "go-live",
      stageEnteredDate: "2026-03-23",
      stageHistory: [
        { stage: "kickoff", enteredDate: "2026-03-17", completedDate: "2026-03-18" },
        { stage: "setup", enteredDate: "2026-03-18", completedDate: "2026-03-20" },
        { stage: "training", enteredDate: "2026-03-20", completedDate: "2026-03-22" },
        { stage: "go-live", enteredDate: "2026-03-23", completedDate: null },
      ],
      totalDaysInOnboarding: 7,
    },
    engagement: { lastLoginDate: "2026-03-24", loginsLast7Days: 6, loginsLast30Days: 6, trend: "growing" },
    tickets: [],
  },
];

// ─── Helper Functions ─────────────────────────────────────────

const TODAY = new Date("2026-03-24");

export function daysBetween(dateStr1, dateStr2) {
  const d1 = new Date(dateStr1);
  const d2 = new Date(dateStr2 || TODAY);
  return Math.floor((d2 - d1) / (1000 * 60 * 60 * 24));
}

export function getClientsByStatus(status) {
  if (!status || status === "all") return clients;
  return clients.filter((c) => c.status === status);
}

export function getOnboardingClients() {
  return clients.filter((c) => c.onboarding !== null);
}

export function getChurnRiskClients() {
  const avgChurnDays = 67;
  return clients.filter((c) => {
    if (c.lifecycleStage === "onboarding") return false;
    const daysSinceStart = daysBetween(c.startDate, TODAY);
    const nearChurnTimeline =
      (c.status === "yellow" || c.status === "red") && daysSinceStart >= avgChurnDays - 14;
    const decliningEngagement = c.engagement.trend === "declining";
    const hasOldTickets = c.tickets.some((t) => {
      if (t.status === "resolved") return false;
      const hoursOpen = (TODAY - new Date(t.createdDate)) / (1000 * 60 * 60);
      return hoursOpen > 48;
    });
    const redTooLong = c.status === "red" && daysBetween(c.statusSince, TODAY) > 7;

    return nearChurnTimeline || decliningEngagement || hasOldTickets || redTooLong;
  });
}

export function getChurnRiskReasons(client) {
  const avgChurnDays = 67;
  const reasons = [];
  const daysSinceStart = daysBetween(client.startDate, TODAY);
  if ((client.status === "yellow" || client.status === "red") && daysSinceStart >= avgChurnDays - 14)
    reasons.push("Near Churn Timeline");
  if (client.engagement.trend === "declining") reasons.push("Declining Engagement");
  const hasOldTickets = client.tickets.some((t) => {
    if (t.status === "resolved") return false;
    const hoursOpen = (TODAY - new Date(t.createdDate)) / (1000 * 60 * 60);
    return hoursOpen > 48;
  });
  if (hasOldTickets) reasons.push("Ticket >48h");
  if (client.status === "red" && daysBetween(client.statusSince, TODAY) > 7) reasons.push("Red >7 Days");
  return reasons;
}

export function getTicketStats() {
  const allTickets = clients.flatMap((c) => c.tickets);
  const open = allTickets.filter((t) => t.status !== "resolved");
  const resolved = allTickets.filter((t) => t.status === "resolved");
  const avgResolutionHours =
    resolved.length > 0
      ? resolved.reduce((sum, t) => {
          const hours = (new Date(t.resolvedDate) - new Date(t.createdDate)) / (1000 * 60 * 60);
          return sum + hours;
        }, 0) / resolved.length
      : 0;

  const byCategory = {};
  allTickets.forEach((t) => {
    byCategory[t.category] = (byCategory[t.category] || 0) + 1;
  });

  return {
    total: allTickets.length,
    open: open.length,
    resolved: resolved.length,
    avgResolutionHours: Math.round(avgResolutionHours * 10) / 10,
    byCategory: Object.entries(byCategory).map(([name, count]) => ({ name, count })),
  };
}

export function getTeamWorkload() {
  const workload = {};
  clients.forEach((c) => {
    c.tickets.forEach((t) => {
      if (t.status !== "resolved") {
        workload[t.assignedTo] = (workload[t.assignedTo] || 0) + 1;
      }
    });
  });
  return Object.entries(workload).map(([name, tickets]) => ({ name, tickets }));
}

export function getSortedClients(status) {
  const filtered = getClientsByStatus(status);
  const statusOrder = { red: 0, yellow: 1, green: 2 };
  return [...filtered].sort((a, b) => {
    const statusDiff = statusOrder[a.status] - statusOrder[b.status];
    if (statusDiff !== 0) return statusDiff;
    return daysBetween(b.lastContactDate, TODAY) - daysBetween(a.lastContactDate, TODAY);
  });
}

export function getHealthCounts() {
  const counts = { green: 0, yellow: 0, red: 0 };
  clients.forEach((c) => { counts[c.status]++; });
  return counts;
}

export function getAvgOnboardingDays() {
  const onboarding = getOnboardingClients();
  if (onboarding.length === 0) return 0;
  const total = onboarding.reduce((sum, c) => sum + c.onboarding.totalDaysInOnboarding, 0);
  return Math.round((total / onboarding.length) * 10) / 10;
}
