import { useState, useMemo } from 'react';
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell,
} from 'recharts';
import ModuleCard from '../../components/ModuleCard';
import {
  partnerProfiles,
  TIER_CONFIG,
  PARTNER_STATUS,
  referralProgramConfig,
  getPartnerOverviewStats,
  getPartnerReferrals,
  getPartnerLeads,
  getLeaderboardData,
  getDormantPartners,
  getProgramReadinessScore,
  referralSources,
} from '../../data/referralPartnerData';
import { getReferralIntelligence } from '../../data/marketingData';
import { formatCurrency, formatCurrencyFull, TOOLTIP_STYLE, GRID_STROKE, AXIS_TICK } from '../../utils/formatters';

const REF_STATUS = {
  pending:     { bg: 'bg-blue-500/8',    text: 'text-blue-400',    border: 'border-blue-500/15', label: 'Pending' },
  closed_won:  { bg: 'bg-emerald-500/8',  text: 'text-emerald-400',  border: 'border-emerald-500/15', label: 'Won' },
  closed_lost: { bg: 'bg-red-500/8',      text: 'text-red-400',      border: 'border-red-500/15', label: 'Lost' },
};

const LOG_TYPE_ICONS = {
  referral: { icon: '→', color: 'text-emerald-400', bg: 'bg-emerald-500/10' },
  meeting:  { icon: '☕', color: 'text-blue-400',    bg: 'bg-blue-500/10' },
  call:     { icon: '📞', color: 'text-purple-400',  bg: 'bg-purple-500/10' },
  email:    { icon: '✉', color: 'text-slate-400',   bg: 'bg-slate-500/10' },
  gift:     { icon: '🎁', color: 'text-amber-400',   bg: 'bg-amber-500/10' },
  event:    { icon: '🎤', color: 'text-pink-400',    bg: 'bg-pink-500/10' },
};

const PIE_COLORS = ['#60a5fa', '#a78bfa', '#34d399', '#fbbf24', '#f87171', '#fb923c'];

// ── Overview Tiles ──────────────────────────────────────────────────────
function OverviewTiles({ stats }) {
  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
      <div className="bg-purple-500/5 border border-purple-500/15 rounded-lg p-4">
        <div className="text-[11px] text-slate-500 uppercase tracking-[0.06em] mb-1">Total Partners</div>
        <div className="text-[28px] font-bold text-purple-400 tabular-nums leading-none">{stats.totalPartners}</div>
        <div className="text-[11px] text-slate-500 mt-1">{stats.activePartners} active, {stats.atRiskPartners} at risk</div>
      </div>
      <div className="bg-emerald-500/5 border border-emerald-500/15 rounded-lg p-4">
        <div className="text-[11px] text-slate-500 uppercase tracking-[0.06em] mb-1">Referral Revenue</div>
        <div className="text-[28px] font-bold text-emerald-400 tabular-nums leading-none">{formatCurrency(stats.totalReferralRevenue)}</div>
        <div className="text-[11px] text-slate-500 mt-1">{stats.totalReferrals} referrals, $0 CPA</div>
      </div>
      <div className="bg-blue-500/5 border border-blue-500/15 rounded-lg p-4">
        <div className="text-[11px] text-slate-500 uppercase tracking-[0.06em] mb-1">Pipeline Value</div>
        <div className="text-[28px] font-bold text-blue-400 tabular-nums leading-none">{formatCurrency(stats.pipelineValue)}</div>
        <div className="text-[11px] text-slate-500 mt-1">{stats.thisMonthReferrals} referrals this month</div>
      </div>
      <div className="bg-amber-500/5 border border-amber-500/15 rounded-lg p-4">
        <div className="text-[11px] text-slate-500 uppercase tracking-[0.06em] mb-1">Avg Deal Size</div>
        <div className="text-[28px] font-bold text-amber-400 tabular-nums leading-none">{formatCurrencyFull(stats.avgDealSize)}</div>
        <div className="text-[11px] text-emerald-400 mt-1">saves ${stats.costSavingsPerDeal}/deal vs paid</div>
      </div>
    </div>
  );
}

