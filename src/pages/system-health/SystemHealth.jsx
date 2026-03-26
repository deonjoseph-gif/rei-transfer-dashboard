import { useState } from 'react';
import ModuleCard from '../../components/ModuleCard';
import { integrations, incidentLog, escalationProtocol } from '../../data/systemHealthData';

// ── Helpers ───────────────────────────────────────────────────────────────────
function formatTs(ts) {
  if (!ts) return '—';
  const d = new Date(ts);
  return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric' }) +
    ' at ' + d.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' });
}

function timeAgo(ts) {
  const diff = Math.floor((Date.now() - new Date(ts).getTime()) / 60000);
  if (diff < 1) return 'Just now';
  if (diff < 60) return `${diff}m ago`;
  const h = Math.floor(diff / 60);
  if (h < 24) return `${h}h ago`;
  return `${Math.floor(h / 24)}d ago`;
}

// ── Status config ─────────────────────────────────────────────────────────────
const STATUS_CONFIG = {
  operational: { dot: 'bg-emerald-500',              text: 'text-emerald-400', label: 'Operational',  badge: 'bg-emerald-500/8 text-emerald-400 border-emerald-500/20' },
  degraded:    { dot: 'bg-amber-500 animate-pulse',  text: 'text-amber-400',   label: 'Degraded',     badge: 'bg-amber-500/8 text-amber-400 border-amber-500/20' },
  down:        { dot: 'bg-red-500 animate-pulse',    text: 'text-red-400',     label: 'Down',         badge: 'bg-red-500/8 text-red-400 border-red-500/20' },
};

const SEVERITY_CONFIG = {
  low:    { label: 'Low',    color: 'bg-slate-500/8 text-slate-400 border-slate-500/20' },
  medium: { label: 'Medium', color: 'bg-amber-500/8 text-amber-400 border-amber-500/20' },
  high:   { label: 'High',   color: 'bg-red-500/8 text-red-400 border-red-500/20' },
};

