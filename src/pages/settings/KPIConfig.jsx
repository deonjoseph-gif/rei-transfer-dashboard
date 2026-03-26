import { useState, useCallback } from 'react';
import { KPI_DEFAULTS, useKPIConfig, useKPIConfigActions } from '../../config/kpiConfig';

// ── Helpers ───────────────────────────────────────────────────────────────────

function formatValue(value, unit) {
  if (unit === '$') return `$${value.toLocaleString()}`;
  if (unit === '%') return `${value}%`;
  if (unit === 'days') return `${value} day${value !== 1 ? 's' : ''}`;
  if (unit === 'hours') return `${value}h`;
  if (unit === 'seconds') return `${value}s`;
  if (unit === 'weeks') return `${value} week${value !== 1 ? 's' : ''}`;
  if (unit === 'month') return `Month ${value}`;
  if (unit === 'steps') return `${value} steps`;
  return String(value);
}

function isModified(key, draft) {
  return draft[key] !== KPI_DEFAULTS[key];
}

// ── Toast ─────────────────────────────────────────────────────────────────────
function Toast({ message, onClose }) {
  return (
    <div className="fixed bottom-6 right-6 z-50 flex items-center gap-3 bg-emerald-900/90 border border-emerald-500/30 text-emerald-300 text-[13px] font-medium px-4 py-3 rounded-lg shadow-2xl backdrop-blur">
      <svg className="w-4 h-4 text-emerald-500 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
      </svg>
      {message}
      <button onClick={onClose} className="ml-2 text-emerald-600 hover:text-emerald-300 transition-colors text-lg leading-none">&times;</button>
    </div>
  );
}

// ── Confirm Modal ─────────────────────────────────────────────────────────────
function ConfirmModal({ onConfirm, onCancel }) {
  return (
    <>
      <div className="fixed inset-0 bg-black/60 z-40" onClick={onCancel} />
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
        <div className="bg-[#111827] border border-[#1E293B] rounded-xl shadow-2xl p-6 max-w-sm w-full">
          <h3 className="text-[15px] font-semibold text-slate-100 mb-2">Reset All Targets?</h3>
          <p className="text-[12px] text-slate-400 leading-relaxed mb-5">
            This will restore all KPI targets to their original default values. Any customizations will be lost.
          </p>
          <div className="flex gap-3">
            <button
              onClick={onConfirm}
              className="flex-1 text-[12px] font-medium bg-red-600 hover:bg-red-500 text-white py-2 rounded transition-colors"
            >
              Reset to Defaults
            </button>
            <button
              onClick={onCancel}
              className="flex-1 text-[12px] font-medium bg-[#1E293B] hover:bg-slate-700 text-slate-300 py-2 rounded transition-colors"
            >
              Cancel
            </button>
          </div>
        </div>
      </div>
    </>
  );
}

// ── Section Header ────────────────────────────────────────────────────────────
function SectionHeader({ title, count, isOpen, onToggle }) {
  return (
    <button
      onClick={onToggle}
      className="w-full flex items-center justify-between px-5 py-4 hover:bg-[#1a2236] transition-colors"
    >
      <div className="flex items-center gap-3">
        <span className="text-[13px] font-semibold text-slate-200">{title}</span>
        <span className="text-[11px] px-2 py-0.5 rounded-full bg-[#1E293B] text-slate-500 tabular-nums">
          {count} targets
        </span>
      </div>
      <svg
        className={`w-4 h-4 text-slate-500 transition-transform ${isOpen ? 'rotate-180' : ''}`}
        fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}
      >
        <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
      </svg>
    </button>
  );
}

