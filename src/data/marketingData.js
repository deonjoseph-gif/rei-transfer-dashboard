// Marketing Attribution Dashboard — Mock Data & Helpers
// Models ~$8K-$12K/month ad spend across Meta + YouTube
// ~30-40 booked appointments at ~$300 cost, 33% show rate
// Imports referral data from salesPipelineData for cross-dashboard consistency

import { referralLog, referralSources, leads, weeklyMetrics, monthlyRevenue } from './salesPipelineData';

// ─── Platform Budget Config ─────────────────────────────────────────────
export const budgetConfig = {
  monthlyBudget: 10000,
  metaBudget: 6500,
  youtubeBudget: 3500,
};

// ─── Daily Spend Data (March 2026) ──────────────────────────────────────
// Meta ~65% of spend, YouTube ~35%
export const dailySpend = [
  { date: '2026-03-01', meta: 195, youtube: 105, total: 300 },
  { date: '2026-03-02', meta: 210, youtube: 110, total: 320 },
  { date: '2026-03-03', meta: 225, youtube: 120, total: 345 },
  { date: '2026-03-04', meta: 200, youtube: 100, total: 300 },
  { date: '2026-03-05', meta: 215, youtube: 115, total: 330 },
  { date: '2026-03-06', meta: 230, youtube: 125, total: 355 },
  { date: '2026-03-07', meta: 190, youtube: 95, total: 285 },
  { date: '2026-03-08', meta: 205, youtube: 108, total: 313 },
  { date: '2026-03-09', meta: 220, youtube: 118, total: 338 },
  { date: '2026-03-10', meta: 235, youtube: 128, total: 363 },
  { date: '2026-03-11', meta: 198, youtube: 102, total: 300 },
  { date: '2026-03-12', meta: 212, youtube: 112, total: 324 },
  { date: '2026-03-13', meta: 228, youtube: 122, total: 350 },
  { date: '2026-03-14', meta: 185, youtube: 90, total: 275 },
  { date: '2026-03-15', meta: 208, youtube: 108, total: 316 },
  { date: '2026-03-16', meta: 222, youtube: 118, total: 340 },
  { date: '2026-03-17', meta: 240, youtube: 130, total: 370 },
  { date: '2026-03-18', meta: 195, youtube: 100, total: 295 },
  { date: '2026-03-19', meta: 215, youtube: 110, total: 325 },
  { date: '2026-03-20', meta: 230, youtube: 125, total: 355 },
  { date: '2026-03-21', meta: 200, youtube: 105, total: 305 },
  { date: '2026-03-22', meta: 218, youtube: 115, total: 333 },
  { date: '2026-03-23', meta: 225, youtube: 120, total: 345 },
  { date: '2026-03-24', meta: 210, youtube: 112, total: 322 },
];

// ─── Weekly Spend Breakdown by Platform ─────────────────────────────────
export const weeklySpendByPlatform = [
  { week: 'W4 Jan', weekStart: '2026-01-26', meta: 1365, youtube: 735, total: 2100 },
  { week: 'W1 Feb', weekStart: '2026-02-02', meta: 1430, youtube: 770, total: 2200 },
  { week: 'W2 Feb', weekStart: '2026-02-09', meta: 1398, youtube: 752, total: 2150 },
  { week: 'W3 Feb', weekStart: '2026-02-16', meta: 1495, youtube: 805, total: 2300 },
  { week: 'W4 Feb', weekStart: '2026-02-23', meta: 1365, youtube: 735, total: 2100 },
  { week: 'W1 Mar', weekStart: '2026-03-02', meta: 1463, youtube: 787, total: 2250 },
  { week: 'W2 Mar', weekStart: '2026-03-09', meta: 1365, youtube: 735, total: 2100 },
  { week: 'W3 Mar', weekStart: '2026-03-16', meta: 1300, youtube: 700, total: 2000 },
  { week: 'W4 Mar', weekStart: '2026-03-23', meta: 435, youtube: 232, total: 667 },
];

