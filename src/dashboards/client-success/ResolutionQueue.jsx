import { useState } from 'react';
import ModuleCard from '../../components/ModuleCard';
import { resolutionQueue, resolvedTickets } from '../../data/csDataV2';
import { useKPIConfig } from '../../config/kpiConfig';

const SEVERITY_ORDER = { critical: 0, high: 1, medium: 2, low: 3 };

const SEVERITY_STYLES = {
  critical: 'bg-red-500/8 text-red-500 border border-red-500/15',
  high:     'bg-amber-500/8 text-amber-500 border border-amber-500/15',
  medium:   'bg-amber-500/8 text-amber-500 border border-amber-500/15',
  low:      'bg-[#1E293B] text-slate-300 border border-[#1E293B]',
};

const STATUS_STYLES = {
  'Open':           'bg-red-500/8 text-red-500 border border-red-500/15',
  'In Progress':    'bg-amber-500/8 text-amber-500 border border-amber-500/15',
  'Pending Client': 'bg-blue-500/5 text-blue-400 border border-blue-500/15',
  'Escalated':      'bg-purple-500/8 text-purple-400 border border-purple-500/15',
  'Resolved':       'bg-emerald-500/8 text-emerald-500 border border-emerald-500/15',
};

const CATEGORY_STYLES = {
  'Technical Issue':     'bg-blue-500/8 text-blue-400 border border-blue-500/15',
  'Lead Quality':        'bg-amber-500/8 text-amber-500 border border-amber-500/15',
  'Billing':             'bg-purple-500/8 text-purple-400 border border-purple-500/15',
  'Onboarding':          'bg-teal-500/8 text-teal-400 border border-teal-500/15',
  'Account Performance': 'bg-orange-500/8 text-orange-400 border border-orange-500/15',
  'Other':               'bg-[#1E293B] text-slate-300 border border-[#1E293B]',
};

// Derive ticket ID and category from existing data
const TICKET_CATEGORY_MAP = {
  'Business Manager Deactivated': 'Technical Issue',
  'Ad Account Restricted':        'Technical Issue',
  'Audience Targeting Failure':   'Account Performance',
  'Ad Account Access':            'Technical Issue',
  'Pixel Firing Error':           'Technical Issue',
  'iOS Audience Impact':          'Technical Issue',
  'Lead Volume Collapse':         'Account Performance',
  'Creative Fatigue':             'Account Performance',
  'Ad Fatigue Investigation':     'Account Performance',
  'Conversion Rate Drop':         'Account Performance',
  'Video Assets Delay':           'Onboarding',
  'Declining Lead Trend':         'Account Performance',
  'Early Performance Drop':       'Account Performance',
  'Gradual Lead Decline':         'Account Performance',
};

function deriveTicketId(id) {
  // r001 → CS-001
  const num = id.replace(/\D/g, '');
  return `CS-${num.padStart(3, '0')}`;
}

function formatTimeOpen(hours) {
  if (hours < 24) return `${hours}h`;
  return `${Math.round(hours / 24)}d`;
}

function TimeOpen({ hours, resolutionThreshold }) {
  const isUrgent = hours > resolutionThreshold;
  return (
    <span className={`text-[12px] font-medium tabular-nums ${isUrgent ? 'text-red-500' : 'text-slate-300'}`}>
      {formatTimeOpen(hours)}
      {isUrgent && <span className="ml-1 text-[11px]">!</span>}
    </span>
  );
}

function Badge({ label, style }) {
  return (
    <span className={`text-[11px] px-2 py-0.5 rounded-full font-medium border ${style}`}>
      {label}
    </span>
  );
}

// ── New Ticket Form Modal ────────────────────────────────────────────────────
const CATEGORIES = ['Technical Issue', 'Lead Quality', 'Billing', 'Onboarding', 'Account Performance', 'Other'];
const ASSIGNEES  = ['Bria', 'Nick', 'Christian'];
const SEVERITIES = ['critical', 'high', 'medium', 'low'];

