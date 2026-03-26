import { useState } from 'react';
import {
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
} from 'recharts';
import ModuleCard from '../../components/ModuleCard';
import {
  allClients, getClientsByStatus, getOnboardingClients, daysBetween,
} from '../../data/csDataV2';
import { TOOLTIP_STYLE, GRID_STROKE, AXIS_TICK } from '../../utils/formatters';

const STATUS_COLORS = {
  green: { dot: 'bg-emerald-500', border: 'border-l-emerald-500', bg: 'bg-emerald-500/5', text: 'text-emerald-500', label: 'Green' },
  yellow: { dot: 'bg-amber-500', border: 'border-l-amber-500', bg: 'bg-amber-500/5', text: 'text-amber-500', label: 'Yellow' },
  red: { dot: 'bg-red-500', border: 'border-l-red-500', bg: 'bg-red-500/5', text: 'text-red-500', label: 'Red' },
  onboarding: { dot: 'bg-blue-400', border: 'border-l-blue-500', bg: 'bg-blue-500/5', text: 'text-blue-400', label: 'Onboarding' },
};

function formatDate(iso) {
  if (!iso) return '\u2014';
  const d = new Date(iso);
  return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
}

function TrendArrow({ history }) {
  if (!history || history.length < 2) return null;
  const last = history[history.length - 1];
  const prev = history[history.length - 2];
  if (last > prev) return <span className="text-emerald-500 text-[11px]">\u25B2</span>;
  if (last < prev) return <span className="text-red-500 text-[11px]">\u25BC</span>;
  return <span className="text-slate-500 text-[11px]">\u2192</span>;
}

function ClientCard({ client, onClick }) {
  const isOnboarding = client.onboarding !== null;
  const statusKey = isOnboarding ? 'onboarding' : client.status;
  const colors = STATUS_COLORS[statusKey];

  return (
    <div
      onClick={() => onClick(client)}
      className={`relative rounded-lg border border-[#1E293B] border-l-4 ${colors.border} ${colors.bg} p-4 cursor-pointer hover:scale-[1.01] transition-transform`}
    >
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-2 min-w-0">
          <span className={`w-2 h-2 rounded-full shrink-0 ${colors.dot}`} />
          <span className="text-[13px] font-semibold text-white truncate">{client.name}</span>
        </div>
        <span className="text-[10px] font-semibold text-slate-400 bg-[#1E293B] px-2 py-0.5 rounded ml-2 shrink-0">
          {client.assignedTo.toUpperCase()}
        </span>
      </div>

      {isOnboarding ? (
        <div>
          <div className="text-[15px] font-semibold text-blue-400 mb-0.5">
            {client.onboarding.currentStage}
          </div>
          <div className="text-[11px] text-slate-500">Onboarding stage</div>
          <div className="text-[11px] text-slate-500 mt-2 tabular-nums">
            {client.onboarding.totalDaysInOnboarding} days total
          </div>
        </div>
      ) : (
        <div>
          <div className="flex items-baseline gap-1">
            <span className={`text-2xl font-semibold tabular-nums ${colors.text}`}>
              {client.sevenDayLeadAvg.toFixed(1)}
            </span>
            <TrendArrow history={client.weeklyAvgHistory} />
          </div>
          <div className="text-[11px] text-slate-500 mb-2">7-day avg leads</div>
          <div className="text-[11px] text-slate-500 tabular-nums">
            Month {client.lifecycleMonth} &middot; {client.daysOnPlatform} days on platform
          </div>
          <div className="text-[11px] text-slate-500">
            Last contact: {formatDate(client.lastContactDate)}
          </div>
        </div>
      )}
    </div>
  );
}

