// ─── Service Expansion Data (Enriched) ────────────────────────────────────────
// Full services model per client with dates, monthly values, notes, declined status.
// status: 'active' | 'pitched' | 'not_offered' | 'declined' | 'churned'
//
// 20 clients with active expansion (~36% rate)
// 8 clients in pitched/pipeline
// 5 clients who declined
// Remaining: no expansion yet (upsell candidates)
// Total active expansion MRR ≈ $13,800/mo

const svc = (status, opts = {}) => ({
  status,
  startDate: opts.startDate || null,
  monthlyValue: opts.monthlyValue || null,
  pitchedDate: opts.pitchedDate || null,
  declinedDate: opts.declinedDate || null,
  notes: opts.notes || null,
  name: opts.name || null, // only for 'other' service
});

const NO = svc('not_offered');

export const expansionServices = [
  // ── 5 Onboarding (c001-c005) — too new ─────────────────────────────────────
  { clientId: 'c001', emailAutomation: NO, landingPage: NO, backendAutomation: NO, other: NO },
  { clientId: 'c002', emailAutomation: NO, landingPage: NO, backendAutomation: NO, other: NO },
  { clientId: 'c003', emailAutomation: NO, landingPage: NO, backendAutomation: NO, other: NO },
  { clientId: 'c004', emailAutomation: NO, landingPage: NO, backendAutomation: NO, other: NO },
  { clientId: 'c005', emailAutomation: NO, landingPage: NO, backendAutomation: NO, other: NO },

  // ── 20 Active expansion clients ─────────────────────────────────────────────
  // c006 Marcus Chen — email + landing page = $500 + $350 = $850
  { clientId: 'c006',
    emailAutomation: svc('active', { startDate: '2025-11-15', monthlyValue: 500, notes: 'Running 3 automated sequences' }),
    landingPage: svc('active', { startDate: '2026-01-10', monthlyValue: 350, notes: 'Custom landing page for FB ads' }),
    backendAutomation: NO, other: NO },
  // c007 Terrence Holloway — backend = $550
  { clientId: 'c007',
    emailAutomation: NO,
    landingPage: NO,
    backendAutomation: svc('active', { startDate: '2026-01-20', monthlyValue: 550, notes: 'Full onboarding automation flow' }),
    other: NO },
  // c008 Rachel Simmons — email = $450
  { clientId: 'c008',
    emailAutomation: svc('active', { startDate: '2025-12-05', monthlyValue: 450, notes: 'Follow-up sequences + nurture drip' }),
    landingPage: NO, backendAutomation: NO, other: NO },
  // c009 Anthony Deluca — email + landing = $400 + $300 = $700
  { clientId: 'c009',
    emailAutomation: svc('active', { startDate: '2025-10-20', monthlyValue: 400, notes: 'Complex 5-step automation' }),
    landingPage: svc('active', { startDate: '2025-12-15', monthlyValue: 300, notes: 'Two landing page variants' }),
    backendAutomation: NO, other: NO },
  // c010 Vanessa Torres — backend = $650
  { clientId: 'c010',
    emailAutomation: NO, landingPage: NO,
    backendAutomation: svc('active', { startDate: '2026-02-01', monthlyValue: 650, notes: 'Post-close fulfillment automation' }),
    other: NO },
  // c015 Diana Park — email = $500
  { clientId: 'c015',
    emailAutomation: svc('active', { startDate: '2026-01-05', monthlyValue: 500, notes: 'Automated lead follow-up' }),
    landingPage: NO, backendAutomation: NO, other: NO },
  // c017 Carlos Mendez — landing = $350
  { clientId: 'c017',
    emailAutomation: NO,
    landingPage: svc('active', { startDate: '2026-02-10', monthlyValue: 350, notes: 'Single landing page for Google Ads' }),
    backendAutomation: NO, other: NO },
  // c019 Samuel Knox — email + backend = $400 + $600 = $1,000
  { clientId: 'c019',
    emailAutomation: svc('active', { startDate: '2025-09-15', monthlyValue: 400, notes: 'Full drip campaign suite' }),
    landingPage: NO,
    backendAutomation: svc('active', { startDate: '2025-11-01', monthlyValue: 600, notes: 'Complete backend workflow automation' }),
    other: NO },
  // c020 Raymond Holt — email + landing + backend = $450 + $300 + $600 = $1,350
  { clientId: 'c020',
    emailAutomation: svc('active', { startDate: '2025-08-20', monthlyValue: 450, notes: 'Largest email automation client' }),
    landingPage: svc('active', { startDate: '2025-10-05', monthlyValue: 300, notes: '3 landing pages across campaigns' }),
    backendAutomation: svc('active', { startDate: '2025-12-01', monthlyValue: 600, notes: 'Full-stack backend automation' }),
    other: NO },
  // c021 Tiffany Brooks — email = $500
  { clientId: 'c021',
    emailAutomation: svc('active', { startDate: '2026-02-15', monthlyValue: 500, notes: 'Basic lead nurture sequence' }),
    landingPage: NO, backendAutomation: NO, other: NO },
  // c023 Amber Chen — backend = $550
  { clientId: 'c023',
    emailAutomation: NO, landingPage: NO,
    backendAutomation: svc('active', { startDate: '2026-01-15', monthlyValue: 550, notes: 'CRM integration + auto-tagging' }),
    other: NO },
  // c025 Natasha Rivera — email + landing = $400 + $250 = $650
  { clientId: 'c025',
    emailAutomation: svc('active', { startDate: '2026-01-20', monthlyValue: 400, notes: 'Welcome + follow-up sequences' }),
    landingPage: svc('active', { startDate: '2026-02-20', monthlyValue: 250, notes: 'YouTube ad landing page' }),
    backendAutomation: NO, other: NO },
  // c026 Patrick Saunders — backend = $550
  { clientId: 'c026',
    emailAutomation: NO, landingPage: NO,
    backendAutomation: svc('active', { startDate: '2026-02-05', monthlyValue: 550, notes: 'Onboarding + fulfillment triggers' }),
    other: NO },
  // c034 Camille Durant — email = $500
  { clientId: 'c034',
    emailAutomation: svc('active', { startDate: '2026-02-25', monthlyValue: 500, notes: 'New client — started with email automation' }),
    landingPage: NO, backendAutomation: NO, other: NO },
  // c036 Monica Fields — landing = $350
  { clientId: 'c036',
    emailAutomation: NO,
    landingPage: svc('active', { startDate: '2026-03-01', monthlyValue: 350, notes: 'Meta ads landing page' }),
    backendAutomation: NO, other: NO },
  // c039 Brandon Steele — email + landing + backend + other = $400 + $250 + $750 + $250 = $1,650
  { clientId: 'c039',
    emailAutomation: svc('active', { startDate: '2025-07-10', monthlyValue: 400, notes: 'Longest email automation client — multiple sequences' }),
    landingPage: svc('active', { startDate: '2025-09-01', monthlyValue: 250, notes: '4 landing pages' }),
    backendAutomation: svc('active', { startDate: '2025-10-15', monthlyValue: 750, notes: 'Enterprise-level backend automation' }),
    other: svc('active', { startDate: '2026-01-01', monthlyValue: 250, name: 'Custom Reporting Dashboard', notes: 'Monthly custom analytics report' }) },
  // c041 Felix Okonkwo — email = $500
  { clientId: 'c041',
    emailAutomation: svc('active', { startDate: '2026-03-05', monthlyValue: 500, notes: 'Recently activated email automation' }),
    landingPage: NO, backendAutomation: NO, other: NO },
  // c046 Iris Yamamoto — email + backend = $400 + $600 = $1,000
  { clientId: 'c046',
    emailAutomation: svc('active', { startDate: '2025-11-20', monthlyValue: 400, notes: 'Advanced email workflows' }),
    landingPage: NO,
    backendAutomation: svc('active', { startDate: '2026-01-08', monthlyValue: 600, notes: 'Backend fulfillment automation' }),
    other: NO },
  // c052 Natalie Cross — email + landing = $500 + $300 = $800
  { clientId: 'c052',
    emailAutomation: svc('active', { startDate: '2026-02-01', monthlyValue: 500, notes: 'Follow-up sequence for referral leads' }),
    landingPage: svc('active', { startDate: '2026-03-10', monthlyValue: 300, notes: 'New landing page just launched' }),
    backendAutomation: NO, other: NO },
  // c054 Ingrid Walsh — landing = $350
  { clientId: 'c054',
    emailAutomation: NO,
    landingPage: svc('active', { startDate: '2026-02-18', monthlyValue: 350, notes: 'Single landing page' }),
    backendAutomation: NO, other: NO },

  // ── 8 Pitched / Pipeline (not yet converted) ───────────────────────────────
  // c011 Brianna Scott — pitched email
  { clientId: 'c011',
    emailAutomation: svc('pitched', { pitchedDate: '2026-03-10', notes: 'Discussed during monthly check-in' }),
    landingPage: NO, backendAutomation: NO, other: NO },
  // c012 Carlos Mendez (duplicate name, different ID) — pitched landing page
  // Actually c012 is not Carlos Mendez — let me check. c012 maps to client index 12.
  // c012 pitched backend automation
  { clientId: 'c012',
    emailAutomation: NO, landingPage: NO,
    backendAutomation: svc('pitched', { pitchedDate: '2026-03-08', monthlyValue: 900, notes: 'Interested but wants to see Q1 results first' }),
    other: NO },
  // c013 — pitched email + landing
  { clientId: 'c013',
    emailAutomation: svc('pitched', { pitchedDate: '2026-03-12', monthlyValue: 600, notes: 'Wants to bundle email + landing page' }),
    landingPage: svc('pitched', { pitchedDate: '2026-03-12', monthlyValue: 400 }),
    backendAutomation: NO, other: NO },
  // c016 — pitched email
  { clientId: 'c016',
    emailAutomation: svc('pitched', { pitchedDate: '2026-03-05', monthlyValue: 550, notes: 'Follow up scheduled for next week' }),
    landingPage: NO, backendAutomation: NO, other: NO },
  // c029 — pitched backend
  { clientId: 'c029',
    emailAutomation: NO, landingPage: NO,
    backendAutomation: svc('pitched', { pitchedDate: '2026-03-15', monthlyValue: 1000, notes: 'Very interested, waiting on budget approval' }),
    other: NO },
  // c030 — pitched email
  { clientId: 'c030',
    emailAutomation: svc('pitched', { pitchedDate: '2026-03-18', monthlyValue: 500, notes: 'Sent proposal, awaiting response' }),
    landingPage: NO, backendAutomation: NO, other: NO },
  // c031 — pitched landing page
  { clientId: 'c031',
    emailAutomation: NO,
    landingPage: svc('pitched', { pitchedDate: '2026-03-07', monthlyValue: 400, notes: 'Needs landing page for new YouTube campaign' }),
    backendAutomation: NO, other: NO },
  // c038 — pitched email + backend
  { clientId: 'c038',
    emailAutomation: svc('pitched', { pitchedDate: '2026-03-14', monthlyValue: 650 }),
    landingPage: NO,
    backendAutomation: svc('pitched', { pitchedDate: '2026-03-14', monthlyValue: 1100, notes: 'Wants full automation package' }),
    other: NO },

  // ── 5 Declined ──────────────────────────────────────────────────────────────
  // c043 Vincent Thornton — declined email (was churned in old data), declined 2025-12-20
  { clientId: 'c043',
    emailAutomation: svc('declined', { pitchedDate: '2025-12-01', declinedDate: '2025-12-20', notes: 'Said budget was too tight — revisit Q2' }),
    landingPage: NO, backendAutomation: NO, other: NO },
  // c044 Nicole Burton — declined landing page
  { clientId: 'c044',
    emailAutomation: NO,
    landingPage: svc('declined', { pitchedDate: '2026-01-15', declinedDate: '2026-01-28', notes: 'Already has their own landing page builder' }),
    backendAutomation: NO, other: NO },
  // c047 Martin Osei — declined backend
  { clientId: 'c047',
    emailAutomation: NO, landingPage: NO,
    backendAutomation: svc('declined', { pitchedDate: '2026-02-10', declinedDate: '2026-02-25', notes: 'Wants to handle backend in-house for now' }),
    other: NO },
  // c048 Claudia Vega — declined email
  { clientId: 'c048',
    emailAutomation: svc('declined', { pitchedDate: '2026-02-15', declinedDate: '2026-03-01', notes: 'Not ready yet — maybe next quarter' }),
    landingPage: NO, backendAutomation: NO, other: NO },
  // c049 Heather Quinn — declined landing page + email
  { clientId: 'c049',
    emailAutomation: svc('declined', { pitchedDate: '2025-11-10', declinedDate: '2025-11-25', notes: 'Too early in their journey' }),
    landingPage: svc('declined', { pitchedDate: '2025-11-10', declinedDate: '2025-11-25', notes: 'Declined both at same time' }),
    backendAutomation: NO, other: NO },

  // ── Remaining: core only, no expansion, no pitch ────────────────────────────
  { clientId: 'c014', emailAutomation: NO, landingPage: NO, backendAutomation: NO, other: NO },
  { clientId: 'c018', emailAutomation: NO, landingPage: NO, backendAutomation: NO, other: NO },
  { clientId: 'c022', emailAutomation: NO, landingPage: NO, backendAutomation: NO, other: NO },
  { clientId: 'c024', emailAutomation: NO, landingPage: NO, backendAutomation: NO, other: NO },
  { clientId: 'c027', emailAutomation: NO, landingPage: NO, backendAutomation: NO, other: NO },
  { clientId: 'c028', emailAutomation: NO, landingPage: NO, backendAutomation: NO, other: NO },
  { clientId: 'c032', emailAutomation: NO, landingPage: NO, backendAutomation: NO, other: NO },
  { clientId: 'c033', emailAutomation: NO, landingPage: NO, backendAutomation: NO, other: NO },
  { clientId: 'c035', emailAutomation: NO, landingPage: NO, backendAutomation: NO, other: NO },
  { clientId: 'c037', emailAutomation: NO, landingPage: NO, backendAutomation: NO, other: NO },
  { clientId: 'c040', emailAutomation: NO, landingPage: NO, backendAutomation: NO, other: NO },
  { clientId: 'c042', emailAutomation: NO, landingPage: NO, backendAutomation: NO, other: NO },
  { clientId: 'c045', emailAutomation: NO, landingPage: NO, backendAutomation: NO, other: NO },
  { clientId: 'c050', emailAutomation: NO, landingPage: NO, backendAutomation: NO, other: NO },
  { clientId: 'c051', emailAutomation: NO, landingPage: NO, backendAutomation: NO, other: NO },
  { clientId: 'c053', emailAutomation: NO, landingPage: NO, backendAutomation: NO, other: NO },
  { clientId: 'c055', emailAutomation: NO, landingPage: NO, backendAutomation: NO, other: NO },
];