function NewTicketForm({ onClose, onSubmit }) {
  const [form, setForm] = useState({
    clientName: '',
    category: 'Technical Issue',
    severity: 'medium',
    description: '',
    assignedTo: 'Bria',
  });
  const [error, setError] = useState('');

  function handleSubmit(e) {
    e.preventDefault();
    if (!form.clientName.trim()) { setError('Client name is required.'); return; }
    if (!form.description.trim()) { setError('Description is required.'); return; }
    onSubmit(form);
    onClose();
  }

  const inputClass =
    'w-full text-[12px] bg-[#1E293B] text-slate-200 border border-[#1E293B] rounded px-3 py-2 focus:outline-none focus:border-slate-500 placeholder-slate-600';
  const labelClass = 'block text-[11px] text-slate-500 uppercase tracking-[0.06em] mb-1.5';

  return (
    <>
      <div className="fixed inset-0 bg-black/50 z-40" onClick={onClose} />
      <div className="fixed top-0 right-0 h-full w-[440px] bg-[#111827] border-l border-[#1E293B] z-50 overflow-y-auto shadow-2xl">
        <div className="flex items-center justify-between p-5 border-b border-[#1E293B] sticky top-0 bg-[#111827]">
          <h3 className="text-[15px] font-semibold text-white">New Ticket</h3>
          <button onClick={onClose} className="text-slate-400 hover:text-white transition-colors text-xl font-semibold">
            &times;
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-5 space-y-4">
          <div>
            <label className={labelClass}>Client Name</label>
            <input
              type="text"
              placeholder="e.g. Ingrid Walsh"
              value={form.clientName}
              onChange={e => setForm(f => ({ ...f, clientName: e.target.value }))}
              className={inputClass}
            />
          </div>

          <div>
            <label className={labelClass}>Category</label>
            <select
              value={form.category}
              onChange={e => setForm(f => ({ ...f, category: e.target.value }))}
              className={inputClass}
            >
              {CATEGORIES.map(c => <option key={c}>{c}</option>)}
            </select>
          </div>

          <div>
            <label className={labelClass}>Severity</label>
            <select
              value={form.severity}
              onChange={e => setForm(f => ({ ...f, severity: e.target.value }))}
              className={inputClass}
            >
              {SEVERITIES.map(s => <option key={s}>{s}</option>)}
            </select>
          </div>

          <div>
            <label className={labelClass}>Assigned To</label>
            <select
              value={form.assignedTo}
              onChange={e => setForm(f => ({ ...f, assignedTo: e.target.value }))}
              className={inputClass}
            >
              {ASSIGNEES.map(a => <option key={a}>{a}</option>)}
            </select>
          </div>

          <div>
            <label className={labelClass}>Description</label>
            <textarea
              rows={4}
              placeholder="Describe the issue…"
              value={form.description}
              onChange={e => setForm(f => ({ ...f, description: e.target.value }))}
              className={`${inputClass} resize-none`}
            />
          </div>

          {error && <p className="text-[11px] text-red-400">{error}</p>}

          <div className="flex gap-3 pt-2">
            <button
              type="submit"
              className="flex-1 text-[12px] font-medium bg-blue-600 hover:bg-blue-500 text-white py-2 rounded transition-colors"
            >
              Create Ticket
            </button>
            <button
              type="button"
              onClick={onClose}
              className="flex-1 text-[12px] font-medium bg-[#1E293B] hover:bg-slate-700 text-slate-300 py-2 rounded transition-colors"
            >
              Cancel
            </button>
          </div>
        </form>
      </div>
    </>
  );
}