// ─── Meta Campaigns ─────────────────────────────────────────────────────
export const metaCampaigns = [
  {
    id: 'mc-001', name: 'REI Transfer — Lookalike 1%', status: 'active',
    spend: 2180, impressions: 48200, clicks: 1205, leads: 9, booked: 5, showed: 2, closed: 1,
    ctr: 2.50, cpc: 1.81, cpl: 242, cpa: 436, revenue: 7800,
  },
  {
    id: 'mc-002', name: 'REI Transfer — Retargeting', status: 'active',
    spend: 1650, impressions: 22400, clicks: 896, leads: 7, booked: 4, showed: 2, closed: 1,
    ctr: 4.00, cpc: 1.84, cpl: 236, cpa: 413, revenue: 5900,
  },
  {
    id: 'mc-003', name: 'REI Transfer — Broad Interest', status: 'active',
    spend: 1420, impressions: 52800, clicks: 792, leads: 5, booked: 3, showed: 1, closed: 1,
    ctr: 1.50, cpc: 1.79, cpl: 284, cpa: 473, revenue: 8200,
  },
  {
    id: 'mc-004', name: 'REI Transfer — Video Testimonial', status: 'paused',
    spend: 310, impressions: 8100, clicks: 178, leads: 1, booked: 0, showed: 0, closed: 0,
    ctr: 2.20, cpc: 1.74, cpl: 310, cpa: 0, revenue: 0,
  },
];

// ─── YouTube Campaigns ──────────────────────────────────────────────────
export const youtubeCampaigns = [
  {
    id: 'yc-001', name: 'REI Transfer — In-Stream Skippable', status: 'active',
    spend: 1280, impressions: 42000, views: 18900, clicks: 630, leads: 4, booked: 2, showed: 1, closed: 1,
    vtr: 45.0, ctr: 1.50, cpv: 0.068, cpl: 320, cpa: 640, revenue: 7300,
  },
  {
    id: 'yc-002', name: 'REI Transfer — Discovery Ads', status: 'active',
    spend: 890, impressions: 28500, views: 11400, clicks: 456, leads: 3, booked: 2, showed: 1, closed: 0,
    vtr: 40.0, ctr: 1.60, cpv: 0.078, cpl: 297, cpa: 445, revenue: 0,
  },
  {
    id: 'yc-003', name: 'REI Transfer — Bumper Ads', status: 'active',
    spend: 580, impressions: 64000, views: 64000, clicks: 320, leads: 2, booked: 1, showed: 0, closed: 0,
    vtr: 100.0, ctr: 0.50, cpv: 0.009, cpl: 290, cpa: 580, revenue: 0,
  },
];

// ─── Meta CAPI Pipeline Event Mapping ───────────────────────────────────
export const capiEventMapping = [
  {
    pipelineStage: 'New Lead',
    metaEvent: 'Lead',
    description: 'Fires when a new lead enters the CRM',
    status: 'active',
    matchRate: 92,
    lastFired: '2026-03-24T14:32:00',
    eventsLast24h: 4,
    eventsLast7d: 14,
  },
  {
    pipelineStage: 'Triaged',
    metaEvent: 'CompleteRegistration',
    description: 'Fires when lead is qualified and triaged',
    status: 'active',
    matchRate: 88,
    lastFired: '2026-03-24T11:15:00',
    eventsLast24h: 3,
    eventsLast7d: 12,
  },
  {
    pipelineStage: 'Booked',
    metaEvent: 'Schedule',
    description: 'Fires when appointment is booked',
    status: 'active',
    matchRate: 85,
    lastFired: '2026-03-23T16:45:00',
    eventsLast24h: 1,
    eventsLast7d: 8,
  },
  {
    pipelineStage: 'Showed',
    metaEvent: 'ViewContent',
    description: 'Fires when lead shows up to call',
    status: 'active',
    matchRate: 91,
    lastFired: '2026-03-22T10:30:00',
    eventsLast24h: 0,
    eventsLast7d: 4,
  },
  {
    pipelineStage: 'Closed Won',
    metaEvent: 'Purchase',
    description: 'Fires when deal is closed with revenue value',
    status: 'warning',
    matchRate: 78,
    lastFired: '2026-03-20T15:22:00',
    eventsLast24h: 0,
    eventsLast7d: 3,
    error: 'Match rate below 80% threshold — check email hashing',
  },
  {
    pipelineStage: 'Closed Lost',
    metaEvent: null,
    description: 'No event configured for lost deals',
    status: 'inactive',
    matchRate: null,
    lastFired: null,
    eventsLast24h: 0,
    eventsLast7d: 0,
    error: 'Consider adding a custom event for optimization signals',
  },
];