// ─── Service Keys ─────────────────────────────────────────────────────────────
export const SERVICE_KEYS = ['emailAutomation', 'landingPage', 'backendAutomation', 'other'];
export const SERVICE_LABELS = {
  emailAutomation: 'Email Automation',
  landingPage: 'Landing Page',
  backendAutomation: 'Backend Automation',
  other: 'Other',
};

// ─── Historical monthly expansion MRR (trailing 6 months) ────────────────────
export const expansionMRRHistory = [
  { month: 'Oct 25', mrr: 6200, clients: 10, rate: 18 },
  { month: 'Nov 25', mrr: 8100, clients: 13, rate: 24 },
  { month: 'Dec 25', mrr: 9500, clients: 15, rate: 27 },
  { month: 'Jan 26', mrr: 11200, clients: 17, rate: 31 },
  { month: 'Feb 26', mrr: 12600, clients: 19, rate: 35 },
  { month: 'Mar 26', mrr: 13800, clients: 20, rate: 36 },
];

// ─── Lookup map (enriched) ────────────────────────────────────────────────────
export const expansionServicesMap = Object.fromEntries(
  expansionServices.map(e => [e.clientId, e])
);

// ─── Helper Functions ─────────────────────────────────────────────────────────

/** Get total MRR for a client's expansion services */
export function getClientExpansionMRR(clientId) {
  const e = expansionServicesMap[clientId];
  if (!e) return 0;
  return SERVICE_KEYS.reduce((sum, key) => {
    const s = e[key];
    return sum + (s.status === 'active' && s.monthlyValue ? s.monthlyValue : 0);
  }, 0);
}

