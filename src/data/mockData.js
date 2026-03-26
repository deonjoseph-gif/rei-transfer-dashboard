export const dashboardData = {
  lastUpdated: "2026-03-24T08:00:00Z",

  revenue: {
    currentMonth: 82400,
    target: 100000,
    previousMonth: 76800,
    byStream: [
      { name: "Core Service", value: 58200 },
      { name: "Upsells", value: 14800 },
      { name: "Referrals", value: 9400 },
    ],
    trailing3Months: [
      { month: "Jan", revenue: 71200 },
      { month: "Feb", revenue: 76800 },
      { month: "Mar", revenue: 82400 },
    ],
    cashFlow: {
      cashIn: 82400,
      cashOut: 61300,
      netPosition: 21100,
    },
  },

  pipeline: {
    activeLeads: 47,
    bookedCalls: 18,
    dealsClosed: 6,
    conversionRate: 33.3,
    costPerDeal: 1420,
    costPerAcquisition: 890,
    funnel: [
      { stage: "Leads", count: 47 },
      { stage: "Booked", count: 18 },
      { stage: "Closed", count: 6 },
    ],
  },

  clients: {
    totalActive: 38,
    health: { green: 28, yellow: 7, red: 3 },
    avgOnboardingDays: 3.2,
    onboardingTarget: 4,
    avgResponseSeconds: 24,
    responseTarget: 30,
    churnRate: 4.2,
    avgChurnTimelineDays: 67,
  },

  marketing: {
    totalSpend: 8520,
    channels: [
      { name: "Facebook", spend: 3200, leads: 19, cpl: 168 },
      { name: "Google", spend: 2800, leads: 12, cpl: 233 },
      { name: "YouTube", spend: 1520, leads: 9, cpl: 169 },
      { name: "Referrals", spend: 1000, leads: 7, cpl: 143 },
    ],
    youtube: {
      subscribers: 2840,
      viewsThisMonth: 18400,
      leadsAttributed: 9,
    },
  },

  team: {
    ticketsOpen: 12,
    ticketsResolvedThisWeek: 43,
    avgResolutionHours: 4.2,
    messagesWithin30Seconds: 87,
  },
};