// ─── Attribution Breakdown by Month ─────────────────────────────────────
export const attributionByMonth = [
  {
    month: 'Jan', total: 71200,
    fullyAttributed: 28480, // 40%
    partiallyAttributed: 7120, // 10%
    unattributed: 35600, // 50%
  },
  {
    month: 'Feb', total: 76800,
    fullyAttributed: 34560, // 45%
    partiallyAttributed: 7680, // 10%
    unattributed: 34560, // 45%
  },
  {
    month: 'Mar', total: 82400,
    fullyAttributed: 41200, // 50%
    partiallyAttributed: 8240, // 10%
    unattributed: 32960, // 40%
  },
];

// ─── Tracking Adoption Rate (weekly % of new leads with full attribution) ─
export const trackingAdoptionWeekly = [
  { week: 'W4 Jan', rate: 38 },
  { week: 'W1 Feb', rate: 42 },
  { week: 'W2 Feb', rate: 45 },
  { week: 'W3 Feb', rate: 48 },
  { week: 'W4 Feb', rate: 52 },
  { week: 'W1 Mar', rate: 55 },
  { week: 'W2 Mar', rate: 60 },
  { week: 'W3 Mar', rate: 65 },
  { week: 'W4 Mar', rate: 68 },
];

// ─── Helper Functions ───────────────────────────────────────────────────

export function getMonthToDateSpend() {
  const totalMeta = dailySpend.reduce((s, d) => s + d.meta, 0);
  const totalYoutube = dailySpend.reduce((s, d) => s + d.youtube, 0);
  const total = totalMeta + totalYoutube;
  const daysElapsed = dailySpend.length;
  const daysInMonth = 31;
  const projectedTotal = Math.round((total / daysElapsed) * daysInMonth);
  const dailyAvg = Math.round(total / daysElapsed);
  const budgetPct = Math.round((total / budgetConfig.monthlyBudget) * 100);
  const burnRate = Math.round((total / daysElapsed) * daysInMonth);

  return {
    totalMeta, totalYoutube, total,
    daysElapsed, daysInMonth,
    projectedTotal, dailyAvg, budgetPct,
    burnRate,
    metaBudgetPct: Math.round((totalMeta / budgetConfig.metaBudget) * 100),
    youtubeBudgetPct: Math.round((totalYoutube / budgetConfig.youtubeBudget) * 100),
    onTrack: burnRate <= budgetConfig.monthlyBudget * 1.05,
    pacing: burnRate > budgetConfig.monthlyBudget * 1.05 ? 'ahead' : burnRate < budgetConfig.monthlyBudget * 0.95 ? 'behind' : 'on-track',
  };
}

