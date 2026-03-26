// Referral Partner Portal — Data & Helpers
// Enriches existing referralSources/referralLog from salesPipelineData
// with partner profiles, relationship history, program configuration

import { referralLog, referralSources, leads } from './salesPipelineData';
import { getReferralIntelligence } from './marketingData';

// ─── Partner Profiles ────────────────────────────────────────────────────
// Enriched data for each of the 6 referral sources
export const partnerProfiles = [
  {
    id: 'partner-001',
    name: 'Tom Anderson',
    initials: 'TA',
    type: 'CPA / Accountant',
    company: 'Anderson Tax & Advisory',
    email: 'tom@andersontax.com',
    phone: '(555) 234-8901',
    location: 'Dallas, TX',
    status: 'active',
    tier: 'gold',
    firstReferralDate: '2025-08-12',
    lastReferralDate: '2026-03-24',
    lastContactDate: '2026-03-22',
    avgDealSize: 8917,
    closeRate: 83,
    avgDaysToClose: 22,
    notes: 'Strongest referral partner. Has a large REI client base. Prefers quarterly check-ins over lunch. Mentioned he has 3 more clients who may need transfer services in Q2.',
    tags: ['high-value', 'consistent', 'cpa-network'],
    relationshipLog: [
      { date: '2025-08-12', type: 'referral', note: 'First referral — closed as client' },
      { date: '2025-10-15', type: 'meeting', note: 'Lunch meeting — discussed partnership structure' },
      { date: '2025-12-01', type: 'referral', note: 'Second referral — closed $9.2K' },
      { date: '2026-01-10', type: 'gift', note: 'Sent holiday gift basket — thanked via email' },
      { date: '2026-02-05', type: 'referral', note: 'Rachel Torres — closed $11.2K (highest deal)' },
      { date: '2026-02-15', type: 'referral', note: 'Marcus Johnson — closed $9.5K' },
      { date: '2026-03-05', type: 'referral', note: 'Daniel Ortiz — $8.5K pending' },
      { date: '2026-03-18', type: 'referral', note: 'Omar Hassan — $7.2K in triage' },
      { date: '2026-03-22', type: 'call', note: 'Quarterly check-in — mentioned 3 more leads coming in Q2' },
      { date: '2026-03-24', type: 'referral', note: 'Sophia Martinez — $7.1K new lead' },
    ],
  },
  {
    id: 'partner-002',
    name: 'Lisa Chen',
    initials: 'LC',
    type: 'Real Estate Attorney',
    company: 'Chen & Associates Law',
    email: 'lisa@chenlaw.com',
    phone: '(555) 345-6789',
    location: 'Austin, TX',
    status: 'active',
    tier: 'gold',
    firstReferralDate: '2025-09-20',
    lastReferralDate: '2026-03-20',
    lastContactDate: '2026-03-20',
    avgDealSize: 8450,
    closeRate: 75,
    avgDaysToClose: 24,
    notes: 'Specializes in REI closings. Great pipeline of investors needing transfer services. Very responsive to emails. Hosts monthly REI networking events we should attend.',
    tags: ['legal-network', 'high-value', 'event-host'],
    relationshipLog: [
      { date: '2025-09-20', type: 'referral', note: 'First referral via networking event' },
      { date: '2025-11-05', type: 'meeting', note: 'Coffee meeting — discussed mutual client overlap' },
      { date: '2026-01-15', type: 'event', note: 'Spoke at her monthly REI networking event' },
      { date: '2026-02-10', type: 'referral', note: 'David Chen — closed $8.2K' },
      { date: '2026-02-20', type: 'referral', note: 'Michelle Foster — closed $9.1K' },
      { date: '2026-03-20', type: 'referral', note: 'Lisa Tran — $8.3K in triage' },
    ],
  },
  {
    id: 'partner-003',
    name: 'Mike Patterson',
    initials: 'MP',
    type: 'Property Manager',
    company: 'Patterson Property Management',
    email: 'mike@pattersonpm.com',
    phone: '(555) 456-7890',
    location: 'Houston, TX',
    status: 'active',
    tier: 'silver',
    firstReferralDate: '2025-11-01',
    lastReferralDate: '2026-03-21',
    lastContactDate: '2026-03-15',
    avgDealSize: 7850,
    closeRate: 67,
    avgDaysToClose: 26,
    notes: 'Manages 200+ rental units for REI investors. Good referral quality but sometimes sends leads that are too early-stage. Worth nurturing — huge potential upside.',
    tags: ['property-management', 'growing'],
    relationshipLog: [
      { date: '2025-11-01', type: 'referral', note: 'First referral — found us through industry conference' },
      { date: '2026-01-20', type: 'call', note: 'Intro call — discussed his investor client base' },
      { date: '2026-02-12', type: 'referral', note: 'Amanda Rivera — closed $8.8K' },
      { date: '2026-03-08', type: 'referral', note: 'Jason Lee — $7.6K showed, pending close' },
      { date: '2026-03-15', type: 'email', note: 'Follow-up email on partnership formalization' },
      { date: '2026-03-21', type: 'referral', note: 'Angela Watts — $7.5K in triage' },
    ],
  },
  {
    id: 'partner-004',
    name: 'Sandra Wells',
    initials: 'SW',
    type: 'REI Coach / Educator',
    company: 'Wells Wealth Academy',
    email: 'sandra@wellswealth.com',
    phone: '(555) 567-8901',
    location: 'Phoenix, AZ',
    status: 'active',
    tier: 'silver',
    firstReferralDate: '2025-12-15',
    lastReferralDate: '2026-03-23',
    lastContactDate: '2026-03-10',
    avgDealSize: 8433,
    closeRate: 67,
    avgDaysToClose: 20,
    notes: 'Runs a coaching program with 50+ active students. High-value referrals from her advanced students. Interested in co-marketing or affiliate deal. Follow up on affiliate proposal.',
    tags: ['educator', 'high-potential', 'co-marketing'],
    relationshipLog: [
      { date: '2025-12-15', type: 'referral', note: 'First referral — student of her coaching program' },
      { date: '2026-01-05', type: 'meeting', note: 'Zoom call to discuss partnership' },
      { date: '2026-02-10', type: 'email', note: 'Sent co-marketing proposal draft' },
      { date: '2026-03-04', type: 'referral', note: 'Eric Simmons — $9.2K showed, pending close' },
      { date: '2026-03-10', type: 'call', note: 'Follow-up on affiliate proposal — interested but wants to see Q1 results' },
      { date: '2026-03-12', type: 'referral', note: 'William Chang — $7.4K booked' },
      { date: '2026-03-23', type: 'referral', note: 'Nathan Cole — $8.7K new lead' },
    ],
  },
  {
    id: 'partner-005',
    name: 'Dave Morrison',
    initials: 'DM',
    type: 'Real Estate Agent',
    company: 'Morrison Realty Group',
    email: 'dave@morrisonrealty.com',
    phone: '(555) 678-9012',
    location: 'San Antonio, TX',
    status: 'at-risk',
    tier: 'bronze',
    firstReferralDate: '2026-01-10',
    lastReferralDate: '2026-03-11',
    lastContactDate: '2026-02-28',
    avgDealSize: 7150,
    closeRate: 50,
    avgDaysToClose: 28,
    notes: 'Only 2 referrals so far. Lost one deal (Jennifer Walsh went with competitor). Has potential but engagement is declining — no contact in 25 days. Needs reactivation outreach.',
    tags: ['at-risk', 'needs-outreach'],
    relationshipLog: [
      { date: '2026-01-10', type: 'referral', note: 'First referral — Jennifer Walsh' },
      { date: '2026-02-19', type: 'referral', note: 'Jennifer Walsh — closed lost (went with competitor)' },
      { date: '2026-02-28', type: 'call', note: 'Quick call — seemed lukewarm, mentioned trying other services' },
      { date: '2026-03-11', type: 'referral', note: 'Heather Morrison — $8.1K booked' },
    ],
  },
  {
    id: 'partner-006',
    name: 'Rachel Kim',
    initials: 'RK',
    type: 'Mortgage Broker',
    company: 'Pacific Coast Lending',
    email: 'rachel@pacificcoastlending.com',
    phone: '(555) 789-0123',
    location: 'Los Angeles, CA',
    status: 'active',
    tier: 'silver',
    firstReferralDate: '2026-02-08',
    lastReferralDate: '2026-03-23',
    lastContactDate: '2026-03-18',
    avgDealSize: 7350,
    closeRate: 100,
    avgDaysToClose: 18,
    notes: 'Newest partner but very promising — 100% close rate so far. Works with high-net-worth REI investors on the West Coast. Great communication. Should formalize partnership soon.',
    tags: ['new-partner', 'high-conversion', 'west-coast'],
    relationshipLog: [
      { date: '2026-02-08', type: 'referral', note: 'First referral — Tanya Reeves' },
      { date: '2026-02-15', type: 'call', note: 'Intro call — discussed partnership potential' },
      { date: '2026-03-10', type: 'referral', note: 'Tanya Reeves — $7.9K booked' },
      { date: '2026-03-18', type: 'email', note: 'Follow-up — mentioned more leads in pipeline' },
      { date: '2026-03-23', type: 'referral', note: 'Tony Russo — $6.8K new lead' },
    ],
  },
];