// ── Integration Health Panel ──────────────────────────────────────────────────
function IntegrationHealthPanel() {
  return (
    <ModuleCard title="Integration Health">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
        {integrations.map(integration => {
          const sc = STATUS_CONFIG[integration.status];
          return (
            <div
              key={integration.id}
              className="p-4 rounded-lg bg-[#0F172A] border border-[#1E293B] space-y-3"
            >
              {/* Name + status */}
              <div className="flex items-start justify-between gap-2">
                <div>
                  <p className="text-[13px] font-medium text-slate-200">{integration.name}</p>
                  <p className="text-[11px] text-slate-500 mt-0.5 leading-snug">{integration.description}</p>
                </div>
                <span className={`text-[10px] font-medium px-2 py-0.5 rounded border flex-shrink-0 ${sc.badge}`}>
                  {sc.label}
                </span>
              </div>

              {/* Uptime */}
              <div>
                <div className="flex items-center justify-between mb-1">
                  <span className="text-[10px] text-slate-600 uppercase tracking-[0.06em]">30-day uptime</span>
                  <span className={`text-[12px] font-medium tabular-nums ${sc.text}`}>
                    {integration.uptimePct}%
                  </span>
                </div>
                <div className="h-1 rounded-full bg-[#1E293B] overflow-hidden">
                  <div
                    className={`h-full rounded-full ${
                      integration.uptimePct >= 99 ? 'bg-emerald-500' :
                      integration.uptimePct >= 95 ? 'bg-amber-500' : 'bg-red-500'
                    }`}
                    style={{ width: `${integration.uptimePct}%` }}
                  />
                </div>
              </div>

              {/* Last checked + last incident */}
              <div className="space-y-1 pt-1 border-t border-[#1E293B]">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] text-slate-600">Last checked</span>
                  <span className="text-[10px] text-slate-500">{timeAgo(integration.lastChecked)}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-[10px] text-slate-600">Owner</span>
                  <span className="text-[10px] text-slate-400">{integration.owner}</span>
                </div>
                {integration.lastIncident ? (
                  <div className="pt-1">
                    <span className="text-[10px] text-slate-600">Last incident: </span>
                    <span className="text-[10px] text-slate-500">
                      {new Date(integration.lastIncident).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
                    </span>
                    <p className="text-[10px] text-slate-600 mt-0.5 leading-snug">{integration.lastIncidentDesc}</p>
                  </div>
                ) : (
                  <p className="text-[10px] text-slate-600 pt-1">No incidents recorded</p>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </ModuleCard>
  );
}

// ── Log Incident Form ─────────────────────────────────────────────────────────
function LogIncidentModal({ onClose, onSubmit }) {
  const [form, setForm] = useState({
    system: '',
    description: '',
    severity: 'medium',
    investigatedBy: '',
  });

  const systemOptions = integrations.map(i => i.name);

  function handleSubmit(e) {
    e.preventDefault();
    if (!form.system || !form.description || !form.investigatedBy) return;
    onSubmit({
      id: `inc-${Date.now()}`,
      date: new Date().toISOString(),
      system: form.system,
      description: form.description,
      severity: form.severity,
      status: 'open',
      timeToResolve: null,
      resolvedBy: null,
      investigatedBy: form.investigatedBy,
    });
    onClose();
  }

  function set(key, val) { setForm(f => ({ ...f, [key]: val })); }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60">
      <div className="bg-[#111827] border border-[#1E293B] rounded-xl w-full max-w-lg mx-4 p-6 space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-[14px] font-semibold text-slate-100">Log New Incident</h3>
          <button onClick={onClose} className="text-slate-500 hover:text-slate-300 transition-colors">
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          {/* System */}
          <div>
            <label className="block text-[11px] text-slate-500 uppercase tracking-[0.06em] mb-1.5">System Affected</label>
            <select
              value={form.system}
              onChange={e => set('system', e.target.value)}
              required
              className="w-full text-[12px] bg-[#0F172A] text-slate-200 border border-[#1E293B] rounded px-3 py-2 focus:outline-none focus:border-slate-500 appearance-none"
            >
              <option value="">— Select system —</option>
              {systemOptions.map(s => <option key={s} value={s}>{s}</option>)}
            </select>
          </div>

          {/* Description */}
          <div>
            <label className="block text-[11px] text-slate-500 uppercase tracking-[0.06em] mb-1.5">Description</label>
            <textarea
              value={form.description}
              onChange={e => set('description', e.target.value)}
              required
              rows={3}
              placeholder="What happened? What is the observed impact?"
              className="w-full text-[12px] bg-[#0F172A] text-slate-200 border border-[#1E293B] rounded px-3 py-2 focus:outline-none focus:border-slate-500 placeholder-slate-600 resize-none"
            />
          </div>

          {/* Severity + Investigating */}
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-[11px] text-slate-500 uppercase tracking-[0.06em] mb-1.5">Severity</label>
              <select
                value={form.severity}
                onChange={e => set('severity', e.target.value)}
                className="w-full text-[12px] bg-[#0F172A] text-slate-200 border border-[#1E293B] rounded px-3 py-2 focus:outline-none focus:border-slate-500 appearance-none"
              >
                <option value="low">Low</option>
                <option value="medium">Medium</option>
                <option value="high">High</option>
              </select>
            </div>
            <div>
              <label className="block text-[11px] text-slate-500 uppercase tracking-[0.06em] mb-1.5">Investigating</label>
              <input
                type="text"
                value={form.investigatedBy}
                onChange={e => set('investigatedBy', e.target.value)}
                required
                placeholder="Name"
                className="w-full text-[12px] bg-[#0F172A] text-slate-200 border border-[#1E293B] rounded px-3 py-2 focus:outline-none focus:border-slate-500 placeholder-slate-600"
              />
            </div>
          </div>

          <div className="flex items-center justify-end gap-3 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 text-[12px] text-slate-400 hover:text-slate-200 transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-4 py-2 text-[12px] font-medium bg-red-600 hover:bg-red-700 text-white rounded transition-colors"
            >
              Log Incident
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

// ── Incident Log ──────────────────────────────────────────────────────────────
function IncidentLogCard() {
  const [showForm, setShowForm] = useState(false);
  const [incidents, setIncidents] = useState(incidentLog);

  function handleNewIncident(incident) {
    setIncidents(prev => [incident, ...prev]);
  }

  return (
    <>
      {showForm && (
        <LogIncidentModal
          onClose={() => setShowForm(false)}
          onSubmit={handleNewIncident}
        />
      )}

      <ModuleCard title="Incident Log">
        {/* Header row */}
        <div className="flex items-center justify-between mb-4">
          <p className="text-[12px] text-slate-500">
            {incidents.filter(i => i.status === 'open').length} open &middot; {incidents.filter(i => i.status === 'resolved').length} resolved
          </p>
          <button
            onClick={() => setShowForm(true)}
            className="px-3 py-1.5 text-[11px] font-medium bg-red-600/10 hover:bg-red-600/20 text-red-400 border border-red-500/20 rounded transition-colors"
          >
            + Log Incident
          </button>
        </div>

        {/* Table header */}
        <div className="grid grid-cols-[auto_auto_1fr_auto_auto_auto] gap-3 px-1 pb-2 border-b border-[#1E293B]">
          <span className="text-[10px] text-slate-600 uppercase tracking-[0.06em] w-[70px]">Date</span>
          <span className="text-[10px] text-slate-600 uppercase tracking-[0.06em] w-[110px]">System</span>
          <span className="text-[10px] text-slate-600 uppercase tracking-[0.06em]">Description</span>
          <span className="text-[10px] text-slate-600 uppercase tracking-[0.06em] w-[50px]">Sev.</span>
          <span className="text-[10px] text-slate-600 uppercase tracking-[0.06em] w-[70px]">TTR</span>
          <span className="text-[10px] text-slate-600 uppercase tracking-[0.06em] w-[70px]">Resolved</span>
        </div>

        {/* Rows */}
        <div className="divide-y divide-[#1E293B]/50">
          {incidents.map(inc => {
            const sev = SEVERITY_CONFIG[inc.severity];
            return (
              <div key={inc.id} className="grid grid-cols-[auto_auto_1fr_auto_auto_auto] gap-3 items-start py-3 px-1">
                {/* Date */}
                <span className="text-[11px] text-slate-500 w-[70px] whitespace-nowrap">
                  {new Date(inc.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
                </span>

                {/* System */}
                <span className="text-[11px] text-slate-400 w-[110px] leading-snug">{inc.system}</span>

                {/* Description */}
                <p className="text-[11px] text-slate-400 leading-relaxed">
                  {inc.description}
                  {inc.status === 'open' && (
                    <span className="ml-1.5 inline-flex items-center gap-1 text-[10px] text-amber-400">
                      <span className="w-1.5 h-1.5 rounded-full bg-amber-500 animate-pulse inline-block" />
                      Investigating: {inc.investigatedBy}
                    </span>
                  )}
                </p>

                {/* Severity */}
                <span className={`text-[10px] font-medium px-1.5 py-0.5 rounded border w-[50px] text-center ${sev.color}`}>
                  {sev.label}
                </span>

                {/* TTR */}
                <span className="text-[11px] text-slate-500 w-[70px]">
                  {inc.timeToResolve || '—'}
                </span>

                {/* Resolved by */}
                <span className="text-[11px] text-slate-500 w-[70px]">
                  {inc.resolvedBy || '—'}
                </span>
              </div>
            );
          })}
        </div>
      </ModuleCard>
    </>
  );
}

// ── Escalation Protocol ───────────────────────────────────────────────────────
function EscalationProtocolCard() {
  const STEP_COLORS = [
    'border-blue-500/30 bg-blue-500/5',
    'border-purple-500/30 bg-purple-500/5',
    'border-amber-500/30 bg-amber-500/5',
    'border-red-500/30 bg-red-500/5',
  ];
  const STEP_NUM_COLORS = [
    'bg-blue-600',
    'bg-purple-600',
    'bg-amber-600',
    'bg-red-600',
  ];
  const SLA_COLORS = [
    'text-blue-400',
    'text-purple-400',
    'text-amber-400',
    'text-red-400',
  ];

  return (
    <ModuleCard title="Break-Fix Escalation Protocol">
      <div className="space-y-3">
        {escalationProtocol.map((step, i) => (
          <div
            key={step.step}
            className={`rounded-lg border p-4 ${STEP_COLORS[i]}`}
          >
            <div className="flex items-start gap-3">
              {/* Step number */}
              <span className={`w-6 h-6 rounded-full flex items-center justify-center text-[11px] font-bold text-white flex-shrink-0 mt-0.5 ${STEP_NUM_COLORS[i]}`}>
                {step.step}
              </span>

              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-3 flex-wrap">
                  <p className="text-[13px] font-semibold text-slate-100">{step.type}</p>
                  <span className={`text-[11px] font-medium ${SLA_COLORS[i]}`}>
                    SLA: {step.sla}
                  </span>
                </div>
                <p className="text-[12px] text-slate-400 mt-0.5">{step.description}</p>

                {/* Contact chain */}
                <div className="flex items-center gap-2 mt-2 flex-wrap">
                  <span className="text-[11px] text-slate-500">Contact:</span>
                  <span className="text-[12px] font-medium text-slate-200">{step.primaryContact}</span>
                  {step.secondaryContact && (
                    <>
                      <span className="text-slate-600 text-[11px]">then</span>
                      <span className="text-[12px] text-slate-300">{step.secondaryContact}</span>
                    </>
                  )}
                </div>

                {/* Note */}
                <p className="text-[11px] text-slate-500 mt-1.5 italic">{step.note}</p>
              </div>
            </div>
          </div>
        ))}
      </div>

      <p className="text-[11px] text-slate-600 mt-4 pt-4 border-t border-[#1E293B]">
        This protocol applies to all team members. When in doubt, log the incident first, then escalate.
        Do not contact Will directly unless it is a revenue-critical issue (Step 4).
      </p>
    </ModuleCard>
  );
}

// ── Main Export ───────────────────────────────────────────────────────────────
export default function SystemHealth() {
  const anyDown = integrations.some(i => i.status === 'down');
  const anyDegraded = integrations.some(i => i.status === 'degraded');
  const overallStatus = anyDown ? 'down' : anyDegraded ? 'degraded' : 'operational';
  const overallConfig = STATUS_CONFIG[overallStatus];

  return (
    <div className="space-y-5">
      {/* Page header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-[15px] font-semibold text-slate-200">System Health</h1>
          <p className="text-[12px] text-slate-500 mt-0.5">
            Integration status, incident log, and break-fix escalation protocol.
          </p>
        </div>
        <div className={`flex items-center gap-2 px-3 py-1.5 rounded border ${
          anyDown ? 'border-red-500/20 bg-red-500/5' :
          anyDegraded ? 'border-amber-500/20 bg-amber-500/5' :
          'border-[#1E293B] bg-[#111827]'
        }`}>
          <span className={`w-2 h-2 rounded-full flex-shrink-0 ${overallConfig.dot}`} />
          <span className={`text-[11px] ${overallConfig.text}`}>
            {anyDown ? 'System Issue' : anyDegraded ? 'Degraded' : 'All Systems Operational'}
          </span>
        </div>
      </div>

      <IntegrationHealthPanel />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        <div className="lg:col-span-2">
          <IncidentLogCard />
        </div>
        <div className="lg:col-span-2">
          <EscalationProtocolCard />
        </div>
      </div>
    </div>
  );
}