// ── Target Row ────────────────────────────────────────────────────────────────
function TargetRow({ label, fieldKey, unit, draft, errors, readOnly, readOnlyNote, onChange, onReset }) {
  const value = draft[fieldKey];
  const modified = isModified(fieldKey, draft);
  const error = errors[fieldKey];

  if (readOnly) {
    return (
      <div className="flex items-center justify-between px-5 py-3 border-b border-[#1E293B]/50 last:border-0">
        <div className="flex items-center gap-2 flex-1 min-w-0">
          <span className="text-[12px] text-slate-400">{label}</span>
          {readOnlyNote && (
            <span className="text-[11px] text-slate-600 italic hidden sm:block">— {readOnlyNote}</span>
          )}
        </div>
        <div className="flex items-center gap-3 flex-shrink-0">
          <span className="text-[13px] font-medium text-slate-500 tabular-nums">
            {formatValue(value, unit)}
          </span>
          <span className="text-[10px] px-2 py-0.5 rounded border border-[#1E293B] text-slate-600">Locked</span>
        </div>
      </div>
    );
  }

  return (
    <div className="px-5 py-3 border-b border-[#1E293B]/50 last:border-0">
      <div className="flex items-center justify-between gap-4">
        <div className="flex items-center gap-2 min-w-0 flex-1">
          {modified && (
            <span
              title="Modified from default"
              className="w-1.5 h-1.5 rounded-full bg-amber-500 flex-shrink-0"
            />
          )}
          {!modified && <span className="w-1.5 h-1.5 flex-shrink-0" />}
          <span className="text-[12px] text-slate-400 truncate">{label}</span>
        </div>
        <div className="flex items-center gap-2 flex-shrink-0">
          <span className="text-[11px] text-slate-600 tabular-nums hidden sm:block">
            Default: {formatValue(KPI_DEFAULTS[fieldKey], unit)}
          </span>
          <input
            type="number"
            value={value}
            onChange={e => onChange(fieldKey, e.target.value)}
            className={`w-24 text-[12px] text-right bg-[#1E293B] text-slate-200 border rounded px-2 py-1.5 focus:outline-none tabular-nums transition-colors ${
              error ? 'border-red-500/50 focus:border-red-500' : 'border-[#1E293B] focus:border-slate-500'
            }`}
          />
          <span className="text-[11px] text-slate-600 w-10 text-left">{unit === '$' ? '' : unit}</span>
          <button
            onClick={() => onReset(fieldKey)}
            title="Reset to default"
            className={`p-1.5 rounded transition-colors ${modified ? 'text-amber-500 hover:text-amber-300 hover:bg-amber-500/10' : 'text-slate-700 cursor-default'}`}
            disabled={!modified}
          >
            <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
            </svg>
          </button>
        </div>
      </div>
      {error && (
        <p className="text-[11px] text-red-400 mt-1.5 pl-4">{error}</p>
      )}
    </div>
  );
}

// ── Collapsible Section ───────────────────────────────────────────────────────
function Section({ title, fields, defaultOpen = false, draft, errors, onChange, onReset }) {
  const [isOpen, setIsOpen] = useState(defaultOpen);

  return (
    <div className="bg-[#111827] rounded-lg border border-[#1E293B] overflow-hidden">
      <SectionHeader
        title={title}
        count={fields.filter(f => !f.divider).length}
        isOpen={isOpen}
        onToggle={() => setIsOpen(o => !o)}
      />
      {isOpen && (
        <div className="border-t border-[#1E293B]">
          {fields.map((field, i) => {
            if (field.divider) {
              return (
                <div key={`divider-${i}`} className="px-5 py-2 bg-[#0F172A]/50">
                  <span className="text-[10px] text-slate-600 uppercase tracking-[0.08em] font-medium">{field.label}</span>
                </div>
              );
            }
            return (
              <TargetRow
                key={field.key}
                label={field.label}
                fieldKey={field.key}
                unit={field.unit}
                draft={draft}
                errors={errors}
                readOnly={field.readOnly}
                readOnlyNote={field.readOnlyNote}
                onChange={onChange}
                onReset={onReset}
              />
            );
          })}
        </div>
      )}
    </div>
  );
}

