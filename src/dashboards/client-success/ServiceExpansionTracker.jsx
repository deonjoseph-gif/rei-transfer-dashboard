import { useState, useMemo } from 'react';
import ModuleCard from '../../components/ModuleCard';
import { allClients, daysBetween } from '../../data/csDataV2';
import {
  expansionServicesMap, SERVICE_KEYS, SERVICE_LABELS,
  getClientExpansionMRR, getClientActiveServiceCount,
  hasClientPitchedServices, hasClientDeclinedServices,
  getClientPipelineMRR, getExpansionStats,
} from '../../data/expansionData';
import { formatCurrency } from '../../utils/formatters';

const TODAY = '2026-03-25';

// ── Status badges ─────────────────────────────────────────────────────────────
const STATUS_BADGE = {
  active:      { bg: 'bg-emerald-500/8', text: 'text-emerald-400', border: 'border-emerald-500/15' },
  pitched:     { bg: 'bg-amber-500/8',   text: 'text-amber-400',   border: 'border-amber-500/15' },
  declined:    { bg: 'bg-slate-500/8',   text: 'text-slate-400',   border: 'border-slate-500/15' },
  not_offered: { bg: '',                 text: 'text-slate-700',   border: '' },
  churned:     { bg: 'bg-red-500/8',     text: 'text-red-400',     border: 'border-red-500/15' },
};

const HEALTH_DOT = {
  green: 'bg-emerald-500',
  yellow: 'bg-amber-500',
  red: 'bg-red-500',
};