// ─── Tier Configuration ─────────────────────────────────────────────────
export const TIER_CONFIG = {
  gold:   { label: 'Gold',   color: 'text-amber-400',  bg: 'bg-amber-500/8',  border: 'border-amber-500/15', minDeals: 4, minRevenue: 30000 },
  silver: { label: 'Silver', color: 'text-slate-300',  bg: 'bg-slate-500/8',   border: 'border-slate-500/15',  minDeals: 2, minRevenue: 10000 },
  bronze: { label: 'Bronze', color: 'text-amber-700',  bg: 'bg-amber-700/8',   border: 'border-amber-700/15',  minDeals: 1, minRevenue: 0 },
};

// ─── Partner Status Configuration ────────────────────────────────────────
export const PARTNER_STATUS = {
  active:    { label: 'Active',    dot: 'bg-emerald-500', text: 'text-emerald-400', bg: 'bg-emerald-500/8', border: 'border-emerald-500/15' },
  'at-risk': { label: 'At Risk',   dot: 'bg-amber-500',   text: 'text-amber-400',   bg: 'bg-amber-500/8',   border: 'border-amber-500/15' },
  dormant:   { label: 'Dormant',   dot: 'bg-red-500',     text: 'text-red-400',     bg: 'bg-red-500/8',     border: 'border-red-500/15' },
  new:       { label: 'New',       dot: 'bg-blue-500',    text: 'text-blue-400',    bg: 'bg-blue-500/8',    border: 'border-blue-500/15' },
};

