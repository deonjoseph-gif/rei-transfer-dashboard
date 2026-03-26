import { useMemo } from 'react';
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, LineChart, Line,
} from 'recharts';
import ModuleCard from '../../components/ModuleCard';
import { allClients, daysBetween } from '../../data/csDataV2';
import {
  expansionServicesMap, SERVICE_KEYS, SERVICE_LABELS,
  getClientExpansionMRR, getClientActiveServiceCount,
  hasClientPitchedServices, hasClientDeclinedServices,
  getClientPipelineMRR, getExpansionStats, expansionMRRHistory,
} from '../../data/expansionData';
import { formatCurrency, formatCurrencyFull, TOOLTIP_STYLE, GRID_STROKE, AXIS_TICK } from '../../utils/formatters';

const TODAY = '2026-03-25';
const PIE_COLORS = ['#475569', '#60a5fa', '#a78bfa', '#34d399'];
const HEALTH_DOT = { green: 'bg-emerald-500', yellow: 'bg-amber-500', red: 'bg-red-500' };

// ── Main Page ─────────────────────────────────────────────────────────────────
export default function ServiceExpansionPage({ onBack, onNavigateToCS }) {
  const stats = getExpansionStats();

  // Build client enrichment
  const clients = useMemo(() => allClients.map(c => ({
    ...c,
    expansionMRR: getClientExpansionMRR(c.id),
    activeServices: getClientActiveServiceCount(c.id),
    hasPitched: hasClientPitchedServices(c.id),
    hasDeclined: hasClientDeclinedServices(c.id),
    pipelineMRR: getClientPipelineMRR(c.id),
  })), []);

  const activeExpClients = clients.filter(c => c.activeServices > 0);
  const pitchedClients = clients.filter(c => c.hasPitched && c.activeServices === 0);
  const upsellCandidates = clients.filter(c =>
    c.lifecycleMonth >= 3 && !c.onboarding && c.activeServices === 0 && !c.hasPitched && !c.hasDeclined
  );

  // Client breakdown by expansion count
  const coreOnly = clients.filter(c => c.activeServices === 0).length;
  const oneExp = clients.filter(c => c.activeServices === 1).length;
  const twoExp = clients.filter(c => c.activeServices === 2).length;
  const threeExp = clients.filter(c => c.activeServices >= 3).length;

  const pieData = [
    { name: `Core Only (${coreOnly})`, value: coreOnly },
    { name: `1 Expansion (${oneExp})`, value: oneExp },
    { name: `2 Expansions (${twoExp})`, value: twoExp },
    { name: `3+ Expansions (${threeExp})`, value: threeExp },
  ];

  // Average MRR by expansion count
  const avgMRRByCount = [
    { label: 'Core Only', avg: clients.filter(c => c.activeServices === 0 && !c.onboarding).length > 0
      ? Math.round(clients.filter(c => c.activeServices === 0 && !c.onboarding).reduce((s, c) => s + c.monthlyValue, 0) / clients.filter(c => c.activeServices === 0 && !c.onboarding).length)
      : 0 },
    { label: '1 Expansion', avg: oneExp > 0
      ? Math.round(clients.filter(c => c.activeServices === 1).reduce((s, c) => s + c.monthlyValue + c.expansionMRR, 0) / oneExp)
      : 0 },
    { label: '2 Expansions', avg: twoExp > 0
      ? Math.round(clients.filter(c => c.activeServices === 2).reduce((s, c) => s + c.monthlyValue + c.expansionMRR, 0) / twoExp)
      : 0 },
    { label: '3+ Expansions', avg: threeExp > 0
      ? Math.round(clients.filter(c => c.activeServices >= 3).reduce((s, c) => s + c.monthlyValue + c.expansionMRR, 0) / threeExp)
      : 0 },
  ];

  // Top 10 expanded clients
  const topClients = [...activeExpClients].sort((a, b) => b.expansionMRR - a.expansionMRR).slice(0, 10);

  // 12-month projection
  const currentRate = stats.expansionRate;
  const targetRate = 50;
  const currentMRR = stats.totalMRR;
  const avgMRRPerExpClient = stats.activeClients > 0 ? Math.round(stats.totalMRR / stats.activeClients) : 690;
  const projectedClients = Math.round(stats.totalClients * (targetRate / 100));
  const projectedMRR = projectedClients * avgMRRPerExpClient;
  const projected12MonthRevenue = Math.round(((currentMRR + projectedMRR) / 2) * 12);

  // Pitch-to-close data
  const { serviceStats } = stats;
  const allActiveServices = SERVICE_KEYS.reduce((s, k) => s + serviceStats[k].active, 0);
  const allDeclinedServices = SERVICE_KEYS.reduce((s, k) => s + serviceStats[k].declined, 0);
  const overallCloseRate = (allActiveServices + allDeclinedServices) > 0
    ? Math.round((allActiveServices / (allActiveServices + allDeclinedServices)) * 100)
    : 0;

  // Upsell tiers
  const tier1 = upsellCandidates.filter(c => c.status === 'green');
  const tier2 = pitchedClients.filter(c => {
    const exp = expansionServicesMap[c.id];
    if (!exp) return false;
    return SERVICE_KEYS.some(k => {
      const s = exp[k];
      return s.status === 'pitched' && s.pitchedDate && daysBetween(s.pitchedDate, TODAY) >= 14;
    });
  });
  const tier3 = clients.filter(c => {
    if (c.activeServices > 0 || c.hasPitched) return false;
    const exp = expansionServicesMap[c.id];
    if (!exp) return false;
    return SERVICE_KEYS.some(k => {
      const s = exp[k];
      return s.status === 'declined' && s.declinedDate && daysBetween(s.declinedDate, TODAY) >= 90;
    });
  });

  return (
    <div className="space-y-5">
      {/* Header */}
      <div className="flex items-start justify-between">
        <div>
          <h1 className="text-[17px] font-semibold text-slate-100">Service Expansion</h1>
          <p className="text-[12px] text-slate-500 mt-0.5">Turning {stats.totalClients} clients into a growing revenue base</p>
        </div>
        <div className="flex items-center gap-3">
          {onNavigateToCS && (
            <button onClick={onNavigateToCS} className="text-[12px] text-blue-400 hover:text-blue-300 transition-colors">
              Manage Expansions in Client Success →
            </button>
          )}
          {onBack && (
            <button onClick={onBack} className="text-[12px] text-slate-400 hover:text-white transition-colors">← Back</button>
          )}
        </div>
      </div>

      {/* Hero tiles */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        <div className="bg-emerald-500/5 border border-emerald-500/15 rounded-lg p-4">
          <div className="text-[11px] text-slate-500 uppercase tracking-[0.06em] mb-1">Expansion MRR</div>
          <div className="text-[28px] font-bold text-emerald-400 tabular-nums leading-none">{formatCurrency(stats.totalMRR)}</div>
          <div className="text-[11px] text-emerald-500 mt-1">+$1,200 vs last month</div>
        </div>
        <div className="bg-blue-500/5 border border-blue-500/15 rounded-lg p-4">
          <div className="text-[11px] text-slate-500 uppercase tracking-[0.06em] mb-1">Expansion Rate</div>
          <div className="text-[28px] font-bold text-blue-400 tabular-nums leading-none">{stats.expansionRate}%</div>
          <div className="w-full bg-[#1E293B] rounded-full h-1.5 mt-2">
            <div className="bg-blue-500 h-1.5 rounded-full" style={{ width: `${Math.min(100, (stats.expansionRate / 50) * 100)}%` }} />
          </div>
          <div className="text-[10px] text-slate-500 mt-1">target 50%</div>
        </div>
        <div className="bg-purple-500/5 border border-purple-500/15 rounded-lg p-4">
          <div className="text-[11px] text-slate-500 uppercase tracking-[0.06em] mb-1">Revenue Per Client</div>
          <div className="text-[28px] font-bold text-purple-400 tabular-nums leading-none">{formatCurrencyFull(avgMRRByCount[0].avg + (stats.activeClients > 0 ? Math.round(stats.totalMRR / stats.activeClients) : 0))}</div>
          <div className="text-[11px] text-slate-500 mt-1">core + avg expansion</div>
        </div>
        <div className="bg-amber-500/5 border border-amber-500/15 rounded-lg p-4">
          <div className="text-[11px] text-slate-500 uppercase tracking-[0.06em] mb-1">12-Month Projection</div>
          <div className="text-[28px] font-bold text-amber-400 tabular-nums leading-none">{formatCurrency(projected12MonthRevenue)}</div>
          <div className="text-[11px] text-slate-500 mt-1">if rate grows to 50%</div>
        </div>
      </div>

      {/* Revenue Opportunity Analysis — 3 panels */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        {/* Panel 1: Current State */}
        <ModuleCard title="Current State">
          <div className="h-48 flex items-center justify-center">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={pieData} cx="50%" cy="50%" innerRadius={40} outerRadius={70} dataKey="value" paddingAngle={2}>
                  {pieData.map((_, i) => <Cell key={i} fill={PIE_COLORS[i]} />)}
                </Pie>
                <Tooltip contentStyle={TOOLTIP_STYLE} />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="space-y-1.5 mt-2">
            {pieData.map((d, i) => (
              <div key={d.name} className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded" style={{ backgroundColor: PIE_COLORS[i] }} />
                  <span className="text-[11px] text-slate-400">{d.name}</span>
                </div>
              </div>
            ))}
          </div>
          <p className="text-[11px] text-slate-500 mt-3 pt-3 border-t border-[#1E293B]">
            Total Expansion MRR: <span className="text-emerald-400 font-medium">{formatCurrency(stats.totalMRR)}/mo</span>
          </p>
        </ModuleCard>

        {/* Panel 2: Pipeline Opportunity */}
        <ModuleCard title="Pipeline Opportunity">
          <div className="space-y-4">
            <div className="bg-[#0F172A] rounded-lg border border-[#1E293B] p-3">
              <p className="text-[11px] text-slate-500 uppercase mb-1">If all pitched convert</p>
              <p className="text-[20px] font-bold text-amber-400 tabular-nums">+{formatCurrency(stats.totalPipelineMRR)}/mo</p>
              <p className="text-[11px] text-slate-500 mt-1">
                New rate: {Math.round(((stats.activeClients + stats.pitchedClients) / stats.totalClients) * 100)}%
              </p>
            </div>
            <div className="bg-[#0F172A] rounded-lg border border-[#1E293B] p-3">
              <p className="text-[11px] text-slate-500 uppercase mb-1">Total addressable (all candidates)</p>
              <p className="text-[20px] font-bold text-blue-400 tabular-nums">+{formatCurrency(upsellCandidates.length * avgMRRPerExpClient)}/mo</p>
              <p className="text-[11px] text-slate-500 mt-1">
                {upsellCandidates.length} candidates × {formatCurrency(avgMRRPerExpClient)} avg × {overallCloseRate}% close rate
              </p>
            </div>
            <div className="bg-[#0F172A] rounded-lg border border-[#1E293B] p-3">
              <p className="text-[11px] text-slate-500 uppercase mb-1">Realistic upside</p>
              <p className="text-[20px] font-bold text-emerald-400 tabular-nums">
                +{formatCurrency(Math.round(upsellCandidates.length * avgMRRPerExpClient * (overallCloseRate / 100)))}/mo
              </p>
              <p className="text-[11px] text-slate-500 mt-1">at {overallCloseRate}% close rate</p>
            </div>
          </div>
        </ModuleCard>

        {/* Panel 3: Revenue Per Client Multiplier */}
        <ModuleCard title="Revenue Multiplier">
          <div className="h-52">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={avgMRRByCount} layout="vertical">
                <CartesianGrid strokeDasharray="3 3" stroke={GRID_STROKE} />
                <XAxis type="number" tick={AXIS_TICK} tickFormatter={v => `$${(v / 1000).toFixed(1)}K`} />
                <YAxis type="category" dataKey="label" tick={AXIS_TICK} width={100} />
                <Tooltip contentStyle={TOOLTIP_STYLE} formatter={(v) => [`$${v.toLocaleString()}`, 'Avg MRR']} />
                <Bar dataKey="avg" fill="#60a5fa" radius={[0, 4, 4, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
          <p className="text-[11px] text-slate-500 mt-2">
            Clients with 3+ expansions generate <span className="text-emerald-400 font-medium">
            {avgMRRByCount[3].avg > 0 && avgMRRByCount[0].avg > 0
              ? `${(avgMRRByCount[3].avg / avgMRRByCount[0].avg).toFixed(1)}x`
              : 'N/A'}
            </span> the revenue of core-only clients.
          </p>
        </ModuleCard>
      </div>

      {/* Service Performance Breakdown */}
      <ModuleCard title="Service Performance Breakdown">
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="border-b border-[#1E293B]">
                <th className="pb-2 text-[10px] text-slate-600 uppercase tracking-[0.06em] font-medium">Service</th>
                <th className="pb-2 text-[10px] text-slate-600 uppercase tracking-[0.06em] font-medium text-center">Active</th>
                <th className="pb-2 text-[10px] text-slate-600 uppercase tracking-[0.06em] font-medium text-right">Total MRR</th>
                <th className="pb-2 text-[10px] text-slate-600 uppercase tracking-[0.06em] font-medium text-right">Avg MRR</th>
                <th className="pb-2 text-[10px] text-slate-600 uppercase tracking-[0.06em] font-medium text-center">Pipeline</th>
                <th className="pb-2 text-[10px] text-slate-600 uppercase tracking-[0.06em] font-medium text-center">Close Rate</th>
              </tr>
            </thead>
            <tbody>
              {SERVICE_KEYS.map(key => {
                const ss = serviceStats[key];
                return (
                  <tr key={key} className="border-b border-[#1E293B]/50">
                    <td className="py-3 text-[12px] font-medium text-slate-200">{SERVICE_LABELS[key]}</td>
                    <td className="py-3 text-center text-[12px] text-slate-300 tabular-nums">{ss.active}</td>
                    <td className="py-3 text-right text-[12px] text-emerald-400 font-medium tabular-nums">{formatCurrency(ss.totalMRR)}</td>
                    <td className="py-3 text-right text-[12px] text-slate-300 tabular-nums">{formatCurrencyFull(ss.avgMRR)}</td>
                    <td className="py-3 text-center text-[12px] text-amber-400 tabular-nums">{ss.pitched}</td>
                    <td className="py-3 text-center">
                      <span className={`text-[12px] font-medium tabular-nums ${ss.closeRate >= 80 ? 'text-emerald-400' : ss.closeRate >= 60 ? 'text-amber-400' : 'text-red-400'}`}>
                        {ss.closeRate}%
                      </span>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
        {/* Insight callouts */}
        <div className="grid grid-cols-3 gap-3 mt-4 pt-4 border-t border-[#1E293B]">
          {(() => {
            const highest = SERVICE_KEYS.reduce((best, k) => serviceStats[k].closeRate > (serviceStats[best]?.closeRate ?? 0) ? k : best, SERVICE_KEYS[0]);
            const mostMRR = SERVICE_KEYS.reduce((best, k) => serviceStats[k].totalMRR > (serviceStats[best]?.totalMRR ?? 0) ? k : best, SERVICE_KEYS[0]);
            const mostPipeline = SERVICE_KEYS.reduce((best, k) => serviceStats[k].pitched > (serviceStats[best]?.pitched ?? 0) ? k : best, SERVICE_KEYS[0]);
            return [
              { label: 'Highest Close Rate', value: SERVICE_LABELS[highest], detail: `${serviceStats[highest].closeRate}%`, color: 'text-emerald-400' },
              { label: 'Highest MRR', value: SERVICE_LABELS[mostMRR], detail: formatCurrency(serviceStats[mostMRR].totalMRR), color: 'text-blue-400' },
              { label: 'Most Pipeline', value: SERVICE_LABELS[mostPipeline], detail: `${serviceStats[mostPipeline].pitched} pitched`, color: 'text-amber-400' },
            ];
          })().map(insight => (
            <div key={insight.label} className="bg-[#0F172A] rounded-lg border border-[#1E293B] p-3 text-center">
              <p className="text-[10px] text-slate-500 uppercase">{insight.label}</p>
              <p className={`text-[13px] font-medium ${insight.color} mt-0.5`}>{insight.value}</p>
              <p className="text-[11px] text-slate-500 mt-0.5">{insight.detail}</p>
            </div>
          ))}
        </div>
      </ModuleCard>

      {/* Expansion Timeline */}
      <ModuleCard title="Expansion Growth Timeline">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
          <div>
            <h3 className="text-[11px] text-slate-500 uppercase tracking-[0.06em] font-medium mb-3">Monthly Expansion MRR</h3>
            <div className="h-48">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={expansionMRRHistory}>
                  <CartesianGrid strokeDasharray="3 3" stroke={GRID_STROKE} />
                  <XAxis dataKey="month" tick={AXIS_TICK} />
                  <YAxis tick={AXIS_TICK} tickFormatter={v => `$${(v / 1000).toFixed(0)}K`} />
                  <Tooltip contentStyle={TOOLTIP_STYLE} formatter={(v) => [`$${v.toLocaleString()}`, 'MRR']} />
                  <Bar dataKey="mrr" fill="#34d399" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
          <div>
            <h3 className="text-[11px] text-slate-500 uppercase tracking-[0.06em] font-medium mb-3">Expansion Rate Over Time</h3>
            <div className="h-48">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={expansionMRRHistory}>
                  <CartesianGrid strokeDasharray="3 3" stroke={GRID_STROKE} />
                  <XAxis dataKey="month" tick={AXIS_TICK} />
                  <YAxis domain={[0, 60]} tick={AXIS_TICK} tickFormatter={v => `${v}%`} />
                  <Tooltip contentStyle={TOOLTIP_STYLE} formatter={(v) => [`${v}%`, 'Rate']} />
                  <Line type="monotone" dataKey="rate" stroke="#60a5fa" strokeWidth={2} dot={{ r: 3 }} />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>
      </ModuleCard>

      {/* Top Expanded Clients */}
      <ModuleCard title="Top Expanded Clients">
        <div className="space-y-2">
          {topClients.map((c, i) => {
            const exp = expansionServicesMap[c.id];
            return (
              <div key={c.id} className={`flex items-center justify-between p-3 rounded-lg bg-[#0F172A] border border-[#1E293B] ${
                i < 3 ? `border-l-4 ${i === 0 ? 'border-l-amber-400' : i === 1 ? 'border-l-slate-300' : 'border-l-amber-700'}` : ''
              }`}>
                <div className="flex items-center gap-3">
                  <span className={`text-[13px] font-bold w-6 text-center tabular-nums ${
                    i === 0 ? 'text-amber-400' : i === 1 ? 'text-slate-300' : i === 2 ? 'text-amber-700' : 'text-slate-500'
                  }`}>#{i + 1}</span>
                  <div>
                    <div className="flex items-center gap-2">
                      <span className={`w-1.5 h-1.5 rounded-full ${HEALTH_DOT[c.status]}`} />
                      <span className="text-[12px] font-medium text-slate-200">{c.name}</span>
                    </div>
                    <div className="flex items-center gap-2 mt-0.5">
                      <span className="text-[10px] text-slate-500">Month {c.lifecycleMonth}</span>
                      <div className="flex gap-1">
                        {exp && SERVICE_KEYS.map(key => {
                          if (exp[key].status !== 'active') return null;
                          return (
                            <span key={key} className="px-1.5 py-0.5 rounded text-[8px] font-medium bg-emerald-500/8 text-emerald-400 border border-emerald-500/15">
                              {SERVICE_LABELS[key].split(' ')[0]}
                            </span>
                          );
                        })}
                      </div>
                    </div>
                  </div>
                </div>
                <span className="text-[13px] font-semibold text-emerald-400 tabular-nums">{formatCurrency(c.expansionMRR)}/mo</span>
              </div>
            );
          })}
        </div>
      </ModuleCard>

      {/* Upsell Opportunity Board */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        {/* Tier 1 */}
        <ModuleCard title="Tier 1 — Ready to Pitch Now">
          <p className="text-[11px] text-slate-500 mb-3">Green health, 3+ months, no expansion</p>
          <div className="space-y-2 max-h-[300px] overflow-y-auto">
            {tier1.length === 0 && <p className="text-[11px] text-slate-600 text-center py-4">No candidates</p>}
            {tier1.map(c => (
              <div key={c.id} className="bg-[#0F172A] rounded border border-[#1E293B] p-2.5">
                <div className="flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                  <span className="text-[11px] font-medium text-slate-200">{c.name}</span>
                </div>
                <p className="text-[10px] text-slate-500 mt-0.5">Month {c.lifecycleMonth} · Est. {formatCurrency(avgMRRPerExpClient)}/mo</p>
                <p className="text-[10px] text-blue-400 mt-0.5">Recommend: Email Automation</p>
              </div>
            ))}
          </div>
        </ModuleCard>

        {/* Tier 2 */}
        <ModuleCard title="Tier 2 — Follow Up Required">
          <p className="text-[11px] text-slate-500 mb-3">Pitched 14+ days ago, no response</p>
          <div className="space-y-2 max-h-[300px] overflow-y-auto">
            {tier2.length === 0 && <p className="text-[11px] text-slate-600 text-center py-4">No follow-ups needed</p>}
            {tier2.map(c => {
              const exp = expansionServicesMap[c.id];
              const pitchedSvc = exp ? SERVICE_KEYS.find(k => exp[k].status === 'pitched') : null;
              const pitchedDate = pitchedSvc ? exp[pitchedSvc].pitchedDate : null;
              const days = pitchedDate ? daysBetween(pitchedDate, TODAY) : 0;
              return (
                <div key={c.id} className="bg-[#0F172A] rounded border border-amber-500/15 p-2.5">
                  <div className="flex items-center gap-1.5">
                    <span className={`w-1.5 h-1.5 rounded-full ${HEALTH_DOT[c.status]}`} />
                    <span className="text-[11px] font-medium text-slate-200">{c.name}</span>
                  </div>
                  <p className="text-[10px] text-amber-400 mt-0.5">{days} days since pitched · {pitchedSvc ? SERVICE_LABELS[pitchedSvc] : ''}</p>
                </div>
              );
            })}
          </div>
        </ModuleCard>

        {/* Tier 3 */}
        <ModuleCard title="Tier 3 — Re-pitch Candidates">
          <p className="text-[11px] text-slate-500 mb-3">Declined 90+ days ago</p>
          <div className="space-y-2 max-h-[300px] overflow-y-auto">
            {tier3.length === 0 && <p className="text-[11px] text-slate-600 text-center py-4">No re-pitch candidates yet</p>}
            {tier3.map(c => {
              const exp = expansionServicesMap[c.id];
              const declinedSvc = exp ? SERVICE_KEYS.find(k => exp[k].status === 'declined') : null;
              const declinedDate = declinedSvc ? exp[declinedSvc].declinedDate : null;
              return (
                <div key={c.id} className="bg-[#0F172A] rounded border border-[#1E293B] p-2.5">
                  <div className="flex items-center gap-1.5">
                    <span className={`w-1.5 h-1.5 rounded-full ${HEALTH_DOT[c.status]}`} />
                    <span className="text-[11px] font-medium text-slate-200">{c.name}</span>
                  </div>
                  <p className="text-[10px] text-slate-500 mt-0.5">Declined {declinedDate} · {declinedSvc ? SERVICE_LABELS[declinedSvc] : ''}</p>
                </div>
              );
            })}
          </div>
        </ModuleCard>
      </div>

      {/* Expansion Playbook */}
      <ModuleCard title="Expansion Playbook">
        <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
          {[
            {
              step: 1, title: 'Identify', owner: 'Automated',
              desc: 'Upsell Candidates filter: 3+ months, green health, core only',
              metric: `${upsellCandidates.length} candidates now`,
            },
            {
              step: 2, title: 'Pitch', owner: 'Bria',
              desc: 'Month 3-4 check-in call. Lead with email automation for most clients.',
              metric: `${overallCloseRate}% close rate`,
            },
            {
              step: 3, title: 'Track', owner: 'Bria',
              desc: 'Log every pitch with date and service in the pipeline kanban.',
              metric: `${stats.pitchedClients} in pipeline`,
            },
            {
              step: 4, title: 'Activate', owner: 'Christian',
              desc: 'Technical setup and handoff when client says yes.',
              metric: `${stats.activeClients} active`,
            },
            {
              step: 5, title: 'Review', owner: 'Monthly',
              desc: 'Check expansion client health vs core-only. Validate retention impact.',
              metric: `${stats.expansionRate}% rate`,
            },
          ].map(s => (
            <div key={s.step} className="bg-[#0F172A] rounded-lg border border-[#1E293B] p-4">
              <div className="flex items-center gap-2 mb-2">
                <span className="w-6 h-6 rounded-full bg-blue-600 flex items-center justify-center text-[10px] font-bold text-white">{s.step}</span>
                <span className="text-[12px] font-medium text-slate-200">{s.title}</span>
              </div>
              <p className="text-[11px] text-slate-500 leading-relaxed">{s.desc}</p>
              <div className="mt-2 pt-2 border-t border-[#1E293B]">
                <span className="text-[10px] text-slate-600 uppercase">Owner:</span>
                <span className="text-[10px] text-slate-400 ml-1">{s.owner}</span>
              </div>
              <p className="text-[10px] text-blue-400 mt-1">{s.metric}</p>
            </div>
          ))}
        </div>

        {/* Pitch talking points */}
        <div className="mt-5 pt-5 border-t border-[#1E293B]">
          <h3 className="text-[11px] text-slate-500 uppercase tracking-[0.06em] font-medium mb-3">Pitch Talking Points</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            <div className="bg-[#0F172A] rounded border border-[#1E293B] p-3">
              <p className="text-[11px] font-medium text-emerald-400 mb-1">Email Automation</p>
              <p className="text-[11px] text-slate-400 leading-relaxed">"Your follow-up process is manual right now — we can automate sequences that run while your team focuses on new leads."</p>
            </div>
            <div className="bg-[#0F172A] rounded border border-[#1E293B] p-3">
              <p className="text-[11px] font-medium text-blue-400 mb-1">Landing Page</p>
              <p className="text-[11px] text-slate-400 leading-relaxed">"Your ad traffic is going somewhere — a dedicated landing page converts that traffic better and we handle the whole build."</p>
            </div>
            <div className="bg-[#0F172A] rounded border border-[#1E293B] p-3">
              <p className="text-[11px] font-medium text-purple-400 mb-1">Backend Automation</p>
              <p className="text-[11px] text-slate-400 leading-relaxed">"The manual work your team does after a deal closes can be automated — onboarding sequences, fulfillment triggers, the whole backend."</p>
            </div>
          </div>
        </div>
      </ModuleCard>
    </div>
  );
}