// ── Partner Directory ───────────────────────────────────────────────────
function PartnerDirectory({ onSelectPartner }) {
  const [search, setSearch] = useState('');
  const [filterStatus, setFilterStatus] = useState('all');
  const [filterTier, setFilterTier] = useState('all');

  const filtered = useMemo(() => {
    let results = [...partnerProfiles];
    const q = search.toLowerCase();
    if (q) {
      results = results.filter(p =>
        p.name.toLowerCase().includes(q) ||
        p.company.toLowerCase().includes(q) ||
        p.type.toLowerCase().includes(q)
      );
    }
    if (filterStatus !== 'all') results = results.filter(p => p.status === filterStatus);
    if (filterTier !== 'all') results = results.filter(p => p.tier === filterTier);
    return results;
  }, [search, filterStatus, filterTier]);

  return (
    <ModuleCard title="Partner Directory">
      {/* Filters */}
      <div className="flex flex-wrap items-center gap-2 mb-4">
        <div className="relative flex-1 min-w-[180px]">
          <svg className="absolute left-2.5 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-slate-500 pointer-events-none" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
          <input
            type="text"
            placeholder="Search partners..."
            value={search}
            onChange={e => setSearch(e.target.value)}
            className="w-full pl-8 pr-3 py-1.5 text-[12px] bg-[#0F172A] text-slate-300 border border-[#1E293B] rounded placeholder-slate-600 focus:outline-none focus:border-slate-500"
          />
        </div>
        <select
          value={filterStatus}
          onChange={e => setFilterStatus(e.target.value)}
          className="px-3 py-1.5 text-[12px] bg-[#0F172A] text-slate-300 border border-[#1E293B] rounded focus:outline-none focus:border-slate-500"
        >
          <option value="all">All Status</option>
          <option value="active">Active</option>
          <option value="at-risk">At Risk</option>
          <option value="dormant">Dormant</option>
        </select>
        <select
          value={filterTier}
          onChange={e => setFilterTier(e.target.value)}
          className="px-3 py-1.5 text-[12px] bg-[#0F172A] text-slate-300 border border-[#1E293B] rounded focus:outline-none focus:border-slate-500"
        >
          <option value="all">All Tiers</option>
          <option value="gold">Gold</option>
          <option value="silver">Silver</option>
          <option value="bronze">Bronze</option>
        </select>
      </div>

      {/* Table */}
      <div className="overflow-x-auto">
        <table className="w-full text-left">
          <thead>
            <tr className="border-b border-[#1E293B]">
              <th className="pb-2 text-[11px] text-slate-500 uppercase tracking-[0.06em] font-medium">Partner</th>
              <th className="pb-2 text-[11px] text-slate-500 uppercase tracking-[0.06em] font-medium">Type</th>
              <th className="pb-2 text-[11px] text-slate-500 uppercase tracking-[0.06em] font-medium text-center">Tier</th>
              <th className="pb-2 text-[11px] text-slate-500 uppercase tracking-[0.06em] font-medium text-center">Status</th>
              <th className="pb-2 text-[11px] text-slate-500 uppercase tracking-[0.06em] font-medium text-right">Deals</th>
              <th className="pb-2 text-[11px] text-slate-500 uppercase tracking-[0.06em] font-medium text-right">Revenue</th>
              <th className="pb-2 text-[11px] text-slate-500 uppercase tracking-[0.06em] font-medium text-right">Close Rate</th>
              <th className="pb-2 text-[11px] text-slate-500 uppercase tracking-[0.06em] font-medium text-right">Last Referral</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map(p => {
              const tier = TIER_CONFIG[p.tier];
              const status = PARTNER_STATUS[p.status];
              const src = referralSources.find(s => s.name === p.name);
              return (
                <tr
                  key={p.id}
                  onClick={() => onSelectPartner(p)}
                  className="border-b border-[#1E293B]/50 hover:bg-[#1E293B]/30 cursor-pointer transition-colors"
                >
                  <td className="py-3">
                    <div className="flex items-center gap-2.5">
                      <div className="w-8 h-8 rounded-full bg-[#1E293B] flex items-center justify-center flex-shrink-0">
                        <span className="text-[10px] font-bold text-slate-400">{p.initials}</span>
                      </div>
                      <div>
                        <p className="text-[12px] font-medium text-slate-200">{p.name}</p>
                        <p className="text-[11px] text-slate-600">{p.company}</p>
                      </div>
                    </div>
                  </td>
                  <td className="py-3 text-[12px] text-slate-400">{p.type}</td>
                  <td className="py-3 text-center">
                    <span className={`px-2 py-0.5 rounded text-[10px] font-medium ${tier.bg} ${tier.border} border ${tier.color}`}>
                      {tier.label}
                    </span>
                  </td>
                  <td className="py-3 text-center">
                    <div className="flex items-center justify-center gap-1.5">
                      <span className={`w-1.5 h-1.5 rounded-full ${status.dot}`} />
                      <span className={`text-[11px] ${status.text}`}>{status.label}</span>
                    </div>
                  </td>
                  <td className="py-3 text-right text-[12px] text-slate-300 tabular-nums">{src?.totalDeals || 0}</td>
                  <td className="py-3 text-right text-[12px] text-emerald-400 tabular-nums font-medium">{formatCurrency(src?.totalValue || 0)}</td>
                  <td className="py-3 text-right text-[12px] text-slate-300 tabular-nums">{p.closeRate}%</td>
                  <td className="py-3 text-right text-[12px] text-slate-500 tabular-nums">{p.lastReferralDate}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
      {filtered.length === 0 && (
        <p className="text-center text-[12px] text-slate-500 py-6">No partners match your filters.</p>
      )}
    </ModuleCard>
  );
}

// ── Partner Profile Page ────────────────────────────────────────────────
function PartnerProfile({ partner, onBack }) {
  const [tab, setTab] = useState('overview');
  const [noteText, setNoteText] = useState('');
  const [localNotes, setLocalNotes] = useState([]);
  const tier = TIER_CONFIG[partner.tier];
  const status = PARTNER_STATUS[partner.status];
  const referrals = getPartnerReferrals(partner.name);
  const partnerLeads = getPartnerLeads(partner.name);
  const src = referralSources.find(s => s.name === partner.name);

  const wonRefs = referrals.filter(r => r.status === 'closed_won');
  const pendingRefs = referrals.filter(r => r.status === 'pending');
  const lostRefs = referrals.filter(r => r.status === 'closed_lost');
  const wonRevenue = wonRefs.reduce((s, r) => s + r.dealValue, 0);
  const pendingPipeline = pendingRefs.reduce((s, r) => s + r.dealValue, 0);

  function handleAddNote(e) {
    e.preventDefault();
    if (!noteText.trim()) return;
    setLocalNotes([{ date: '2026-03-25', text: noteText }, ...localNotes]);
    setNoteText('');
  }

  return (
    <div className="space-y-5">
      {/* Header */}
      <div className="flex items-start justify-between">
        <div className="flex items-center gap-4">
          <button
            onClick={onBack}
            className="text-[12px] text-slate-400 hover:text-white transition-colors"
          >
            ← Back
          </button>
          <div className="w-12 h-12 rounded-full bg-[#1E293B] flex items-center justify-center">
            <span className="text-[14px] font-bold text-slate-400">{partner.initials}</span>
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-[17px] font-semibold text-slate-100">{partner.name}</h1>
              <span className={`px-2 py-0.5 rounded text-[10px] font-medium ${tier.bg} ${tier.border} border ${tier.color}`}>
                {tier.label}
              </span>
              <div className="flex items-center gap-1">
                <span className={`w-1.5 h-1.5 rounded-full ${status.dot}`} />
                <span className={`text-[11px] ${status.text}`}>{status.label}</span>
              </div>
            </div>
            <p className="text-[12px] text-slate-500">{partner.type} — {partner.company}</p>
            <p className="text-[11px] text-slate-600">{partner.email} · {partner.phone} · {partner.location}</p>
          </div>
        </div>
      </div>

      {/* KPI strip */}
      <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
        <div className="bg-[#111827] rounded-lg border border-[#1E293B] p-3">
          <div className="text-[10px] text-slate-500 uppercase">Total Deals</div>
          <div className="text-[20px] font-bold text-white tabular-nums">{src?.totalDeals || referrals.length}</div>
        </div>
        <div className="bg-[#111827] rounded-lg border border-[#1E293B] p-3">
          <div className="text-[10px] text-slate-500 uppercase">Won Revenue</div>
          <div className="text-[20px] font-bold text-emerald-400 tabular-nums">{formatCurrency(wonRevenue)}</div>
        </div>
        <div className="bg-[#111827] rounded-lg border border-[#1E293B] p-3">
          <div className="text-[10px] text-slate-500 uppercase">Pending Pipeline</div>
          <div className="text-[20px] font-bold text-blue-400 tabular-nums">{formatCurrency(pendingPipeline)}</div>
        </div>
        <div className="bg-[#111827] rounded-lg border border-[#1E293B] p-3">
          <div className="text-[10px] text-slate-500 uppercase">Close Rate</div>
          <div className="text-[20px] font-bold text-white tabular-nums">{partner.closeRate}%</div>
        </div>
        <div className="bg-[#111827] rounded-lg border border-[#1E293B] p-3">
          <div className="text-[10px] text-slate-500 uppercase">Avg Deal Size</div>
          <div className="text-[20px] font-bold text-white tabular-nums">{formatCurrencyFull(partner.avgDealSize)}</div>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex gap-1 border-b border-[#1E293B]">
        {['overview', 'relationship', 'notes'].map(t => (
          <button
            key={t}
            onClick={() => setTab(t)}
            className={`px-4 py-2.5 text-[12px] font-medium border-b-2 transition-colors ${
              tab === t
                ? 'border-blue-500 text-blue-400'
                : 'border-transparent text-slate-500 hover:text-slate-300'
            }`}
          >
            {t === 'overview' ? 'Overview' : t === 'relationship' ? 'Relationship Log' : 'Notes & Strategy'}
          </button>
        ))}
      </div>

      {/* Tab Content */}
      {tab === 'overview' && (
        <div className="space-y-5">
          {/* Referral History */}
          <ModuleCard title="Referral History">
            <div className="space-y-2">
              {referrals.map(r => {
                const st = REF_STATUS[r.status];
                return (
                  <div key={r.id} className="flex items-center justify-between p-2.5 rounded-lg bg-[#0F172A] border border-[#1E293B]">
                    <div className="flex items-center gap-3">
                      <div>
                        <p className="text-[12px] font-medium text-slate-200">{r.clientName}</p>
                        <p className="text-[11px] text-slate-500">{r.date}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className={`px-2 py-0.5 rounded text-[10px] font-medium ${st.bg} ${st.border} border ${st.text}`}>
                        {st.label}
                      </span>
                      <span className="text-[12px] font-semibold text-slate-200 tabular-nums">{formatCurrencyFull(r.dealValue)}</span>
                    </div>
                  </div>
                );
              })}
            </div>
          </ModuleCard>

          {/* Lead Pipeline */}
          <ModuleCard title={`Active Leads from ${partner.name}`}>
            {partnerLeads.filter(l => l.stage !== 'Closed Won' && l.stage !== 'Closed Lost').length === 0 ? (
              <p className="text-[12px] text-slate-500">No active leads in pipeline.</p>
            ) : (
              <div className="space-y-2">
                {partnerLeads.filter(l => l.stage !== 'Closed Won' && l.stage !== 'Closed Lost').map(l => (
                  <div key={l.id} className="flex items-center justify-between p-2.5 rounded-lg bg-[#0F172A] border border-[#1E293B]">
                    <div>
                      <p className="text-[12px] font-medium text-slate-200">{l.name}</p>
                      <p className="text-[11px] text-slate-500">{l.businessName}</p>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className="px-2 py-0.5 rounded text-[10px] font-medium bg-blue-500/8 border border-blue-500/15 text-blue-400">
                        {l.stage}
                      </span>
                      <span className="text-[12px] font-semibold text-slate-200 tabular-nums">{formatCurrencyFull(l.dealValue)}</span>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </ModuleCard>
        </div>
      )}

      {tab === 'relationship' && (
        <ModuleCard title="Relationship Timeline">
          <div className="relative">
            <div className="absolute left-3 top-0 bottom-0 w-px bg-[#1E293B]" />
            <div className="space-y-4 pl-8">
              {partner.relationshipLog.slice().reverse().map((entry, i) => {
                const icon = LOG_TYPE_ICONS[entry.type] || LOG_TYPE_ICONS.email;
                return (
                  <div key={i} className="relative">
                    <div className={`absolute -left-8 top-0.5 w-6 h-6 rounded-full flex items-center justify-center text-[11px] ${icon.bg}`}>
                      <span className={icon.color}>{icon.icon}</span>
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="text-[11px] text-slate-500 tabular-nums">{entry.date}</span>
                        <span className="text-[10px] text-slate-600 uppercase">{entry.type}</span>
                      </div>
                      <p className="text-[12px] text-slate-300 mt-0.5">{entry.note}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </ModuleCard>
      )}

      {tab === 'notes' && (
        <div className="space-y-5">
          <ModuleCard title="Partner Notes">
            <p className="text-[12px] text-slate-300 leading-relaxed mb-4">{partner.notes}</p>
            <div className="flex flex-wrap gap-1.5 mb-4">
              {partner.tags.map(tag => (
                <span key={tag} className="px-2 py-0.5 rounded text-[10px] font-medium bg-[#1E293B] text-slate-400 border border-[#1E293B]">
                  {tag}
                </span>
              ))}
            </div>
          </ModuleCard>

          <ModuleCard title="Add Note">
            <form onSubmit={handleAddNote} className="flex gap-2">
              <input
                type="text"
                placeholder="Add a note about this partner..."
                value={noteText}
                onChange={e => setNoteText(e.target.value)}
                className="flex-1 px-3 py-2 text-[12px] bg-[#0F172A] text-slate-300 border border-[#1E293B] rounded placeholder-slate-600 focus:outline-none focus:border-slate-500"
              />
              <button
                type="submit"
                className="px-4 py-2 text-[12px] font-medium bg-blue-600 hover:bg-blue-700 text-white rounded transition-colors"
              >
                Add
              </button>
            </form>
            {localNotes.length > 0 && (
              <div className="mt-3 space-y-2">
                {localNotes.map((n, i) => (
                  <div key={i} className="p-2.5 rounded-lg bg-[#0F172A] border border-[#1E293B]">
                    <p className="text-[11px] text-slate-500 mb-0.5">{n.date}</p>
                    <p className="text-[12px] text-slate-300">{n.text}</p>
                  </div>
                ))}
              </div>
            )}
          </ModuleCard>
        </div>
      )}
    </div>
  );
}

// ── Leaderboard ──────────────────────────────────────────────────────────
function PartnerLeaderboard({ stats }) {
  const leaderboard = getLeaderboardData();
  const intel = getReferralIntelligence();
  const revChartData = intel.referralRevByMonth.map(m => ({
    name: m.month,
    referral: m.referralRevenue,
  }));

  // Revenue concentration pie
  const pieData = referralSources.map(s => ({ name: s.name, value: s.totalValue }));

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
      <ModuleCard title="Partner Leaderboard">
        <div className="space-y-2">
          {leaderboard.map((p, i) => {
            const tier = TIER_CONFIG[p.tier];
            const st = PARTNER_STATUS[p.status];
            return (
              <div
                key={p.name}
                className={`flex items-center justify-between p-3 rounded-lg bg-[#0F172A] border border-[#1E293B] ${
                  i < 3 ? `border-l-4 ${i === 0 ? 'border-l-amber-400' : i === 1 ? 'border-l-slate-300' : 'border-l-amber-700'}` : ''
                }`}
              >
                <div className="flex items-center gap-3">
                  <span className={`text-[13px] font-bold w-6 text-center tabular-nums ${
                    i === 0 ? 'text-amber-400' : i === 1 ? 'text-slate-300' : i === 2 ? 'text-amber-700' : 'text-slate-500'
                  }`}>
                    #{i + 1}
                  </span>
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="text-[12px] font-semibold text-white">{p.name}</span>
                      <span className={`px-1.5 py-0.5 rounded text-[9px] font-medium ${tier.bg} ${tier.border} border ${tier.color}`}>
                        {tier.label}
                      </span>
                    </div>
                    <div className="text-[11px] text-slate-500">{p.type} · {p.totalDeals} deals · {p.closeRate}% close</div>
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-[13px] font-semibold text-emerald-400 tabular-nums">{formatCurrency(p.totalValue)}</div>
                  {p.pendingCount > 0 && (
                    <div className="text-[10px] text-blue-400 tabular-nums">+{formatCurrency(p.pendingValue)} pending</div>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        {/* Concentration warning */}
        {stats.concentrationPct > 30 && (
          <div className="mt-4 p-3 rounded-lg bg-amber-500/5 border border-amber-500/15">
            <p className="text-[11px] text-amber-400 font-medium">
              ⚠ Revenue Concentration: {stats.topPartnerName} accounts for ~{stats.concentrationPct}% of referral revenue
            </p>
            <p className="text-[11px] text-slate-500 mt-0.5">
              Diversify by activating dormant partners and onboarding new referral sources.
            </p>
          </div>
        )}
      </ModuleCard>

      <div className="space-y-5">
        {/* Revenue Trend */}
        <ModuleCard title="Referral Revenue Trend">
          <div className="h-44">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={revChartData}>
                <CartesianGrid strokeDasharray="3 3" stroke={GRID_STROKE} />
                <XAxis dataKey="name" tick={AXIS_TICK} />
                <YAxis tick={AXIS_TICK} tickFormatter={v => `$${(v / 1000).toFixed(0)}K`} />
                <Tooltip contentStyle={TOOLTIP_STYLE} formatter={(value) => [`$${value.toLocaleString()}`, 'Referral']} />
                <Bar dataKey="referral" fill="#a855f7" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </ModuleCard>

        {/* Revenue Distribution Pie */}
        <ModuleCard title="Revenue Distribution by Partner">
          <div className="h-48 flex items-center justify-center">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={pieData}
                  cx="50%"
                  cy="50%"
                  innerRadius={45}
                  outerRadius={75}
                  dataKey="value"
                  paddingAngle={2}
                >
                  {pieData.map((_, i) => (
                    <Cell key={i} fill={PIE_COLORS[i % PIE_COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip contentStyle={TOOLTIP_STYLE} formatter={(value) => [`$${value.toLocaleString()}`, '']} />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="flex flex-wrap justify-center gap-3 mt-1">
            {pieData.map((d, i) => (
              <div key={d.name} className="flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full" style={{ backgroundColor: PIE_COLORS[i % PIE_COLORS.length] }} />
                <span className="text-[10px] text-slate-500">{d.name}</span>
              </div>
            ))}
          </div>
        </ModuleCard>
      </div>
    </div>
  );
}

// ── Referral Program Builder ─────────────────────────────────────────────
function ProgramBuilder() {
  const config = referralProgramConfig;
  const readiness = getProgramReadinessScore();

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
      <ModuleCard title="Referral Program Configuration">
        <div className="space-y-4">
          {/* Incentive Structure */}
          <div>
            <h3 className="text-[11px] text-slate-500 uppercase tracking-[0.06em] font-medium mb-2">Incentive Structure</h3>
            <div className="grid grid-cols-3 gap-2">
              {[
                { type: 'flat_fee', label: 'Flat Fee', desc: `$${config.flatFee}/referral` },
                { type: 'percentage', label: 'Percentage', desc: `${config.percentageRate}% of deal` },
                { type: 'tiered', label: 'Tiered', desc: '3-7% by volume' },
              ].map(opt => (
                <div
                  key={opt.type}
                  className={`p-3 rounded-lg border text-center ${
                    config.incentiveType === opt.type
                      ? 'bg-blue-500/10 border-blue-500/30 text-blue-400'
                      : 'bg-[#0F172A] border-[#1E293B] text-slate-500'
                  }`}
                >
                  <p className="text-[12px] font-medium">{opt.label}</p>
                  <p className="text-[10px] mt-0.5">{opt.desc}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Tiered Rates */}
          <div>
            <h3 className="text-[11px] text-slate-500 uppercase tracking-[0.06em] font-medium mb-2">Tier Rates</h3>
            <div className="space-y-1.5">
              {config.tieredRates.map(t => (
                <div key={t.label} className="flex items-center justify-between p-2 rounded bg-[#0F172A] border border-[#1E293B]">
                  <span className="text-[12px] text-slate-300">{t.label} ({t.minDeals}+ deals)</span>
                  <span className="text-[12px] font-medium text-emerald-400">{t.rate}%</span>
                </div>
              ))}
            </div>
          </div>

          {/* Thank-You Flow */}
          <div>
            <h3 className="text-[11px] text-slate-500 uppercase tracking-[0.06em] font-medium mb-2">Automated Thank-You Flow</h3>
            <div className="grid grid-cols-2 gap-2">
              <div className={`p-2.5 rounded border ${config.thankYouFlow.autoEmail ? 'bg-emerald-500/5 border-emerald-500/15' : 'bg-[#0F172A] border-[#1E293B]'}`}>
                <p className="text-[11px] text-slate-400">Auto Email</p>
                <p className={`text-[12px] font-medium ${config.thankYouFlow.autoEmail ? 'text-emerald-400' : 'text-slate-500'}`}>
                  {config.thankYouFlow.autoEmail ? 'Enabled' : 'Disabled'}
                </p>
              </div>
              <div className={`p-2.5 rounded border ${config.thankYouFlow.sendGift ? 'bg-emerald-500/5 border-emerald-500/15' : 'bg-[#0F172A] border-[#1E293B]'}`}>
                <p className="text-[11px] text-slate-400">Gift for {formatCurrencyFull(config.thankYouFlow.giftThreshold)}+ deals</p>
                <p className={`text-[12px] font-medium ${config.thankYouFlow.sendGift ? 'text-emerald-400' : 'text-slate-500'}`}>
                  {config.thankYouFlow.sendGift ? 'Enabled' : 'Disabled'}
                </p>
              </div>
            </div>
          </div>
        </div>
      </ModuleCard>

      <ModuleCard title="Program Readiness">
        {/* Score */}
        <div className="flex items-center gap-4 mb-5">
          <div className={`text-[36px] font-bold tabular-nums ${readiness >= 75 ? 'text-emerald-400' : readiness >= 50 ? 'text-amber-400' : 'text-red-400'}`}>
            {readiness}%
          </div>
          <div>
            <p className="text-[12px] text-slate-300 font-medium">Program Readiness Score</p>
            <p className="text-[11px] text-slate-500">
              {config.readinessChecklist.filter(c => c.done).length}/{config.readinessChecklist.length} items complete
            </p>
          </div>
        </div>

        {/* Checklist */}
        <div className="space-y-2">
          {config.readinessChecklist.map(item => (
            <div
              key={item.id}
              className={`flex items-center gap-3 p-2.5 rounded-lg border ${
                item.done ? 'bg-emerald-500/5 border-emerald-500/15' : 'bg-[#0F172A] border-[#1E293B]'
              }`}
            >
              <span className={`w-4 h-4 rounded flex items-center justify-center text-[10px] ${
                item.done ? 'bg-emerald-500 text-white' : 'bg-[#1E293B] text-slate-600'
              }`}>
                {item.done ? '✓' : ''}
              </span>
              <span className={`text-[12px] ${item.done ? 'text-slate-400 line-through' : 'text-slate-300'}`}>
                {item.label}
              </span>
            </div>
          ))}
        </div>
      </ModuleCard>
    </div>
  );
}

// ── Dormant Partner Reactivation ─────────────────────────────────────────
function DormantReactivation() {
  const dormant = getDormantPartners();

  if (dormant.length === 0) return null;

  return (
    <ModuleCard title="Dormant Partner Reactivation">
      <p className="text-[11px] text-slate-500 mb-4">
        Partners with declining engagement or no contact in 25+ days. Proactive outreach recommended.
      </p>
      <div className="space-y-3">
        {dormant.map(p => {
          const daysSinceContact = Math.round(
            (new Date('2026-03-25') - new Date(p.lastContactDate)) / (1000 * 60 * 60 * 24)
          );
          const src = referralSources.find(s => s.name === p.name);
          return (
            <div key={p.id} className="flex items-center justify-between p-3 rounded-lg bg-amber-500/5 border border-amber-500/15">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-[#1E293B] flex items-center justify-center">
                  <span className="text-[10px] font-bold text-slate-400">{p.initials}</span>
                </div>
                <div>
                  <p className="text-[12px] font-medium text-slate-200">{p.name}</p>
                  <p className="text-[11px] text-slate-500">{p.type} · {src?.totalDeals || 0} deals · {formatCurrency(src?.totalValue || 0)}</p>
                </div>
              </div>
              <div className="text-right">
                <p className={`text-[12px] font-medium ${daysSinceContact > 30 ? 'text-red-400' : 'text-amber-400'}`}>
                  {daysSinceContact} days since contact
                </p>
                <p className="text-[11px] text-slate-500">Last: {p.lastContactDate}</p>
              </div>
            </div>
          );
        })}
      </div>

      {/* Suggested Actions */}
      <div className="mt-4 p-3 rounded-lg bg-[#0F172A] border border-[#1E293B]">
        <h4 className="text-[11px] text-slate-500 uppercase tracking-[0.06em] font-medium mb-2">Suggested Reactivation Actions</h4>
        <ul className="space-y-1.5">
          <li className="text-[12px] text-slate-400 flex items-start gap-2">
            <span className="text-blue-400 mt-0.5">•</span>
            Schedule check-in calls with at-risk partners this week
          </li>
          <li className="text-[12px] text-slate-400 flex items-start gap-2">
            <span className="text-blue-400 mt-0.5">•</span>
            Share Q1 performance summary showing referral deal outcomes
          </li>
          <li className="text-[12px] text-slate-400 flex items-start gap-2">
            <span className="text-blue-400 mt-0.5">•</span>
            Offer lunch meeting or coffee to re-engage in person
          </li>
          <li className="text-[12px] text-slate-400 flex items-start gap-2">
            <span className="text-blue-400 mt-0.5">•</span>
            Present formalized incentive program once finalized
          </li>
        </ul>
      </div>
    </ModuleCard>
  );
}

// ── Main Entry Point ─────────────────────────────────────────────────────
export default function ReferralPartnerPortal({ onBack }) {
  const [view, setView] = useState('hub');
  const [selectedPartner, setSelectedPartner] = useState(null);
  const stats = getPartnerOverviewStats();

  function handleSelectPartner(partner) {
    setSelectedPartner(partner);
    setView('profile');
  }

  function handleBackToHub() {
    setView('hub');
    setSelectedPartner(null);
  }

  if (view === 'profile' && selectedPartner) {
    return <PartnerProfile partner={selectedPartner} onBack={handleBackToHub} />;
  }

  return (
    <div className="space-y-5">
      {/* Header */}
      <div className="flex items-start justify-between">
        <div>
          <h1 className="text-[17px] font-semibold text-slate-100">Referral Partner Portal</h1>
          <p className="text-[12px] text-slate-500 mt-0.5">
            Manage referral relationships, track lifetime value, and grow the channel driving {Math.round((stats.totalReferralRevenue / (stats.totalReferralRevenue + 45000)) * 100)}% of revenue.
          </p>
        </div>
        {onBack && (
          <button
            onClick={onBack}
            className="text-[12px] text-slate-400 hover:text-white transition-colors"
          >
            ← Back
          </button>
        )}
      </div>

      {/* Overview Tiles */}
      <OverviewTiles stats={stats} />

      {/* Leaderboard + Charts */}
      <PartnerLeaderboard stats={stats} />

      {/* Partner Directory */}
      <PartnerDirectory onSelectPartner={handleSelectPartner} />

      {/* Program Builder */}
      <ProgramBuilder />

      {/* Dormant Reactivation */}
      <DormantReactivation />
    </div>
  );
}