function ServiceStatusCell({ svc }) {
  if (svc.status === 'not_offered') return <span className="text-slate-700 text-[11px]">—</span>;
  const badge = STATUS_BADGE[svc.status];
  if (svc.status === 'active') {
    return (
      <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded text-[10px] font-medium border ${badge.bg} ${badge.text} ${badge.border}`}>
        Active {svc.monthlyValue ? `$${svc.monthlyValue}` : ''}
      </span>
    );
  }
  if (svc.status === 'pitched') {
    const days = svc.pitchedDate ? daysBetween(svc.pitchedDate, TODAY) : 0;
    return (
      <div className="flex flex-col items-center">
        <span className={`px-2 py-0.5 rounded text-[10px] font-medium border ${badge.bg} ${badge.text} ${badge.border}`}>Pitched</span>
        <span className="text-[9px] text-slate-600 mt-0.5">{days}d ago</span>
      </div>
    );
  }
  if (svc.status === 'declined') {
    return <span className={`px-2 py-0.5 rounded text-[10px] font-medium border ${badge.bg} ${badge.text} ${badge.border}`}>Declined</span>;
  }
  if (svc.status === 'churned') {
    return <span className={`px-2 py-0.5 rounded text-[10px] font-medium border ${badge.bg} ${badge.text} ${badge.border}`}>Churned</span>;
  }
  return <span className="text-slate-700 text-[11px]">—</span>;
}

// ── Detail Panel ──────────────────────────────────────────────────────────────
function DetailPanel({ client, expansion, onClose }) {
  const mrr = getClientExpansionMRR(client.id);

  return (
    <div className="fixed inset-y-0 right-0 w-[420px] bg-[#111827] border-l border-[#1E293B] shadow-2xl shadow-black/50 z-50 overflow-y-auto">
      <div className="p-5 space-y-5">
        {/* Header */}
        <div className="flex items-start justify-between">
          <div>
            <div className="flex items-center gap-2">
              <span className={`w-2 h-2 rounded-full ${HEALTH_DOT[client.status]}`} />
              <h2 className="text-[15px] font-semibold text-slate-100">{client.name}</h2>
            </div>
            <p className="text-[11px] text-slate-500 mt-0.5">
              Month {client.lifecycleMonth} · {client.daysOnPlatform} days · Assigned to {client.assignedTo}
            </p>
            {mrr > 0 && (
              <p className="text-[12px] text-emerald-400 font-medium mt-1">Expansion MRR: {formatCurrency(mrr)}/mo</p>
            )}
          </div>
          <button onClick={onClose} className="text-slate-500 hover:text-slate-300 text-[18px] leading-none">&times;</button>
        </div>

        {/* Per-service sections */}
        {SERVICE_KEYS.map(key => {
          const svc = expansion[key];
          const label = SERVICE_LABELS[key];
          return (
            <div key={key} className="bg-[#0F172A] rounded-lg border border-[#1E293B] p-4">
              <div className="flex items-center justify-between mb-2">
                <h3 className="text-[12px] font-medium text-slate-200">{label}{svc.name ? `: ${svc.name}` : ''}</h3>
                <ServiceStatusCell svc={svc} />
              </div>

              {svc.status === 'active' && (
                <div className="space-y-1 text-[11px] text-slate-400">
                  <p>Started: {svc.startDate} ({daysBetween(svc.startDate, TODAY)} days active)</p>
                  <p>Monthly Value: <span className="text-emerald-400 font-medium">${svc.monthlyValue}/mo</span></p>
                  {svc.notes && <p className="text-slate-500 italic mt-1">{svc.notes}</p>}
                </div>
              )}

              {svc.status === 'pitched' && (
                <div className="space-y-1 text-[11px] text-slate-400">
                  <p>Pitched: {svc.pitchedDate} ({daysBetween(svc.pitchedDate, TODAY)} days ago)</p>
                  {svc.monthlyValue && <p>Proposed Value: <span className="text-amber-400">${svc.monthlyValue}/mo</span></p>}
                  {svc.notes && <p className="text-slate-500 italic mt-1">{svc.notes}</p>}
                  <button className="mt-2 px-3 py-1 text-[10px] font-medium bg-blue-600 hover:bg-blue-700 text-white rounded transition-colors">
                    Follow Up
                  </button>
                </div>
              )}

              {svc.status === 'declined' && (
                <div className="space-y-1 text-[11px] text-slate-400">
                  <p>Declined: {svc.declinedDate}</p>
                  {svc.notes && <p className="text-slate-500 italic mt-1">{svc.notes}</p>}
                  {svc.declinedDate && daysBetween(svc.declinedDate, TODAY) >= 90 && (
                    <button className="mt-2 px-3 py-1 text-[10px] font-medium bg-amber-600 hover:bg-amber-700 text-white rounded transition-colors">
                      Re-pitch (90+ days)
                    </button>
                  )}
                </div>
              )}

              {svc.status === 'not_offered' && (
                <button className="mt-1 px-3 py-1 text-[10px] font-medium border border-[#1E293B] text-slate-400 hover:text-slate-200 hover:border-slate-500 rounded transition-colors">
                  Add to Pipeline
                </button>
              )}

              {svc.status === 'churned' && svc.notes && (
                <p className="text-[11px] text-slate-500 italic mt-1">{svc.notes}</p>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}

// ── Pipeline Kanban ───────────────────────────────────────────────────────────
function PipelineKanban({ rows }) {
  const columns = [
    { id: 'candidates', label: 'Upsell Candidates', color: 'border-t-slate-500' },
    { id: 'pitched',    label: 'Pitched',            color: 'border-t-amber-500' },
    { id: 'active',     label: 'Active',             color: 'border-t-emerald-500' },
    { id: 'declined',   label: 'Declined',           color: 'border-t-red-500' },
  ];

  const grouped = { candidates: [], pitched: [], active: [], declined: [] };
  rows.forEach(r => {
    const mrr = getClientExpansionMRR(r.id);
    const hasPitched = hasClientPitchedServices(r.id);
    const hasDeclined = hasClientDeclinedServices(r.id);
    const activeCount = getClientActiveServiceCount(r.id);

    if (activeCount > 0) grouped.active.push(r);
    else if (hasPitched) grouped.pitched.push(r);
    else if (hasDeclined) grouped.declined.push(r);
    else if (r.lifecycleMonth >= 3 && !r.onboarding) grouped.candidates.push(r);
  });

  const colMRR = {
    candidates: 0,
    pitched: grouped.pitched.reduce((s, r) => s + getClientPipelineMRR(r.id), 0),
    active: grouped.active.reduce((s, r) => s + getClientExpansionMRR(r.id), 0),
    declined: 0,
  };

  return (
    <div className="space-y-4">
      {/* Summary row */}
      <div className="grid grid-cols-4 gap-3">
        {columns.map(col => (
          <div key={col.id} className="text-center">
            <span className="text-[11px] text-slate-500">{grouped[col.id].length} clients</span>
            {colMRR[col.id] > 0 && (
              <span className="text-[11px] text-emerald-400 ml-2">{formatCurrency(colMRR[col.id])}/mo</span>
            )}
          </div>
        ))}
      </div>

      {/* Kanban columns */}
      <div className="grid grid-cols-4 gap-3">
        {columns.map(col => (
          <div key={col.id} className={`bg-[#0F172A] rounded-lg border border-[#1E293B] border-t-2 ${col.color} min-h-[200px]`}>
            <div className="px-3 py-2 border-b border-[#1E293B]">
              <h4 className="text-[11px] font-medium text-slate-400 uppercase tracking-[0.06em]">{col.label}</h4>
            </div>
            <div className="p-2 space-y-2 max-h-[400px] overflow-y-auto">
              {grouped[col.id].map(r => {
                const exp = expansionServicesMap[r.id];
                const mrr = getClientExpansionMRR(r.id);
                const pipelineMrr = getClientPipelineMRR(r.id);
                return (
                  <div key={r.id} className="bg-[#111827] rounded border border-[#1E293B] p-2.5">
                    <div className="flex items-center gap-1.5 mb-1">
                      <span className={`w-1.5 h-1.5 rounded-full ${HEALTH_DOT[r.status]}`} />
                      <span className="text-[11px] font-medium text-slate-200 truncate">{r.name}</span>
                    </div>
                    <p className="text-[10px] text-slate-500">Month {r.lifecycleMonth}</p>
                    {/* Service badges */}
                    <div className="flex flex-wrap gap-1 mt-1.5">
                      {exp && SERVICE_KEYS.map(key => {
                        const s = exp[key];
                        if (s.status === 'not_offered') return null;
                        const badge = STATUS_BADGE[s.status];
                        return (
                          <span key={key} className={`px-1.5 py-0.5 rounded text-[8px] font-medium border ${badge.bg} ${badge.text} ${badge.border}`}>
                            {SERVICE_LABELS[key].split(' ')[0]}
                          </span>
                        );
                      })}
                    </div>
                    {mrr > 0 && <p className="text-[10px] text-emerald-400 font-medium mt-1">{formatCurrency(mrr)}/mo</p>}
                    {pipelineMrr > 0 && col.id === 'pitched' && <p className="text-[10px] text-amber-400 mt-0.5">{formatCurrency(pipelineMrr)}/mo proposed</p>}
                  </div>
                );
              })}
              {grouped[col.id].length === 0 && (
                <p className="text-[10px] text-slate-600 text-center py-4">None</p>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

// ── Main Component ────────────────────────────────────────────────────────────
export default function ServiceExpansionTracker({ onNavigateToPage }) {
  const [filter, setFilter] = useState('all');
  const [search, setSearch] = useState('');
  const [sortBy, setSortBy] = useState('mrr');
  const [viewMode, setViewMode] = useState('table'); // 'table' | 'pipeline'
  const [selectedClient, setSelectedClient] = useState(null);

  const stats = getExpansionStats();

  // Build rows
  const rows = useMemo(() => {
    return allClients.filter(c => !c.onboarding || filter === 'all').map(c => ({
      ...c,
      expansionMRR: getClientExpansionMRR(c.id),
      activeServices: getClientActiveServiceCount(c.id),
      hasPitched: hasClientPitchedServices(c.id),
      hasDeclined: hasClientDeclinedServices(c.id),
      pipelineMRR: getClientPipelineMRR(c.id),
    }));
  }, [filter]);

  // Upsell candidates: 3+ months, no onboarding, no active, no pitched
  const upsellCandidates = rows.filter(r =>
    r.lifecycleMonth >= 3 && !r.onboarding && r.activeServices === 0 && !r.hasPitched && !r.hasDeclined
  );

  // Pipeline MRR
  const totalPipelineMRR = stats.totalPipelineMRR;
  const avgExpansionMRR = stats.activeClients > 0 ? Math.round(stats.totalMRR / stats.activeClients) : 0;

  // Filter
  const filtered = useMemo(() => {
    let result = rows;
    if (filter === 'active')    result = result.filter(r => r.activeServices > 0);
    if (filter === 'pipeline')  result = result.filter(r => r.hasPitched && r.activeServices === 0);
    if (filter === 'candidates') result = result.filter(r => r.lifecycleMonth >= 3 && !r.onboarding && r.activeServices === 0 && !r.hasPitched && !r.hasDeclined);
    if (filter === 'declined')  result = result.filter(r => r.hasDeclined && r.activeServices === 0 && !r.hasPitched);
    if (search.trim()) {
      const q = search.toLowerCase();
      result = result.filter(r => r.name.toLowerCase().includes(q));
    }
    return result;
  }, [rows, filter, search]);

  // Sort
  const sorted = useMemo(() => {
    return [...filtered].sort((a, b) => {
      if (sortBy === 'mrr') return b.expansionMRR - a.expansionMRR || a.name.localeCompare(b.name);
      if (sortBy === 'lifecycle') return b.lifecycleMonth - a.lifecycleMonth;
      if (sortBy === 'health') {
        const order = { red: 0, yellow: 1, green: 2 };
        return (order[a.status] ?? 3) - (order[b.status] ?? 3);
      }
      if (sortBy === 'name') return a.name.localeCompare(b.name);
      return 0;
    });
  }, [filtered, sortBy]);

  const filters = [
    { id: 'all',        label: 'All Clients' },
    { id: 'active',     label: `Active (${stats.activeClients})` },
    { id: 'pipeline',   label: `Pipeline (${stats.pitchedClients})` },
    { id: 'candidates', label: `Upsell Candidates (${upsellCandidates.length})` },
    { id: 'declined',   label: `Declined (${stats.declinedClients})` },
  ];

  return (
    <div className="space-y-5">
      {/* Header with cross-link */}
      {onNavigateToPage && (
        <div className="flex justify-end">
          <button
            onClick={onNavigateToPage}
            className="text-[12px] text-blue-400 hover:text-blue-300 transition-colors"
          >
            View Strategic Overview →
          </button>
        </div>
      )}

      {/* Summary tiles — 5 tiles */}
      <div className="grid grid-cols-2 lg:grid-cols-5 gap-3">
        <div className="bg-[#111827] rounded-lg border border-[#1E293B] p-4">
          <p className="text-[11px] text-slate-500 uppercase tracking-[0.08em] mb-1">Expansion MRR</p>
          <p className="text-[26px] font-semibold text-emerald-400 leading-none">{formatCurrency(stats.totalMRR)}</p>
          <p className="text-[11px] text-emerald-500 mt-1">+$1,200 vs last month</p>
        </div>
        <div className="bg-[#111827] rounded-lg border border-[#1E293B] p-4">
          <p className="text-[11px] text-slate-500 uppercase tracking-[0.08em] mb-1">Expansion Rate</p>
          <p className="text-[26px] font-semibold text-slate-100 leading-none">{stats.expansionRate}%</p>
          <div className="w-full bg-[#1E293B] rounded-full h-1.5 mt-2">
            <div className="bg-blue-500 h-1.5 rounded-full" style={{ width: `${Math.min(100, (stats.expansionRate / 50) * 100)}%` }} />
          </div>
          <p className="text-[10px] text-slate-500 mt-1">{stats.activeClients} of {stats.totalClients} · target 50%</p>
        </div>
        <div className="bg-[#111827] rounded-lg border border-[#1E293B] p-4">
          <p className="text-[11px] text-slate-500 uppercase tracking-[0.08em] mb-1">Pipeline Value</p>
          <p className="text-[26px] font-semibold text-amber-400 leading-none">{formatCurrency(totalPipelineMRR)}</p>
          <p className="text-[11px] text-slate-500 mt-1">{stats.pitchedClients} clients pitched</p>
        </div>
        <div className="bg-[#111827] rounded-lg border border-[#1E293B] p-4">
          <p className="text-[11px] text-slate-500 uppercase tracking-[0.08em] mb-1">Avg Expansion MRR</p>
          <p className="text-[26px] font-semibold text-slate-100 leading-none">{formatCurrency(avgExpansionMRR)}</p>
          <p className="text-[11px] text-slate-500 mt-1">per expanded client</p>
        </div>
        <div className="bg-[#111827] rounded-lg border border-[#1E293B] p-4">
          <p className="text-[11px] text-slate-500 uppercase tracking-[0.08em] mb-1">Upsell Candidates</p>
          <p className="text-[26px] font-semibold text-blue-400 leading-none">{upsellCandidates.length}</p>
          <p className="text-[11px] text-slate-500 mt-1">3+ mo, core only, green</p>
        </div>
      </div>

      {/* Table / Pipeline toggle + filters */}
      <ModuleCard title="Service Expansion by Client">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
          <div className="flex items-center gap-1 flex-wrap">
            {filters.map(f => (
              <button
                key={f.id}
                onClick={() => setFilter(f.id)}
                className={`px-3 py-1.5 text-[11px] rounded transition-colors ${
                  filter === f.id
                    ? 'bg-blue-600 text-white'
                    : 'text-slate-500 hover:text-slate-300 border border-[#1E293B] hover:border-slate-600'
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>
          <div className="flex items-center gap-2">
            {/* View toggle */}
            <div className="flex border border-[#1E293B] rounded overflow-hidden">
              <button
                onClick={() => setViewMode('table')}
                className={`px-3 py-1 text-[10px] font-medium ${viewMode === 'table' ? 'bg-blue-600 text-white' : 'text-slate-500 hover:text-slate-300'}`}
              >Table</button>
              <button
                onClick={() => setViewMode('pipeline')}
                className={`px-3 py-1 text-[10px] font-medium ${viewMode === 'pipeline' ? 'bg-blue-600 text-white' : 'text-slate-500 hover:text-slate-300'}`}
              >Pipeline</button>
            </div>
          </div>
        </div>

        {/* Search + Sort */}
        {viewMode === 'table' && (
          <div className="flex items-center gap-2 mb-4">
            <div className="relative flex-1 max-w-xs">
              <svg className="absolute left-2.5 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-slate-500 pointer-events-none" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
              <input
                type="text"
                placeholder="Search clients..."
                value={search}
                onChange={e => setSearch(e.target.value)}
                className="w-full pl-8 pr-3 py-1.5 text-[12px] bg-[#0F172A] text-slate-300 border border-[#1E293B] rounded placeholder-slate-600 focus:outline-none focus:border-slate-500"
              />
            </div>
            <select
              value={sortBy}
              onChange={e => setSortBy(e.target.value)}
              className="px-3 py-1.5 text-[11px] bg-[#0F172A] text-slate-300 border border-[#1E293B] rounded focus:outline-none focus:border-slate-500"
            >
              <option value="mrr">Sort: Expansion MRR</option>
              <option value="lifecycle">Sort: Lifecycle Month</option>
              <option value="health">Sort: Health Status</option>
              <option value="name">Sort: Name</option>
            </select>
          </div>
        )}

        {/* Table View */}
        {viewMode === 'table' && (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-[#1E293B]">
                  <th className="pb-2 pr-4 text-[10px] text-slate-600 uppercase tracking-[0.06em] font-medium">Client</th>
                  <th className="pb-2 pr-4 text-[10px] text-slate-600 uppercase tracking-[0.06em] font-medium text-center">Health</th>
                  <th className="pb-2 pr-4 text-[10px] text-slate-600 uppercase tracking-[0.06em] font-medium text-center">Month</th>
                  <th className="pb-2 pr-4 text-[10px] text-slate-600 uppercase tracking-[0.06em] font-medium text-center">Email Auto.</th>
                  <th className="pb-2 pr-4 text-[10px] text-slate-600 uppercase tracking-[0.06em] font-medium text-center">Landing Page</th>
                  <th className="pb-2 pr-4 text-[10px] text-slate-600 uppercase tracking-[0.06em] font-medium text-center">Backend Auto.</th>
                  <th className="pb-2 pr-4 text-[10px] text-slate-600 uppercase tracking-[0.06em] font-medium text-center">Other</th>
                  <th className="pb-2 text-[10px] text-slate-600 uppercase tracking-[0.06em] font-medium text-right">Exp. MRR</th>
                </tr>
              </thead>
              <tbody>
                {sorted.map(row => {
                  const exp = expansionServicesMap[row.id];
                  const hasAny = row.expansionMRR > 0;
                  return (
                    <tr
                      key={row.id}
                      onClick={() => setSelectedClient(row)}
                      className={`border-b border-[#1E293B]/50 last:border-0 hover:bg-[#1E293B]/20 cursor-pointer transition-colors ${hasAny ? '' : 'opacity-70'}`}
                    >
                      <td className="py-2.5 pr-4">
                        <span className="text-[12px] text-slate-200 whitespace-nowrap">{row.name}</span>
                      </td>
                      <td className="py-2.5 pr-4 text-center">
                        <span className={`w-2 h-2 rounded-full inline-block ${HEALTH_DOT[row.status]}`} />
                      </td>
                      <td className="py-2.5 pr-4 text-center text-[11px] text-slate-400 tabular-nums">{row.lifecycleMonth}</td>
                      <td className="py-2.5 pr-4 text-center">{exp ? <ServiceStatusCell svc={exp.emailAutomation} /> : '—'}</td>
                      <td className="py-2.5 pr-4 text-center">{exp ? <ServiceStatusCell svc={exp.landingPage} /> : '—'}</td>
                      <td className="py-2.5 pr-4 text-center">{exp ? <ServiceStatusCell svc={exp.backendAutomation} /> : '—'}</td>
                      <td className="py-2.5 pr-4 text-center">{exp ? <ServiceStatusCell svc={exp.other} /> : '—'}</td>
                      <td className="py-2.5 text-right">
                        {row.expansionMRR > 0 ? (
                          <span className="text-[12px] font-medium text-emerald-400 tabular-nums">+{formatCurrency(row.expansionMRR)}</span>
                        ) : (
                          <span className="text-slate-700 text-[11px]">—</span>
                        )}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}

        {/* Pipeline View */}
        {viewMode === 'pipeline' && <PipelineKanban rows={allClients} />}
      </ModuleCard>

      {/* Detail Panel */}
      {selectedClient && expansionServicesMap[selectedClient.id] && (
        <>
          <div className="fixed inset-0 bg-black/30 z-40" onClick={() => setSelectedClient(null)} />
          <DetailPanel
            client={selectedClient}
            expansion={expansionServicesMap[selectedClient.id]}
            onClose={() => setSelectedClient(null)}
          />
        </>
      )}
    </div>
  );
}