function DetailPanel({ client, onClose }) {
  if (!client) return null;
  const isOnboarding = client.onboarding !== null;
  const statusKey = isOnboarding ? 'onboarding' : client.status;
  const colors = STATUS_COLORS[statusKey];

  const weekLabels = ['3 weeks ago', '2 weeks ago', 'Last week'];

  return (
    <>
      <div
        className="fixed inset-0 bg-black/50 z-40"
        onClick={onClose}
      />
      <div className="fixed top-0 right-0 h-full w-[480px] bg-[#111827] border-l border-[#1E293B] z-50 overflow-y-auto shadow-2xl">
        {/* Header */}
        <div className="flex items-center justify-between p-5 border-b border-[#1E293B] sticky top-0 bg-[#111827]">
          <div className="flex items-center gap-3">
            <span className={`w-3 h-3 rounded-full ${colors.dot}`} />
            <div>
              <h3 className="text-[15px] font-semibold text-white">{client.name}</h3>
              <span className={`text-[11px] font-medium ${colors.text}`}>{colors.label}</span>
            </div>
          </div>
          <button
            onClick={onClose}
            className="text-slate-400 hover:text-white transition-colors text-xl font-semibold"
          >
            &times;
          </button>
        </div>

        <div className="p-5 space-y-6">
          {/* Lead avg */}
          {!isOnboarding && (
            <div className="bg-[#0F172A] rounded-lg p-4">
              <div className={`text-[32px] font-semibold tabular-nums ${colors.text} mb-1`}>
                {client.sevenDayLeadAvg.toFixed(1)}
              </div>
              <div className="text-[13px] text-slate-400">7-day rolling average leads</div>
              {client.redSince && (
                <div className="text-[11px] text-red-500 mt-1 tabular-nums">
                  Red since {formatDate(client.redSince)} ({daysBetween(client.redSince, '2026-03-24')} days)
                </div>
              )}
            </div>
          )}

          {/* Lead trend chart */}
          {!isOnboarding && client.leadHistory && client.leadHistory.length > 0 && (
            <div>
              <h4 className="text-[11px] text-slate-500 uppercase tracking-[0.06em] font-medium mb-3">
                14-Day Lead Trend
              </h4>
              <ResponsiveContainer width="100%" height={140}>
                <AreaChart data={client.leadHistory}>
                  <defs>
                    <linearGradient id="leadGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#34d399" stopOpacity={0.3} />
                      <stop offset="95%" stopColor="#34d399" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke={GRID_STROKE} />
                  <XAxis
                    dataKey="date"
                    tick={AXIS_TICK}
                    tickFormatter={v => v.slice(5)}
                    interval={3}
                  />
                  <YAxis tick={AXIS_TICK} width={28} />
                  <Tooltip
                    contentStyle={TOOLTIP_STYLE}
                    labelStyle={{ color: '#94a3b8', fontSize: 11 }}
                    itemStyle={{ color: '#34d399' }}
                  />
                  <Area
                    type="monotone"
                    dataKey="leads"
                    stroke="#34d399"
                    strokeWidth={2}
                    fill="url(#leadGrad)"
                    dot={false}
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          )}

          {/* Weekly avg history */}
          {!isOnboarding && client.weeklyAvgHistory && (
            <div>
              <h4 className="text-[11px] text-slate-500 uppercase tracking-[0.06em] font-medium mb-3">
                Weekly Average History
              </h4>
              <div className="grid grid-cols-3 gap-2">
                {client.weeklyAvgHistory.map((avg, i) => {
                  const isUp = i > 0 && avg > client.weeklyAvgHistory[i - 1];
                  const isDown = i > 0 && avg < client.weeklyAvgHistory[i - 1];
                  return (
                    <div key={i} className="bg-[#0F172A] rounded p-3 text-center">
                      <div className="text-[15px] font-semibold text-white tabular-nums">{avg.toFixed(1)}</div>
                      <div className="text-[10px] text-slate-500">{weekLabels[i]}</div>
                      {i > 0 && (
                        <div className={`text-[11px] mt-1 ${isUp ? 'text-emerald-500' : isDown ? 'text-red-500' : 'text-slate-500'}`}>
                          {isUp ? '\u25B2' : isDown ? '\u25BC' : '\u2192'}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* Client details */}
          <div>
            <h4 className="text-[11px] text-slate-500 uppercase tracking-[0.06em] font-medium mb-3">
              Client Details
            </h4>
            <div className="space-y-2 text-[13px]">
              <div className="flex justify-between">
                <span className="text-slate-400">Signed</span>
                <span className="text-white">{formatDate(client.signedDate)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">Days on platform</span>
                <span className="text-white tabular-nums">{client.daysOnPlatform}</span>
              </div>
              {!isOnboarding && (
                <div className="flex justify-between">
                  <span className="text-slate-400">Lifecycle month</span>
                  <span className="text-white tabular-nums">Month {client.lifecycleMonth}</span>
                </div>
              )}
              <div className="flex justify-between">
                <span className="text-slate-400">Assigned to</span>
                <span className="text-white">{client.assignedTo}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">Monthly value</span>
                <span className="text-emerald-500 font-semibold tabular-nums">${client.monthlyValue.toLocaleString()}/mo</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">Last contact</span>
                <span className="text-white">{formatDate(client.lastContactDate)}</span>
              </div>
            </div>
          </div>

          {/* Onboarding details */}
          {isOnboarding && (
            <div>
              <h4 className="text-[11px] text-slate-500 uppercase tracking-[0.06em] font-medium mb-3">
                Onboarding Status
              </h4>
              <div className="bg-blue-500/5 border border-blue-500/15 rounded-lg p-4 space-y-2 text-[13px]">
                <div className="flex justify-between">
                  <span className="text-slate-400">Current stage</span>
                  <span className="text-blue-400 font-medium">{client.onboarding.currentStage}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400">Days in stage</span>
                  <span className="text-white tabular-nums">{client.onboarding.daysInCurrentStage}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400">Total days</span>
                  <span className={client.onboarding.totalDaysInOnboarding > 4 ? 'text-red-500 font-semibold tabular-nums' : 'text-white tabular-nums'}>
                    {client.onboarding.totalDaysInOnboarding}
                    {client.onboarding.totalDaysInOnboarding > 4 && ' Overdue'}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400">Stage owner</span>
                  <span className="text-white">{client.onboarding.stageOwner}</span>
                </div>
              </div>
            </div>
          )}

          {/* Tickets */}
          {client.tickets && client.tickets.length > 0 && (
            <div>
              <h4 className="text-[11px] text-slate-500 uppercase tracking-[0.06em] font-medium mb-3">
                Open Tickets
              </h4>
              <div className="space-y-2">
                {client.tickets.map(t => (
                  <div key={t.id} className="bg-[#0F172A] rounded p-3 text-[13px]">
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-[11px] text-slate-500">{t.category}</span>
                      <span className={`text-[11px] px-2 py-0.5 rounded-full border font-medium ${
                        t.status === 'open' ? 'bg-red-500/8 text-red-500 border-red-500/15' :
                        t.status === 'in-progress' ? 'bg-amber-500/8 text-amber-500 border-amber-500/15' :
                        'bg-[#1E293B] text-slate-300 border-[#1E293B]'
                      }`}>
                        {t.status}
                      </span>
                    </div>
                    <p className="text-slate-300">{t.description}</p>
                    <p className="text-[11px] text-slate-500 mt-1">{formatDate(t.openedDate)}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Notes */}
          {client.notes && client.notes.length > 0 && (
            <div>
              <h4 className="text-[11px] text-slate-500 uppercase tracking-[0.06em] font-medium mb-3">
                Recent Notes
              </h4>
              <div className="space-y-2">
                {client.notes.slice(0, 3).map((note, i) => (
                  <div key={i} className="bg-[#0F172A] rounded p-3 text-[13px]">
                    <div className="flex justify-between mb-1">
                      <span className="text-slate-400 text-[11px] font-medium">{note.author}</span>
                      <span className="text-slate-500 text-[11px]">{formatDate(note.date)}</span>
                    </div>
                    <p className="text-slate-300">{note.content}</p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </>
  );
}

const SORT_OPTIONS = [
  { value: 'leadAvg', label: 'Lead Avg \u2193' },
  { value: 'daysOnPlatform', label: 'Days on Platform' },
  { value: 'lastContact', label: 'Last Contact' },
  { value: 'lifecycleMonth', label: 'Lifecycle Month' },
];

const FILTER_OPTIONS = ['All', 'Green', 'Yellow', 'Red', 'Onboarding'];

function SearchInput({ value, onChange, placeholder = 'Search clients\u2026' }) {
  return (
    <div className="relative">
      <svg className="absolute left-2.5 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-slate-500 pointer-events-none" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
      </svg>
      <input
        type="text"
        placeholder={placeholder}
        value={value}
        onChange={e => onChange(e.target.value)}
        className="pl-8 pr-3 py-1.5 text-[11px] bg-[#1E293B] text-slate-300 border border-[#1E293B] rounded placeholder-slate-500 focus:outline-none focus:border-slate-500 w-44"
      />
    </div>
  );
}

export default function AccountHealthBoard() {
  const [filter, setFilter] = useState('All');
  const [sort, setSort] = useState('leadAvg');
  const [search, setSearch] = useState('');
  const [selectedClient, setSelectedClient] = useState(null);

  const green = getClientsByStatus('green').filter(c => c.onboarding === null);
  const yellow = getClientsByStatus('yellow');
  const red = getClientsByStatus('red');
  const onboarding = getOnboardingClients();
  const total = allClients.length;

  let filtered = allClients;
  if (filter === 'Green') filtered = green;
  else if (filter === 'Yellow') filtered = yellow;
  else if (filter === 'Red') filtered = red;
  else if (filter === 'Onboarding') filtered = onboarding;

  if (search.trim()) {
    const q = search.toLowerCase();
    filtered = filtered.filter(c => c.name.toLowerCase().includes(q));
  }

  filtered = [...filtered].sort((a, b) => {
    if (sort === 'leadAvg') return b.sevenDayLeadAvg - a.sevenDayLeadAvg;
    if (sort === 'daysOnPlatform') return b.daysOnPlatform - a.daysOnPlatform;
    if (sort === 'lastContact') return new Date(b.lastContactDate) - new Date(a.lastContactDate);
    if (sort === 'lifecycleMonth') return b.lifecycleMonth - a.lifecycleMonth;
    return 0;
  });

  return (
    <>
      <ModuleCard title="Account Health Board">
        {/* Summary bar */}
        <div className="flex flex-wrap items-center gap-x-4 gap-y-2 mb-4 pb-4 border-b border-[#1E293B]">
          <span className="text-[13px] text-slate-300 font-medium tabular-nums">Total: {total} clients</span>
          <span className="flex items-center gap-1.5 text-[13px] text-emerald-500 tabular-nums">
            <span className="w-2 h-2 rounded-full bg-emerald-500" />
            {green.length} Green ({Math.round(green.length / total * 100)}%)
          </span>
          <span className="flex items-center gap-1.5 text-[13px] text-amber-500 tabular-nums">
            <span className="w-2 h-2 rounded-full bg-amber-500" />
            {yellow.length} Yellow ({Math.round(yellow.length / total * 100)}%)
          </span>
          <span className="flex items-center gap-1.5 text-[13px] text-red-500 tabular-nums">
            <span className="w-2 h-2 rounded-full bg-red-500" />
            {red.length} Red ({Math.round(red.length / total * 100)}%)
          </span>
          <span className="flex items-center gap-1.5 text-[13px] text-blue-400 tabular-nums">
            <span className="w-2 h-2 rounded-full bg-blue-400" />
            {onboarding.length} Onboarding ({Math.round(onboarding.length / total * 100)}%)
          </span>
        </div>

        {/* Filter + Sort + Search */}
        <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
          <div className="flex gap-2 flex-wrap">
            {FILTER_OPTIONS.map(f => (
              <button
                key={f}
                onClick={() => setFilter(f)}
                className={`text-[11px] px-3 py-1.5 rounded-full font-medium transition-colors ${
                  filter === f
                    ? 'bg-slate-200 text-slate-900'
                    : 'bg-[#1E293B] text-slate-300 hover:bg-slate-600'
                }`}
              >
                {f}
              </button>
            ))}
          </div>
          <div className="flex items-center gap-3">
            <SearchInput value={search} onChange={setSearch} />
            <span className="text-[11px] text-slate-500">Sort by:</span>
            <select
              value={sort}
              onChange={e => setSort(e.target.value)}
              className="text-[11px] bg-[#1E293B] text-slate-300 border border-[#1E293B] rounded px-2 py-1.5 focus:outline-none"
            >
              {SORT_OPTIONS.map(o => (
                <option key={o.value} value={o.value}>{o.label}</option>
              ))}
            </select>
          </div>
        </div>
        {search.trim() && (
          <p className="text-[11px] text-slate-500 mb-3">
            {filtered.length} result{filtered.length !== 1 ? 's' : ''} for &ldquo;{search}&rdquo;
          </p>
        )}

        {/* Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-4 gap-3">
          {filtered.map(client => (
            <ClientCard key={client.id} client={client} onClick={setSelectedClient} />
          ))}
        </div>
      </ModuleCard>

      {/* Detail panel */}
      <DetailPanel client={selectedClient} onClose={() => setSelectedClient(null)} />
    </>
  );
}