// ── Open Tickets Table ───────────────────────────────────────────────────────
function OpenTicketsTable({ items, search }) {
  const filtered = items
    .filter(r => {
      if (!search.trim()) return true;
      const q = search.toLowerCase();
      return (
        r.clientName.toLowerCase().includes(q) ||
        r.issueType.toLowerCase().includes(q) ||
        deriveTicketId(r.id).toLowerCase().includes(q)
      );
    })
    .sort((a, b) => SEVERITY_ORDER[a.severity] - SEVERITY_ORDER[b.severity]);

  return (
    <div className="overflow-x-auto">
      <table className="w-full text-[12px] min-w-[820px]">
        <thead>
          <tr className="border-b border-[#1E293B]">
            {['Ticket ID', 'Client', 'Category', 'Issue Type', 'Severity', 'Time Open', 'Assigned', 'Status'].map(h => (
              <th key={h} className="text-left text-[11px] text-slate-500 uppercase tracking-[0.06em] pb-2 pr-3 font-medium last:pr-0">
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-[#1E293B]/50">
          {filtered.map(issue => {
            const ticketId = deriveTicketId(issue.id);
            const category = TICKET_CATEGORY_MAP[issue.issueType] || issue.category || 'Other';
            return (
              <tr key={issue.id} className="hover:bg-[#1E293B]/20 transition-colors">
                <td className="py-2.5 pr-3">
                  <span className="text-[11px] font-mono text-slate-500">{ticketId}</span>
                </td>
                <td className="py-2.5 pr-3">
                  <span className="font-medium text-white">{issue.clientName}</span>
                </td>
                <td className="py-2.5 pr-3">
                  <Badge label={category} style={CATEGORY_STYLES[category] || CATEGORY_STYLES.Other} />
                </td>
                <td className="py-2.5 pr-3">
                  <span className="text-slate-300">{issue.issueType}</span>
                </td>
                <td className="py-2.5 pr-3">
                  <Badge label={issue.severity} style={SEVERITY_STYLES[issue.severity]} />
                </td>
                <td className="py-2.5 pr-3">
                  <TimeOpen hours={issue.hoursOpen} resolutionThreshold={resolutionThreshold} />
                </td>
                <td className="py-2.5 pr-3">
                  <span className="text-slate-300">{issue.assignedTo}</span>
                </td>
                <td className="py-2.5">
                  <Badge label={issue.status} style={STATUS_STYLES[issue.status]} />
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
      {filtered.length === 0 && (
        <div className="text-center py-8 text-[13px] text-slate-500">No tickets match your search.</div>
      )}
    </div>
  );
}

// ── Resolved Tickets Table ────────────────────────────────────────────────────
function ResolvedTicketsTable({ items }) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full text-[12px] min-w-[760px]">
        <thead>
          <tr className="border-b border-[#1E293B]">
            {['Ticket ID', 'Client', 'Category', 'Issue Type', 'Severity', 'Resolved', 'Resolution Time', 'By'].map(h => (
              <th key={h} className="text-left text-[11px] text-slate-500 uppercase tracking-[0.06em] pb-2 pr-3 font-medium last:pr-0">
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-[#1E293B]/50">
          {items.map(t => (
            <tr key={t.id} className="hover:bg-[#1E293B]/20 transition-colors">
              <td className="py-2.5 pr-3">
                <span className="text-[11px] font-mono text-slate-500">{t.ticketId}</span>
              </td>
              <td className="py-2.5 pr-3">
                <span className="font-medium text-white">{t.clientName}</span>
              </td>
              <td className="py-2.5 pr-3">
                <Badge label={t.category} style={CATEGORY_STYLES[t.category] || CATEGORY_STYLES.Other} />
              </td>
              <td className="py-2.5 pr-3">
                <span className="text-slate-300">{t.issueType}</span>
              </td>
              <td className="py-2.5 pr-3">
                <Badge label={t.severity} style={SEVERITY_STYLES[t.severity]} />
              </td>
              <td className="py-2.5 pr-3">
                <span className="text-slate-400 tabular-nums">
                  {new Date(t.resolvedDate).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
                </span>
              </td>
              <td className="py-2.5 pr-3">
                <span className="text-slate-300 tabular-nums">
                  {t.resolutionHours < 24 ? `${t.resolutionHours}h` : `${(t.resolutionHours / 24).toFixed(1)}d`}
                </span>
              </td>
              <td className="py-2.5">
                <span className="text-slate-300">{t.assignedTo}</span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

// ── Main Export ───────────────────────────────────────────────────────────────
export default function ResolutionQueue() {
  const cfg = useKPIConfig();
  const resolutionThreshold = cfg.ticketResolutionHours;
  const [search, setSearch]         = useState('');
  const [activeTab, setActiveTab]   = useState('open');
  const [showForm, setShowForm]     = useState(false);
  const [newTickets, setNewTickets] = useState([]);

  // Build combined open list (new tickets at top)
  const nextId = `r${String(resolutionQueue.length + newTickets.length + 1).padStart(3, '0')}`;
  const openItems = [
    ...newTickets.map((t, i) => ({
      id: `rn${String(i + 1).padStart(3, '0')}`,
      clientName: t.clientName,
      issueType: t.description.slice(0, 40) + (t.description.length > 40 ? '…' : ''),
      category: t.category,
      severity: t.severity,
      hoursOpen: 0,
      assignedTo: t.assignedTo,
      status: 'Open',
    })),
    ...resolutionQueue,
  ];

  const openCount      = resolutionQueue.filter(r => r.status === 'Open' || r.status === 'In Progress').length;
  const escalatedCount = resolutionQueue.filter(r => r.status === 'Escalated').length;
  const criticalCount  = resolutionQueue.filter(r => r.severity === 'critical').length;
  const avgHours       = Math.round(resolutionQueue.reduce((s, r) => s + r.hoursOpen, 0) / resolutionQueue.length);
  const resolvedThisWeek = 7;
  const resolvedLastWeek = 5;
  const resolvedDelta    = resolvedThisWeek - resolvedLastWeek;

  function handleNewTicket(form) {
    setNewTickets(prev => [form, ...prev]);
  }

  const tabClass = (tab) =>
    `text-[11px] font-medium px-3 py-1.5 rounded transition-colors ${
      activeTab === tab
        ? 'bg-slate-200 text-slate-900'
        : 'text-slate-400 hover:text-slate-200'
    }`;

  return (
    <>
      <ModuleCard title="Ticketing System">
        {/* ── Header KPIs ── */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-5 pb-5 border-b border-[#1E293B]">
          <div>
            <div className="text-[11px] text-slate-500 uppercase tracking-[0.06em] mb-1">Open Issues</div>
            <div className="text-xl font-semibold text-white tabular-nums">{openCount + newTickets.length}</div>
            <div className="text-[11px] text-slate-500 tabular-nums">{criticalCount} critical</div>
          </div>
          <div>
            <div className="text-[11px] text-slate-500 uppercase tracking-[0.06em] mb-1">Avg Time Open</div>
            <div className="text-xl font-semibold text-white tabular-nums">
              {avgHours < 24 ? `${avgHours}h` : `${(avgHours / 24).toFixed(1)}d`}
            </div>
            <div className="text-[11px] text-slate-500">time open</div>
          </div>
          <div>
            <div className="text-[11px] text-slate-500 uppercase tracking-[0.06em] mb-1">Resolved This Week</div>
            <div className="text-xl font-semibold text-emerald-500 tabular-nums">{resolvedThisWeek}</div>
            <div className={`text-[11px] flex items-center gap-1 tabular-nums ${resolvedDelta > 0 ? 'text-emerald-500' : 'text-red-500'}`}>
              {resolvedDelta > 0 ? '▲' : '▼'} {Math.abs(resolvedDelta)} vs last week
            </div>
          </div>
          <div>
            <div className="text-[11px] text-slate-500 uppercase tracking-[0.06em] mb-1">Escalated</div>
            <div className="text-xl font-semibold text-purple-400 tabular-nums">{escalatedCount}</div>
            <div className="text-[11px] text-slate-500">to CEO</div>
          </div>
        </div>

        {/* ── Tabs + Search + New Ticket ── */}
        <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
          <div className="flex items-center gap-1">
            <button className={tabClass('open')} onClick={() => setActiveTab('open')}>
              Open Tickets
              <span className="ml-1.5 text-[10px] bg-[#1E293B] px-1.5 py-0.5 rounded-full tabular-nums">
                {openItems.length}
              </span>
            </button>
            <button className={tabClass('resolved')} onClick={() => setActiveTab('resolved')}>
              Resolved (30 days)
              <span className="ml-1.5 text-[10px] bg-[#1E293B] px-1.5 py-0.5 rounded-full tabular-nums">
                {resolvedTickets.length}
              </span>
            </button>
          </div>

          <div className="flex items-center gap-3">
            {activeTab === 'open' && (
              <div className="relative">
                <svg className="absolute left-2.5 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-slate-500 pointer-events-none" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
                <input
                  type="text"
                  placeholder="Search client, issue, or ID…"
                  value={search}
                  onChange={e => setSearch(e.target.value)}
                  className="pl-8 pr-3 py-1.5 text-[11px] bg-[#1E293B] text-slate-300 border border-[#1E293B] rounded placeholder-slate-500 focus:outline-none focus:border-slate-500 w-56"
                />
              </div>
            )}
            <button
              onClick={() => setShowForm(true)}
              className="text-[11px] font-medium px-3 py-1.5 rounded bg-blue-600 hover:bg-blue-500 text-white transition-colors flex items-center gap-1.5"
            >
              <span className="text-[14px] leading-none">+</span>
              New Ticket
            </button>
          </div>
        </div>

        {/* ── Tab content ── */}
        {activeTab === 'open' ? (
          <OpenTicketsTable items={openItems} search={search} />
        ) : (
          <ResolvedTicketsTable items={resolvedTickets} />
        )}

        {/* ── Footer ── */}
        <div className="mt-4 pt-4 border-t border-[#1E293B] space-y-1.5">
          <p className="text-[11px] text-slate-500">
            Target: 0 issues requiring founder escalation.{' '}
            <span className="text-purple-400">Escalations route to incoming CEO.</span>
          </p>
          <p className="text-[11px] text-slate-600">
            Integrates with{' '}
            <span className="text-amber-500/80">Crisp and centralized ticketing system (pending A2P verification)</span>.
          </p>
        </div>
      </ModuleCard>

      {showForm && (
        <NewTicketForm
          onClose={() => setShowForm(false)}
          onSubmit={handleNewTicket}
        />
      )}
    </>
  );
}