// ── Validation ────────────────────────────────────────────────────────────────
function validate(draft) {
  const errs = {};

  // Revenue
  if (draft.monthlyRevenueMin < 1) errs.monthlyRevenueMin = 'Must be at least $1';
  if (draft.monthlyRevenueMax <= draft.monthlyRevenueMin)
    errs.monthlyRevenueMax = 'Max must be greater than min';
  if (draft.quarterlyRevenueMin < 1) errs.quarterlyRevenueMin = 'Must be at least $1';
  if (draft.quarterlyRevenueMax <= draft.quarterlyRevenueMin)
    errs.quarterlyRevenueMax = 'Max must be greater than min';
  if (draft.momGrowthTarget < 0 || draft.momGrowthTarget > 100)
    errs.momGrowthTarget = 'Must be 0–100%';

  // Sales
  if (draft.cpaTarget < 1) errs.cpaTarget = 'Must be at least $1';
  if (draft.showUpRateTarget < 0 || draft.showUpRateTarget > 100)
    errs.showUpRateTarget = 'Must be 0–100%';
  if (draft.bookedToClosedTarget < 0 || draft.bookedToClosedTarget > 100)
    errs.bookedToClosedTarget = 'Must be 0–100%';
  if (draft.monthlyNewClientsMin < 1) errs.monthlyNewClientsMin = 'Must be at least 1';
  if (draft.monthlyNewClientsMax <= draft.monthlyNewClientsMin)
    errs.monthlyNewClientsMax = 'Max must be greater than min';
  if (draft.nickEarningsMin < 1) errs.nickEarningsMin = 'Must be at least $1';
  if (draft.nickEarningsMax <= draft.nickEarningsMin)
    errs.nickEarningsMax = 'Max must be greater than min';

  // Client Success
  if (draft.onboardingTimeDays < 1) errs.onboardingTimeDays = 'Must be at least 1 day';
  if (draft.responseTimeSeconds < 1) errs.responseTimeSeconds = 'Must be at least 1 second';
  if (draft.responseTimeWithinTargetPct < 0 || draft.responseTimeWithinTargetPct > 100)
    errs.responseTimeWithinTargetPct = 'Must be 0–100%';
  if (draft.churnRateWarning < 0 || draft.churnRateWarning > 100)
    errs.churnRateWarning = 'Must be 0–100%';
  if (draft.churnRateCritical <= draft.churnRateWarning)
    errs.churnRateCritical = 'Critical threshold must be higher than warning';
  if (draft.redAccountResolutionHours < 1) errs.redAccountResolutionHours = 'Must be at least 1 hour';
  if (draft.ticketResolutionHours < 1) errs.ticketResolutionHours = 'Must be at least 1 hour';
  if (draft.churnRiskWindowStart < 1) errs.churnRiskWindowStart = 'Must be month 1 or later';
  if (draft.churnRiskWindowEnd <= draft.churnRiskWindowStart)
    errs.churnRiskWindowEnd = 'End must be after start month';

  // Marketing
  if (draft.attributionGapTarget < 0 || draft.attributionGapTarget > 100)
    errs.attributionGapTarget = 'Must be 0–100%';
  if (draft.attributionGapTimelineDays < 1) errs.attributionGapTimelineDays = 'Must be at least 1 day';
  if (draft.capiMatchRateMin < 0 || draft.capiMatchRateMin > 100)
    errs.capiMatchRateMin = 'Must be 0–100%';
  if (draft.adSpendVarianceTolerance < 0 || draft.adSpendVarianceTolerance > 100)
    errs.adSpendVarianceTolerance = 'Must be 0–100%';

  // Scorecard Thresholds
  if (draft.scorecardNeedsAttentionThreshold >= draft.scorecardOnTrackThreshold)
    errs.scorecardNeedsAttentionThreshold = 'Must be lower than On Track threshold';
  if (draft.scorecardOnTrackThreshold < 0 || draft.scorecardOnTrackThreshold > 100)
    errs.scorecardOnTrackThreshold = 'Must be 0–100%';
  if (draft.nickShowUpRateMin < 0 || draft.nickShowUpRateMin > 100)
    errs.nickShowUpRateMin = 'Must be 0–100%';
  if (draft.briaRampTotalWeeks < 1) errs.briaRampTotalWeeks = 'Must be at least 1 week';
  if (draft.kevinCpaGreenThreshold >= draft.kevinCpaAmberThreshold)
    errs.kevinCpaGreenThreshold = 'Green must be lower than amber threshold';
  if (draft.christianOnboardingCompletionRate < 0 || draft.christianOnboardingCompletionRate > 100)
    errs.christianOnboardingCompletionRate = 'Must be 0–100%';
  if (draft.clickupTaskCompletionTarget < 0 || draft.clickupTaskCompletionTarget > 100)
    errs.clickupTaskCompletionTarget = 'Must be 0–100%';

  return errs;
}