/** Count active services for a client */
export function getClientActiveServiceCount(clientId) {
  const e = expansionServicesMap[clientId];
  if (!e) return 0;
  return SERVICE_KEYS.filter(key => e[key].status === 'active').length;
}

/** Check if client has any pitched services */
export function hasClientPitchedServices(clientId) {
  const e = expansionServicesMap[clientId];
  if (!e) return false;
  return SERVICE_KEYS.some(key => e[key].status === 'pitched');
}

/** Check if client has any declined services */
export function hasClientDeclinedServices(clientId) {
  const e = expansionServicesMap[clientId];
  if (!e) return false;
  return SERVICE_KEYS.some(key => e[key].status === 'declined');
}

/** Get pipeline MRR (sum of pitched monthly values) for a client */
export function getClientPipelineMRR(clientId) {
  const e = expansionServicesMap[clientId];
  if (!e) return 0;
  return SERVICE_KEYS.reduce((sum, key) => {
    const s = e[key];
    return sum + (s.status === 'pitched' && s.monthlyValue ? s.monthlyValue : 0);
  }, 0);
}

/** Get aggregate stats across all clients */
export function getExpansionStats() {
  let totalMRR = 0;
  let totalPipelineMRR = 0;
  let activeClients = 0;
  let pitchedClients = 0;
  let declinedClients = 0;
  const serviceStats = {};
  SERVICE_KEYS.forEach(key => {
    serviceStats[key] = { active: 0, pitched: 0, declined: 0, churned: 0, totalMRR: 0, totalPitchedMRR: 0 };
  });

  expansionServices.forEach(e => {
    let hasActive = false;
    let hasPitched = false;
    let hasDeclined = false;
    SERVICE_KEYS.forEach(key => {
      const s = e[key];
      if (s.status === 'active') {
        hasActive = true;
        serviceStats[key].active++;
        serviceStats[key].totalMRR += s.monthlyValue || 0;
        totalMRR += s.monthlyValue || 0;
      } else if (s.status === 'pitched') {
        hasPitched = true;
        serviceStats[key].pitched++;
        serviceStats[key].totalPitchedMRR += s.monthlyValue || 0;
        totalPipelineMRR += s.monthlyValue || 0;
      } else if (s.status === 'declined') {
        hasDeclined = true;
        serviceStats[key].declined++;
      } else if (s.status === 'churned') {
        serviceStats[key].churned++;
      }
    });
    if (hasActive) activeClients++;
    if (hasPitched && !hasActive) pitchedClients++;
    if (hasDeclined && !hasActive && !hasPitched) declinedClients++;
  });

  // Service-level close rates
  SERVICE_KEYS.forEach(key => {
    const ss = serviceStats[key];
    const decisions = ss.active + ss.declined;
    ss.closeRate = decisions > 0 ? Math.round((ss.active / decisions) * 100) : 0;
    ss.avgMRR = ss.active > 0 ? Math.round(ss.totalMRR / ss.active) : 0;
  });

  return {
    totalMRR,
    totalPipelineMRR,
    activeClients,
    pitchedClients,
    declinedClients,
    totalClients: expansionServices.length,
    expansionRate: Math.round((activeClients / expansionServices.length) * 100),
    serviceStats,
  };
}

// ─── Backward-compatible exports ──────────────────────────────────────────────
// The old ServiceExpansionTracker imports { expansionData, expansionMap }.
// We derive these from the new enriched data.
export const expansionData = expansionServices.map(e => {
  const mrr = getClientExpansionMRR(e.clientId);
  const pitched = hasClientPitchedServices(e.clientId);
  return {
    clientId: e.clientId,
    emailSystem: e.emailAutomation.status === 'active' ? 'active' : e.emailAutomation.status === 'churned' ? 'churned' : 'not_offered',
    landingPage: e.landingPage.status === 'active' ? 'active' : e.landingPage.status === 'churned' ? 'churned' : 'not_offered',
    backendAutomation: e.backendAutomation.status === 'active' ? 'active' : e.backendAutomation.status === 'churned' ? 'churned' : 'not_offered',
    other: e.other.status === 'active' ? 'active' : e.other.status === 'churned' ? 'churned' : 'not_offered',
    pitched,
    expansionMRR: mrr,
  };
});

export const expansionMap = Object.fromEntries(expansionData.map(e => [e.clientId, e]));
