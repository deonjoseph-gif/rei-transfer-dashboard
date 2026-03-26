// ─── KPI Configuration Store ───────────────────────────────────────────────
// Single source of truth for all performance targets across all dashboards.
// Edit targets from /settings/kpi-config — changes propagate everywhere immediately.

import { createContext, useContext, useState, createElement } from 'react';

// ── Default values — must match all current hardcoded targets exactly ──────
export const KPI_DEFAULTS = {
  // REVENUE TARGETS
  monthlyRevenueMin: 100000,
  monthlyRevenueMax: 150000,
  quarterlyRevenueMin: 300000,
  quarterlyRevenueMax: 450000,
  momGrowthTarget: 10,

  // SALES TARGETS
  cpaTarget: 200,
  showUpRateTarget: 50,
  bookedToClosedTarget: 35,
  monthlyNewClientsMin: 8,
  monthlyNewClientsMax: 12,
  founderAssistedClosesTarget: 0,
  nickEarningsMin: 10000,
  nickEarningsMax: 12000,

  // CLIENT SUCCESS TARGETS
  onboardingTimeDays: 4,
  responseTimeSeconds: 30,
  responseTimeWithinTargetPct: 90,
  churnRateWarning: 4,
  churnRateCritical: 6,
  redAccountResolutionHours: 24,
  ticketResolutionHours: 48,
  founderEscalationsTarget: 0,
  churnRiskWindowStart: 2,
  churnRiskWindowEnd: 3,

  // MARKETING TARGETS
  attributionGapTarget: 10,
  attributionGapTimelineDays: 90,
  capiMatchRateMin: 80,
  adSpendVarianceTolerance: 5,

  // TEAM SCORECARD TARGETS
  scorecardOnTrackThreshold: 80,
  scorecardNeedsAttentionThreshold: 60,
  nickShowUpRateMin: 45,
  nickReferralLogPct: 100,
  briaRampTotalWeeks: 12,
  kevinCpaGreenThreshold: 200,
  kevinCpaAmberThreshold: 250,
  christianTechSetupDayTarget: 1,
  christianOnboardingCompletionRate: 80,
  clickupTaskCompletionTarget: 90,

  // SYSTEM TARGETS
  ceoHireChecklistSteps: 5,
  founderEjectionTargetScore: 100,
  openIssuesFounderEscalationTarget: 0,
};

// ── Context ───────────────────────────────────────────────────────────────
const KPIConfigContext = createContext(null);

// ── Provider ──────────────────────────────────────────────────────────────
export function KPIConfigProvider({ children }) {
  const [config, setConfig] = useState(KPI_DEFAULTS);

  function updateConfig(updates) {
    setConfig(prev => ({ ...prev, ...updates }));
  }

  function resetConfig() {
    setConfig(KPI_DEFAULTS);
  }

  function resetOne(key) {
    setConfig(prev => ({ ...prev, [key]: KPI_DEFAULTS[key] }));
  }

  return createElement(
    KPIConfigContext.Provider,
    { value: { config, updateConfig, resetConfig, resetOne } },
    children
  );
}

// ── Hooks ─────────────────────────────────────────────────────────────────

/** Read all KPI config values. Use this in dashboards and scorecards. */
export function useKPIConfig() {
  const ctx = useContext(KPIConfigContext);
  if (!ctx) throw new Error('useKPIConfig must be used within KPIConfigProvider');
  return ctx.config;
}

/** Read config update actions. Use this only in the KPI settings page. */
export function useKPIConfigActions() {
  const ctx = useContext(KPIConfigContext);
  if (!ctx) throw new Error('useKPIConfigActions must be used within KPIConfigProvider');
  return { updateConfig: ctx.updateConfig, resetConfig: ctx.resetConfig, resetOne: ctx.resetOne };
}
