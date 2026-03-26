import { useState } from 'react';
import ModuleCard from '../../components/ModuleCard';
import { referralLog as initialLog, referralSources, getSourceBreakdown } from '../../data/salesPipelineData';
import { formatCurrency } from '../../utils/formatters';

const STATUS_STYLES = {
  pending: { bg: 'bg-blue-500/8', text: 'text-blue-400', border: 'border-blue-500/15', label: 'Pending' },
  closed_won: { bg: 'bg-emerald-500/8', text: 'text-emerald-400', border: 'border-emerald-500/15', label: 'Won' },
  closed_lost: { bg: 'bg-red-500/8', text: 'text-red-400', border: 'border-red-500/15', label: 'Lost' },
};

const RANK_STYLES = ['border-l-amber-400', 'border-l-slate-300', 'border-l-amber-700'];

export default function ReferralAttributionLog() {
  const [entries, setEntries] = useState(initialLog);
  const [form, setForm] = useState({ sourceName: '', clientName: '', dealValue: '', date: '', status: 'pending' });
  const [search, setSearch] = useState('');

  const sources = getSourceBreakdown();

  const q = search.toLowerCase();
  const filteredSources = search.trim()
    ? referralSources.filter(s => s.name.toLowerCase().includes(q))
    : referralSources;
  const filteredEntries = search.trim()
    ? entries.filter(e => e.sourceName.toLowerCase().includes(q) || e.clientName.toLowerCase().includes(q))
    : entries;

  function handleAdd(e) {
    e.preventDefault();
    if (!form.sourceName || !form.clientName || !form.dealValue) return;
    const newEntry = {
      id: `ref-${Date.now()}`,
      sourceName: form.sourceName,
      clientName: form.clientName,
      dealValue: Number(form.dealValue),
      date: form.date || new Date().toISOString().slice(0, 10),
      status: form.status,
    };
    setEntries([newEntry, ...entries]);
    setForm({ sourceName: '', clientName: '', dealValue: '', date: '', status: 'pending' });
  }

  return (
    <ModuleCard title="Referral Attribution">
      {/* Input form */}
      <form onSubmit={handleAdd} className="mb-5 pb-5 border-b border-[#1E293B]">
        <div className="grid grid-cols-2 md:grid-cols-3 gap-2 mb-2">
          <input
            type="text"
            placeholder="Referral source name"
            value={form.sourceName}
            onChange={e => setForm({ ...form, sourceName: e.target.value })}
            className="px-3 py-1.5 text-[12px] bg-[#111827] text-slate-300 border border-[#1E293B] rounded placeholder-slate-600 focus:outline-none focus:border-slate-500"
          />
          <input
            type="text"
            placeholder="Client name"
            value={form.clientName}
            onChange={e => setForm({ ...form, clientName: e.target.value })}
            className="px-3 py-1.5 text-[12px] bg-[#111827] text-slate-300 border border-[#1E293B] rounded placeholder-slate-600 focus:outline-none focus:border-slate-500"
          />
          <input
            type="number"
            placeholder="Deal value"
            value={form.dealValue}
            onChange={e => setForm({ ...form, dealValue: e.target.value })}
            className="px-3 py-1.5 text-[12px] bg-[#111827] text-slate-300 border border-[#1E293B] rounded placeholder-slate-600 focus:outline-none focus:border-slate-500"
          />
          <input
            type="date"
            value={form.date}
            onChange={e => setForm({ ...form, date: e.target.value })}
            className="px-3 py-1.5 text-[12px] bg-[#111827] text-slate-300 border border-[#1E293B] rounded focus:outline-none focus:border-slate-500"
          />
          <select
            value={form.status}
            onChange={e => setForm({ ...form, status: e.target.value })}
            className="px-3 py-1.5 text-[12px] bg-[#111827] text-slate-300 border border-[#1E293B] rounded focus:outline-none focus:border-slate-500"
          >
            <option value="pending">Pending</option>
            <option value="closed_won">Closed Won</option>
            <option value="closed_lost">Closed Lost</option>
          </select>
          <button
            type="submit"
            className="bg-emerald-600 hover:bg-emerald-500 text-white text-[12px] px-4 py-1.5 rounded font-medium transition-colors"
          >
            Add Entry
          </button>
        </div>
      </form>

      {/* Search + Leaderboard */}
      <div className="mb-5 pb-5 border-b border-[#1E293B]">
        <div className="flex items-center justify-between mb-3">
          <h3 className="text-[11px] text-slate-500 uppercase tracking-[0.06em] font-medium">Top Referral Sources</h3>
          <div className="relative">
            <svg className="absolute left-2.5 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-slate-500 pointer-events-none" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
            <input
              type="text"
              placeholder="Search referrals…"
              value={search}
              onChange={e => setSearch(e.target.value)}
              className="pl-8 pr-3 py-1.5 text-[11px] bg-[#111827] text-slate-300 border border-[#1E293B] rounded placeholder-slate-600 focus:outline-none focus:border-slate-500 w-40"
            />
          </div>
        </div>
        {search.trim() && (
          <p className="text-[11px] text-slate-500 mb-2">
            {filteredSources.length} source{filteredSources.length !== 1 ? 's' : ''}, {filteredEntries.length} entr{filteredEntries.length !== 1 ? 'ies' : 'y'} for "{search}"
          </p>
        )}
        <div className="space-y-2">
          {filteredSources.map((src, i) => (
            <div
              key={src.name}
              className={`flex items-center justify-between p-2.5 rounded-lg bg-[#0F172A] border border-[#1E293B] ${i < 3 ? `border-l-4 ${RANK_STYLES[i]}` : ''}`}
            >
              <div className="flex items-center gap-3">
                <span className={`text-[12px] font-semibold w-5 text-center tabular-nums ${i === 0 ? 'text-amber-400' : i === 1 ? 'text-slate-300' : i === 2 ? 'text-amber-700' : 'text-slate-500'}`}>
                  #{i + 1}
                </span>
                <div>
                  <div className="text-[12px] font-semibold text-white">{src.name}</div>
                  <div className="text-[10px] text-slate-500 tabular-nums">{src.totalDeals} deals total</div>
                </div>
              </div>
              <div className="text-right">
                <div className="text-[12px] font-semibold text-emerald-500 tabular-nums">{formatCurrency(src.totalValue)}</div>
                <div className="text-[10px] text-slate-500 tabular-nums">{formatCurrency(src.thisMonthValue)} this mo</div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Referral vs Paid comparison */}
      <div>
        <h3 className="text-[11px] text-slate-500 uppercase tracking-[0.06em] font-medium mb-3">This Month: Referral vs Paid</h3>
        <div className="grid grid-cols-2 gap-3">
          <div className="bg-blue-500/5 border border-blue-500/15 rounded-lg p-3 text-center">
            <div className="text-[15px] font-semibold text-blue-400 tabular-nums">{formatCurrency(sources.referral)}</div>
            <div className="text-[11px] text-slate-500">Referral Revenue</div>
          </div>
          <div className="bg-amber-500/5 border border-amber-500/15 rounded-lg p-3 text-center">
            <div className="text-[15px] font-semibold text-amber-400 tabular-nums">{formatCurrency(sources.paid)}</div>
            <div className="text-[11px] text-slate-500">Paid Ad Revenue</div>
          </div>
        </div>
      </div>
    </ModuleCard>
  );
}