export function getChannelPerformance() {
  const marchLeads = leads.filter(l => l.createdDate.startsWith('2026-03'));
  const marchClosed = leads.filter(l => l.stage === 'Closed Won' && l.closedDate && l.closedDate.startsWith('2026-03'));
  const marchLost = leads.filter(l => l.stage === 'Closed Lost' && l.closedDate && l.closedDate.startsWith('2026-03'));
  const marchBooked = leads.filter(l => l.bookedCallDate && l.bookedCallDate.startsWith('2026-03'));

  const metaSpend = getMonthToDateSpend().totalMeta;
  const ytSpend = getMonthToDateSpend().totalYoutube;

  const channels = [
    {
      name: 'Meta Ads',
      leads: marchLeads.filter(l => l.source === 'paid_facebook').length,
      booked: marchBooked.filter(l => l.source === 'paid_facebook').length,
      closed: marchClosed.filter(l => l.source === 'paid_facebook').length,
      revenue: marchClosed.filter(l => l.source === 'paid_facebook').reduce((s, l) => s + l.dealValue, 0),
      spend: metaSpend,
    },
    {
      name: 'YouTube Ads',
      leads: marchLeads.filter(l => l.source === 'paid_youtube').length,
      booked: marchBooked.filter(l => l.source === 'paid_youtube').length,
      closed: marchClosed.filter(l => l.source === 'paid_youtube').length,
      revenue: marchClosed.filter(l => l.source === 'paid_youtube').reduce((s, l) => s + l.dealValue, 0),
      spend: ytSpend,
    },
    {
      name: 'Referrals',
      leads: marchLeads.filter(l => l.source === 'referral').length,
      booked: marchBooked.filter(l => l.source === 'referral').length,
      closed: marchClosed.filter(l => l.source === 'referral').length,
      revenue: marchClosed.filter(l => l.source === 'referral').reduce((s, l) => s + l.dealValue, 0),
      spend: 0,
    },
    {
      name: 'Organic / WOM',
      leads: marchLeads.filter(l => l.source === 'paid_google').length,
      booked: marchBooked.filter(l => l.source === 'paid_google').length,
      closed: marchClosed.filter(l => l.source === 'paid_google').length,
      revenue: marchClosed.filter(l => l.source === 'paid_google').reduce((s, l) => s + l.dealValue, 0),
      spend: 0,
    },
    {
      name: 'Recurring',
      leads: marchLeads.filter(l => l.source === 'recurring').length,
      booked: marchBooked.filter(l => l.source === 'recurring').length,
      closed: marchClosed.filter(l => l.source === 'recurring').length,
      revenue: marchClosed.filter(l => l.source === 'recurring').reduce((s, l) => s + l.dealValue, 0),
      spend: 0,
    },
  ];

  return channels.map(ch => ({
    ...ch,
    cpl: ch.leads > 0 && ch.spend > 0 ? Math.round(ch.spend / ch.leads) : ch.spend > 0 ? '—' : '$0',
    cpa: ch.booked > 0 && ch.spend > 0 ? Math.round(ch.spend / ch.booked) : ch.spend > 0 ? '—' : '$0',
    costPerDeal: ch.closed > 0 && ch.spend > 0 ? Math.round(ch.spend / ch.closed) : ch.spend > 0 ? '—' : '$0',
    roi: ch.spend > 0 ? Math.round(((ch.revenue - ch.spend) / ch.spend) * 100) : ch.revenue > 0 ? '∞' : '—',
  }));
}

export function getReferralIntelligence() {
  const referralDeals = leads.filter(l => l.source === 'referral' && l.stage === 'Closed Won');
  const paidDeals = leads.filter(l => l.source.startsWith('paid_') && l.stage === 'Closed Won');

  const referralAvgDeal = referralDeals.length > 0
    ? Math.round(referralDeals.reduce((s, l) => s + l.dealValue, 0) / referralDeals.length)
    : 0;
  const paidAvgDeal = paidDeals.length > 0
    ? Math.round(paidDeals.reduce((s, l) => s + l.dealValue, 0) / paidDeals.length)
    : 0;

  const totalSpend = getMonthToDateSpend().total;
  const costPerPaidAcquisition = paidDeals.length > 0 ? Math.round(totalSpend / paidDeals.length) : 0;

  // Monthly referral revenue trend
  const referralRevByMonth = monthlyRevenue.map(m => ({
    month: m.month,
    referralRevenue: m.referral,
    totalRevenue: m.total,
    pct: Math.round((m.referral / m.total) * 100),
  }));

  return {
    topSources: referralSources,
    referralAvgDeal,
    paidAvgDeal,
    costPerPaidAcquisition,
    referralRevByMonth,
    totalReferralRevenue: referralDeals.reduce((s, l) => s + l.dealValue, 0),
    totalPaidRevenue: paidDeals.reduce((s, l) => s + l.dealValue, 0),
    referralLog,
  };
}