// ── Section Definitions ───────────────────────────────────────────────────────

const REVENUE_FIELDS = [
  { key: 'monthlyRevenueMin',     label: 'Monthly Revenue — Minimum Target',  unit: '$' },
  { key: 'monthlyRevenueMax',     label: 'Monthly Revenue — Maximum Target',  unit: '$' },
  { key: 'quarterlyRevenueMin',   label: 'Quarterly Revenue — Minimum Target', unit: '$' },
  { key: 'quarterlyRevenueMax',   label: 'Quarterly Revenue — Maximum Target', unit: '$' },
  { key: 'momGrowthTarget',       label: 'Month-over-Month Growth Target',    unit: '%' },
];

const SALES_FIELDS = [
  { key: 'cpaTarget',                  label: 'Cost Per Appointment Target',    unit: '$' },
  { key: 'showUpRateTarget',           label: 'Show Up Rate Target',            unit: '%' },
  { key: 'bookedToClosedTarget',       label: 'Booked-to-Closed Conversion',    unit: '%' },
  { key: 'monthlyNewClientsMin',       label: 'Monthly New Clients — Minimum',  unit: '' },
  { key: 'monthlyNewClientsMax',       label: 'Monthly New Clients — Maximum',  unit: '' },
  { key: 'nickEarningsMin',            label: 'Nick Earnings — Minimum Target', unit: '$' },
  { key: 'nickEarningsMax',            label: 'Nick Earnings — Maximum Target', unit: '$' },
  {
    key: 'founderAssistedClosesTarget',
    label: 'Founder Assisted Closes',
    unit: '',
    readOnly: true,
    readOnlyNote: 'Always zero — the goal is full founder ejection',
  },
];

const CLIENT_SUCCESS_FIELDS = [
  { key: 'onboardingTimeDays',          label: 'Onboarding Time Target',            unit: 'days' },
  { key: 'responseTimeSeconds',          label: 'Response Time Target',              unit: 'seconds' },
  { key: 'responseTimeWithinTargetPct',  label: 'Response Rate Within Target',       unit: '%' },
  { key: 'churnRateWarning',             label: 'Monthly Churn Rate — Warning',      unit: '%' },
  { key: 'churnRateCritical',            label: 'Monthly Churn Rate — Critical',     unit: '%' },
  { key: 'redAccountResolutionHours',    label: 'Red Account Resolution Plan',       unit: 'hours' },
  { key: 'ticketResolutionHours',        label: 'Ticket Resolution Target',          unit: 'hours' },
  { key: 'churnRiskWindowStart',         label: 'Churn Risk Window — Start Month',   unit: 'month' },
  { key: 'churnRiskWindowEnd',           label: 'Churn Risk Window — End Month',     unit: 'month' },
  {
    key: 'founderEscalationsTarget',
    label: 'Founder Escalations Target',
    unit: '',
    readOnly: true,
    readOnlyNote: 'Always zero — the goal is full founder ejection',
  },
];

const MARKETING_FIELDS = [
  { key: 'attributionGapTarget',        label: 'Attribution Gap Target',            unit: '%' },
  { key: 'attributionGapTimelineDays',  label: 'Attribution Gap Timeline',          unit: 'days' },
  { key: 'capiMatchRateMin',            label: 'Meta CAPI Match Rate Minimum',      unit: '%' },
  { key: 'adSpendVarianceTolerance',    label: 'Ad Spend Variance Tolerance',       unit: '%' },
];