// ─── Referral Program Configuration ──────────────────────────────────────
export const referralProgramConfig = {
  incentiveType: 'flat_fee', // 'flat_fee' | 'percentage' | 'tiered'
  flatFee: 500,
  percentageRate: 5,
  tieredRates: [
    { minDeals: 1, rate: 3, label: 'Bronze' },
    { minDeals: 3, rate: 5, label: 'Silver' },
    { minDeals: 6, rate: 7, label: 'Gold' },
  ],
  thankYouFlow: {
    enabled: true,
    sendGift: true,
    giftThreshold: 10000, // send gift for deals over this value
    autoEmail: true,
  },
  readinessChecklist: [
    { id: 'landing-page', label: 'Partner landing page created', done: true },
    { id: 'tracking-link', label: 'Unique tracking links generated', done: true },
    { id: 'incentive-structure', label: 'Incentive structure finalized', done: false },
    { id: 'onboarding-doc', label: 'Partner onboarding document', done: false },
    { id: 'crm-integration', label: 'CRM auto-tagging for referrals', done: true },
    { id: 'reporting-dashboard', label: 'Partner reporting dashboard', done: true },
    { id: 'legal-agreement', label: 'Referral agreement template', done: false },
    { id: 'thank-you-automation', label: 'Thank-you email automation', done: false },
  ],
};