export function getAttributionGap() {
  const current = attributionByMonth[attributionByMonth.length - 1];
  const fullyPct = Math.round((current.fullyAttributed / current.total) * 100);
  const partialPct = Math.round((current.partiallyAttributed / current.total) * 100);
  const unattributedPct = Math.round((current.unattributed / current.total) * 100);

  // Calculate adoption velocity from tracking data
  const recentAdoption = trackingAdoptionWeekly.slice(-4);
  const weeklyGain = recentAdoption.length >= 2
    ? Math.round((recentAdoption[recentAdoption.length - 1].rate - recentAdoption[0].rate) / (recentAdoption.length - 1))
    : 0;

  // Project weeks to hit 90% attribution (from current ~60% fully attributed rate)
  const currentRate = recentAdoption[recentAdoption.length - 1].rate;
  const targetRate = 90;
  const weeksToTarget = weeklyGain > 0 ? Math.ceil((targetRate - currentRate) / weeklyGain) : null;

  return {
    current: { fullyAttributed: current.fullyAttributed, partiallyAttributed: current.partiallyAttributed, unattributed: current.unattributed, total: current.total },
    pcts: { fully: fullyPct, partial: partialPct, unattributed: unattributedPct },
    trend: attributionByMonth,
    adoptionRate: currentRate,
    weeklyGain,
    weeksToTarget,
    projectedDate: weeksToTarget ? getProjectedDate(weeksToTarget) : null,
    trackingAdoption: trackingAdoptionWeekly,
  };
}

function getProjectedDate(weeksFromNow) {
  const now = new Date('2026-03-24');
  now.setDate(now.getDate() + weeksFromNow * 7);
  return now.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
}

export function getWeeklySummary() {
  const lastWeek = weeklyMetrics[weeklyMetrics.length - 1];
  const trailingWeeks = weeklyMetrics.slice(-4);
  const trailingAvgCPA = Math.round(
    trailingWeeks.reduce((s, w) => s + w.costPerQualifiedCall, 0) / trailingWeeks.length
  );

  const allMetaCampaigns = metaCampaigns.filter(c => c.status === 'active');
  const allYtCampaigns = youtubeCampaigns.filter(c => c.status === 'active');
  const allCampaigns = [...allMetaCampaigns.map(c => ({ ...c, platform: 'Meta' })), ...allYtCampaigns.map(c => ({ ...c, platform: 'YouTube' }))];

  // Best = lowest CPA with at least 1 booking
  const withBookings = allCampaigns.filter(c => c.booked > 0);
  const best = withBookings.sort((a, b) => (a.spend / a.booked) - (b.spend / b.booked))[0];
  const worst = withBookings.sort((a, b) => (b.spend / b.booked) - (a.spend / a.booked))[0];

  // Recommendations based on data
  const recommendations = [];
  allCampaigns.forEach(c => {
    const cpa = c.booked > 0 ? c.spend / c.booked : Infinity;
    if (cpa < 250 && c.booked >= 2) {
      recommendations.push({ action: 'scale', campaign: c.name, platform: c.platform, reason: `CPA $${Math.round(cpa)} — below target` });
    } else if (cpa > 500 || (c.spend > 500 && c.booked === 0)) {
      recommendations.push({ action: 'pause', campaign: c.name, platform: c.platform, reason: cpa === Infinity ? `$${c.spend} spent, 0 bookings` : `CPA $${Math.round(cpa)} — 2.5x target` });
    } else if (c.leads >= 3 && c.booked <= 1) {
      recommendations.push({ action: 'test', campaign: c.name, platform: c.platform, reason: `${c.leads} leads but only ${c.booked} booked — test landing page` });
    }
  });

  return {
    lastWeekSpend: lastWeek.adSpend,
    lastWeekCPA: lastWeek.costPerQualifiedCall,
    trailingAvgCPA,
    cpaDirection: lastWeek.costPerQualifiedCall < trailingAvgCPA ? 'improving' : 'worsening',
    bestCampaign: best ? { name: best.name, platform: best.platform, cpa: Math.round(best.spend / best.booked) } : null,
    worstCampaign: worst ? { name: worst.name, platform: worst.platform, cpa: Math.round(worst.spend / worst.booked) } : null,
    lastWeekBooked: lastWeek.bookedCalls,
    lastWeekShowed: lastWeek.showed,
    lastWeekClosedWon: lastWeek.closedWon,
    lastWeekRevenue: lastWeek.revenue,
    recommendations,
  };
}

// Re-export for convenience
export { referralLog, referralSources, leads, weeklyMetrics, monthlyRevenue };