const SCORECARD_FIELDS = [
  { divider: true, label: 'Score Thresholds' },
  { key: 'scorecardOnTrackThreshold',          label: 'On Track Threshold',              unit: '%' },
  { key: 'scorecardNeedsAttentionThreshold',   label: 'Needs Attention Threshold',       unit: '%' },
  { divider: true, label: 'Nick — Sales' },
  { key: 'nickShowUpRateMin',                  label: 'Nick Show Up Rate Minimum',       unit: '%' },
  { key: 'nickReferralLogPct',                 label: 'Nick Referral Log Attribution',   unit: '%' },
  { divider: true, label: 'Bria — Client Success' },
  { key: 'briaRampTotalWeeks',                 label: 'Bria Ramp Duration',              unit: 'weeks' },
  { divider: true, label: 'Kevin — Media Buyer' },
  { key: 'kevinCpaGreenThreshold',             label: 'Kevin CPA — Green Threshold',     unit: '$' },
  { key: 'kevinCpaAmberThreshold',             label: 'Kevin CPA — Amber Threshold',     unit: '$' },
  { divider: true, label: 'Christian — Tech / Onboarding' },
  { key: 'christianTechSetupDayTarget',        label: 'Christian Tech Setup Day Target', unit: 'days' },
  { key: 'christianOnboardingCompletionRate',  label: 'Christian Completion Rate',       unit: '%' },
  { divider: true, label: 'ClickUp' },
  { key: 'clickupTaskCompletionTarget',        label: 'ClickUp Task Completion Target',  unit: '%' },
];

const SYSTEM_FIELDS = [
  {
    key: 'ceoHireChecklistSteps',
    label: 'CEO Hire Checklist Total Steps',
    unit: 'steps',
    readOnly: true,
    readOnlyNote: 'Informational — reflects checklist length in CEO dashboard',
  },
  {
    key: 'founderEjectionTargetScore',
    label: 'Founder Ejection Target Score',
    unit: '%',
    readOnly: true,
    readOnlyNote: 'Always 100% — the goal is complete founder independence',
  },
  {
    key: 'openIssuesFounderEscalationTarget',
    label: 'Open Issues — Founder Escalation Target',
    unit: '',
    readOnly: true,
    readOnlyNote: 'Always zero — the incoming CEO handles all escalations',
  },
];