// ─── Helper Functions ────────────────────────────────────────────────────

export function getPartnerByName(name) {
  return partnerProfiles.find(p => p.name === name) || null;
}

export function getPartnerReferrals(partnerName) {
  return referralLog.filter(r => r.sourceName === partnerName);
}

export function getPartnerLeads(partnerName) {
  return leads.filter(l => l.source === 'referral' && l.referralSourceName === partnerName);
}

export function getPartnerOverviewStats() {
  const totalPartners = partnerProfiles.length;
  const activePartners = partnerProfiles.filter(p => p.status === 'active').length;
  const atRiskPartners = partnerProfiles.filter(p => p.status === 'at-risk' || p.status === 'dormant').length;

  const intel = getReferralIntelligence();
  const totalReferralRevenue = intel.totalReferralRevenue;
  const totalReferrals = referralLog.length;
  const avgDealSize = intel.referralAvgDeal;

  // Revenue concentration — top partner % of total
  const topPartner = referralSources[0];
  const concentrationPct = totalReferralRevenue > 0
    ? Math.round((topPartner.totalValue / (totalReferralRevenue + referralLog.filter(r => r.status === 'pending').reduce((s, r) => s + r.dealValue, 0))) * 100)
    : 0;

  // This month referrals
  const thisMonthReferrals = referralLog.filter(r => r.date.startsWith('2026-03')).length;

  // Pipeline value (pending referrals)
  const pipelineValue = referralLog
    .filter(r => r.status === 'pending')
    .reduce((s, r) => s + r.dealValue, 0);

  return {
    totalPartners,
    activePartners,
    atRiskPartners,
    totalReferralRevenue,
    totalReferrals,
    avgDealSize,
    concentrationPct,
    topPartnerName: topPartner.name,
    thisMonthReferrals,
    pipelineValue,
    costSavingsPerDeal: intel.costPerPaidAcquisition,
  };
}

export function getDormantPartners() {
  const thirtyDaysAgo = new Date('2026-03-24');
  thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30);
  const cutoff = thirtyDaysAgo.toISOString().slice(0, 10);

  return partnerProfiles.filter(p => {
    return p.lastContactDate < cutoff || p.status === 'dormant' || p.status === 'at-risk';
  });
}

export function getLeaderboardData() {
  return referralSources.map(src => {
    const partner = getPartnerByName(src.name);
    const partnerRefs = getPartnerReferrals(src.name);
    const wonRefs = partnerRefs.filter(r => r.status === 'closed_won');
    const pendingRefs = partnerRefs.filter(r => r.status === 'pending');
    const pendingValue = pendingRefs.reduce((s, r) => s + r.dealValue, 0);

    return {
      ...src,
      tier: partner?.tier || 'bronze',
      status: partner?.status || 'active',
      type: partner?.type || 'Unknown',
      closeRate: partner?.closeRate || 0,
      wonCount: wonRefs.length,
      pendingCount: pendingRefs.length,
      pendingValue,
      lastReferralDate: partner?.lastReferralDate || 'N/A',
    };
  });
}

export function getProgramReadinessScore() {
  const checklist = referralProgramConfig.readinessChecklist;
  const done = checklist.filter(c => c.done).length;
  return Math.round((done / checklist.length) * 100);
}

// Re-export for convenience
export { referralLog, referralSources };