// ── Main Page ─────────────────────────────────────────────────────────────────
export default function KPIConfig() {
  const config = useKPIConfig();
  const { updateConfig, resetConfig, resetOne } = useKPIConfigActions();

  // Local draft mirrors committed config. Stays in sync with context unless user is editing.
  const [draft, setDraft] = useState(() => ({ ...config }));
  const [errors, setErrors] = useState({});
  const [showReset, setShowReset] = useState(false);
  const [toast, setToast] = useState(null);
  const [lastSaved, setLastSaved] = useState(null);

  // Keep draft in sync if config is reset externally (e.g., after Reset All)
  // (only relevant if we had external resets; here reset goes through handlers below)

  const handleChange = useCallback((key, rawValue) => {
    const num = Number(rawValue);
    setDraft(prev => ({ ...prev, [key]: isNaN(num) ? prev[key] : num }));
    setErrors(prev => {
      const next = { ...prev };
      delete next[key];
      return next;
    });
  }, []);

  const handleResetOne = useCallback((key) => {
    setDraft(prev => ({ ...prev, [key]: KPI_DEFAULTS[key] }));
    resetOne(key);
    setErrors(prev => { const next = { ...prev }; delete next[key]; return next; });
  }, [resetOne]);

  function handleSave() {
    const errs = validate(draft);
    if (Object.keys(errs).length > 0) {
      setErrors(errs);
      // Scroll to first error
      return;
    }
    updateConfig(draft);
    setErrors({});
    setLastSaved(new Date());
    showToast('All targets saved successfully.');
  }

  function handleResetAll() {
    setShowReset(false);
    resetConfig();
    setDraft({ ...KPI_DEFAULTS });
    setErrors({});
    setLastSaved(new Date());
    showToast('All targets reset to defaults.');
  }

  function showToast(msg) {
    setToast(msg);
    setTimeout(() => setToast(null), 4000);
  }

  const hasErrors = Object.keys(errors).length > 0;
  const hasDraftChanges = Object.keys(KPI_DEFAULTS).some(k => draft[k] !== config[k]);

  return (
    <div className="space-y-5">
      {/* ── Page Header ── */}
      <div className="bg-[#111827] rounded-lg border border-[#1E293B] px-5 py-4">
        <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4">
          <div>
            <h1 className="text-[17px] font-semibold text-slate-100">KPI Configuration</h1>
            <p className="text-[12px] text-slate-500 mt-1 leading-relaxed max-w-xl">
              Adjust performance targets across all dashboards. Changes apply immediately system-wide.
            </p>
            <p className="text-[11px] text-slate-600 mt-1.5">
              {lastSaved
                ? `Last saved: ${lastSaved.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' })}`
                : 'No changes saved this session'}
            </p>
          </div>
          <div className="flex items-center gap-2 flex-shrink-0">
            <button
              onClick={() => setShowReset(true)}
              className="text-[12px] font-medium px-3 py-2 rounded border border-[#1E293B] text-slate-400 hover:text-slate-200 hover:border-slate-500 transition-colors"
            >
              Reset to Defaults
            </button>
            <button
              onClick={handleSave}
              disabled={hasErrors}
              className={`text-[12px] font-medium px-4 py-2 rounded transition-colors ${
                hasErrors
                  ? 'bg-blue-900/50 text-blue-700 cursor-not-allowed'
                  : hasDraftChanges
                  ? 'bg-blue-600 hover:bg-blue-500 text-white'
                  : 'bg-blue-900/40 text-blue-400 hover:bg-blue-700 hover:text-white'
              }`}
            >
              Save Changes
            </button>
          </div>
        </div>

        {/* Legend */}
        <div className="flex items-center gap-4 mt-4 pt-3 border-t border-[#1E293B]">
          <div className="flex items-center gap-1.5">
            <span className="w-1.5 h-1.5 rounded-full bg-amber-500" />
            <span className="text-[11px] text-slate-600">Modified from default</span>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="text-[10px] px-1.5 py-0.5 rounded border border-[#1E293B] text-slate-600">Locked</span>
            <span className="text-[11px] text-slate-600">Target cannot be changed</span>
          </div>
          {hasErrors && (
            <div className="flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-red-500" />
              <span className="text-[11px] text-red-500">{Object.keys(errors).length} validation error{Object.keys(errors).length !== 1 ? 's' : ''} — fix before saving</span>
            </div>
          )}
        </div>
      </div>

      {/* ── Section 1: Revenue Targets (expanded by default) ── */}
      <Section
        title="Revenue Targets"
        fields={REVENUE_FIELDS}
        defaultOpen={true}
        draft={draft}
        errors={errors}
        onChange={handleChange}
        onReset={handleResetOne}
      />

      {/* ── Section 2: Sales Targets ── */}
      <Section
        title="Sales Targets"
        fields={SALES_FIELDS}
        defaultOpen={false}
        draft={draft}
        errors={errors}
        onChange={handleChange}
        onReset={handleResetOne}
      />

      {/* ── Section 3: Client Success Targets ── */}
      <Section
        title="Client Success Targets"
        fields={CLIENT_SUCCESS_FIELDS}
        defaultOpen={false}
        draft={draft}
        errors={errors}
        onChange={handleChange}
        onReset={handleResetOne}
      />

      {/* ── Section 4: Marketing Targets ── */}
      <Section
        title="Marketing Targets"
        fields={MARKETING_FIELDS}
        defaultOpen={false}
        draft={draft}
        errors={errors}
        onChange={handleChange}
        onReset={handleResetOne}
      />

      {/* ── Section 5: Scorecard Thresholds ── */}
      <Section
        title="Scorecard Thresholds"
        fields={SCORECARD_FIELDS}
        defaultOpen={false}
        draft={draft}
        errors={errors}
        onChange={handleChange}
        onReset={handleResetOne}
      />

      {/* ── Section 6: System Targets ── */}
      <Section
        title="System Targets"
        fields={SYSTEM_FIELDS}
        defaultOpen={false}
        draft={draft}
        errors={errors}
        onChange={handleChange}
        onReset={handleResetOne}
      />

      {/* ── Modals + Toasts ── */}
      {showReset && (
        <ConfirmModal
          onConfirm={handleResetAll}
          onCancel={() => setShowReset(false)}
        />
      )}
      {toast && <Toast message={toast} onClose={() => setToast(null)} />}
    </div>
  );
}
