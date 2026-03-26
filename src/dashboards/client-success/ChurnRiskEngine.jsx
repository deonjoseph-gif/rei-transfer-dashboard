import { useState } from 'react';
import {
  ComposedChart, Line, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend,
  ResponsiveContainer, BarChart,
} from 'recharts';
import ModuleCard from '../../components/ModuleCard';
import {
  getChurnRiskClients, getChurnRiskReasons, retentionBenchmark,
  cohortRetention, monthlyChurnRate, daysBetween,
} from '../../data/csDataV2';
import { TOOLTIP_STYLE, GRID_STROKE, AXIS_TICK } from '../../utils/formatters';
import { useKPIConfig } from '../../config/kpiConfig';

const TODAY = '2026-03-24';

const REASON_COLORS = {
  'High churn window (Month 2-3)': 'bg-amber-500/8 text-amber-500 border-amber-500/15',
  '3-week declining average': 'bg-amber-500/8 text-amber-500 border-amber-500/15',
};

function reasonColor(reason) {
  if (REASON_COLORS[reason]) return REASON_COLORS[reason];
  if (reason.startsWith('Red for')) return 'bg-red-500/8 text-red-500 border-red-500/15';
  return 'bg-[#1E293B] text-slate-300 border-[#1E293B]';
}

function statusColor(status) {
  if (status === 'red') return 'text-red-500';
  if (status === 'yellow') return 'text-amber-500';
  return 'text-slate-500';
}

function RedDuration({ client }) {
  if (client.status !== 'red' || !client.redSince) return null;
  const days = daysBetween(client.redSince, TODAY);
  return (
    <span className="text-red-500 text-[11px] tabular-nums">
      Red {days} day{days !== 1 ? 's' : ''}
    </span>
  );
}

// Build merged retention data for ComposedChart
function buildRetentionData() {
  const benchMap = {};
  retentionBenchmark.forEach(d => { benchMap[d.month] = d.rate; });
  const cohortMap = {};
  cohortRetention.forEach(d => { cohortMap[d.month] = d.rate; });
  const months = retentionBenchmark.map(d => d.month);
  return months.map(m => ({
    month: `M${m}`,
    benchmark: benchMap[m] ?? null,
    cohort: cohortMap[m] ?? null,
  }));
}

export default function ChurnRiskEngine() {
  const cfg = useKPIConfig();
  const atRisk = getChurnRiskClients();
  const retentionData = buildRetentionData();
  const [search, setSearch] = useState('');

  function CustomChurnBar(props) {
    const { x, y, width, height, value } = props;
    const color = value < cfg.churnRateWarning ? '#34d399' : value <= cfg.churnRateCritical ? '#f59e0b' : '#f87171';
    return <rect x={x} y={y} width={width} height={height} fill={color} rx={3} />;
  }

  const filteredRisk = search.trim()
    ? atRisk.filter(c => c.name.toLowerCase().includes(search.toLowerCase()))
    : atRisk;

  // Determine if cohort is tracking below benchmark on average
  const cohortAvg = cohortRetention.reduce((s, d) => s + d.rate, 0) / cohortRetention.length;
  const benchSlice = retentionBenchmark.slice(0, cohortRetention.length);
  const benchAvg = benchSlice.reduce((s, d) => s + d.rate, 0) / benchSlice.length;
  const cohortBelowBenchmark = cohortAvg < benchAvg;

  return (
    <ModuleCard title="Churn Risk Engine">
      {/* Section 1: At-risk list */}
      <div className="mb-6">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-3">
          <h3 className="text-[13px] font-semibold text-slate-300">
            At-Risk Clients
            <span className="ml-2 text-[11px] bg-red-500/8 text-red-500 border border-red-500/15 px-2 py-0.5 rounded-full tabular-nums">
              {atRisk.length}
            </span>
          </h3>
          <div className="flex items-center gap-3">
            <div className="relative">
              <svg className="absolute left-2.5 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-slate-500 pointer-events-none" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
              <input
                type="text"
                placeholder="Search clients\u2026"
                value={search}
                onChange={e => setSearch(e.target.value)}
                className="pl-8 pr-3 py-1.5 text-[11px] bg-[#1E293B] text-slate-300 border border-[#1E293B] rounded placeholder-slate-500 focus:outline-none focus:border-slate-500 w-40"
              />
            </div>
            <span className="text-[11px] text-slate-500 hidden sm:block">
              Flags: Month 2-3 churn window &middot; Red &gt;7 days &middot; 3-week declining avg
            </span>
          </div>
        </div>

        <div className="space-y-2 max-h-[320px] overflow-y-auto pr-1">
          {filteredRisk.length === 0 && (
            <div className="text-[13px] text-slate-500 text-center py-6">
              {search.trim() ? `No results for \u201C${search}\u201D` : 'No clients at churn risk'}
            </div>
          )}
          {filteredRisk.map(client => {
            const reasons = getChurnRiskReasons(client);
            return (
              <div
                key={client.id}
                className="flex flex-wrap items-center gap-3 bg-[#0F172A] rounded-lg px-4 py-3 border border-[#1E293B]"
              >
                <div className="min-w-[160px]">
                  <span className="text-[13px] font-semibold text-white">{client.name}</span>
                  <div className="flex items-center gap-2 mt-0.5">
                    <span className={`text-[11px] tabular-nums ${statusColor(client.status)}`}>
                      Month {client.lifecycleMonth}
                    </span>
                    <RedDuration client={client} />
                  </div>
                </div>
                <div className="flex flex-wrap gap-2 flex-1">
                  {reasons.map(r => (
                    <span
                      key={r}
                      className={`text-[11px] px-2 py-0.5 rounded-full border font-medium ${reasonColor(r)}`}
                    >
                      {r}
                    </span>
                  ))}
                </div>
                <div className="text-right">
                  <div className="text-[13px] font-semibold text-white tabular-nums">{client.sevenDayLeadAvg.toFixed(1)}</div>
                  <div className="text-[10px] text-slate-500">avg leads</div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Section 2 + 3: Charts row */}
      <div className="flex flex-col lg:flex-row gap-6">
        {/* Retention curve -- 60% */}
        <div className="flex-1 lg:w-3/5">
          <h3 className="text-[13px] font-semibold text-slate-300 mb-1">
            Cohort Retention vs Benchmark
          </h3>
          <p className="text-[11px] text-slate-500 mb-3">
            {cohortBelowBenchmark
              ? 'Current cohort tracking below benchmark'
              : 'Current cohort tracking at or above benchmark'}
          </p>
          <ResponsiveContainer width="100%" height={220}>
            <ComposedChart data={retentionData} margin={{ top: 5, right: 10, left: 0, bottom: 5 }}>
              <CartesianGrid strokeDasharray="3 3" stroke={GRID_STROKE} />
              <XAxis dataKey="month" tick={AXIS_TICK} />
              <YAxis
                domain={[50, 100]}
                tick={AXIS_TICK}
                tickFormatter={v => `${v}%`}
                width={38}
              />
              <Tooltip
                contentStyle={TOOLTIP_STYLE}
                labelStyle={{ color: '#94a3b8', fontSize: 11 }}
                formatter={(value, name) => [`${value}%`, name]}
              />
              <Legend
                wrapperStyle={{ fontSize: 11, color: '#94a3b8' }}
              />
              <Line
                type="monotone"
                dataKey="benchmark"
                name="Benchmark"
                stroke="#34d399"
                strokeWidth={2}
                strokeDasharray="5 4"
                dot={false}
                connectNulls={false}
              />
              <Line
                type="monotone"
                dataKey="cohort"
                name="Current Cohort"
                stroke={cohortBelowBenchmark ? '#f59e0b' : '#34d399'}
                strokeWidth={2.5}
                dot={{ r: 3, fill: cohortBelowBenchmark ? '#f59e0b' : '#34d399' }}
                connectNulls={false}
              />
            </ComposedChart>
          </ResponsiveContainer>
        </div>

        {/* Monthly churn bar chart -- 40% */}
        <div className="lg:w-2/5">
          <h3 className="text-[13px] font-semibold text-slate-300 mb-1">
            Monthly Churn Rate
          </h3>
          <p className="text-[11px] text-slate-500 mb-3">Trailing 6 months</p>
          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={monthlyChurnRate} margin={{ top: 5, right: 10, left: 0, bottom: 5 }}>
              <CartesianGrid strokeDasharray="3 3" stroke={GRID_STROKE} />
              <XAxis dataKey="month" tick={AXIS_TICK} />
              <YAxis
                tick={AXIS_TICK}
                tickFormatter={v => `${v}%`}
                width={38}
              />
              <Tooltip
                contentStyle={TOOLTIP_STYLE}
                labelStyle={{ color: '#94a3b8', fontSize: 11 }}
                formatter={(value) => [`${value}%`, 'Churn Rate']}
              />
              <Bar dataKey="rate" name="Churn Rate" shape={<CustomChurnBar />} maxBarSize={40} />
            </BarChart>
          </ResponsiveContainer>
          <div className="flex gap-3 mt-2 text-[10px] text-slate-500">
            <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-sm bg-emerald-500 inline-block" /> &lt;{cfg.churnRateWarning}% Good</span>
            <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-sm bg-amber-500 inline-block" /> {cfg.churnRateWarning}–{cfg.churnRateCritical}% Watch</span>
            <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-sm bg-red-500 inline-block" /> &gt;{cfg.churnRateCritical}% Critical</span>
          </div>
        </div>
      </div>
    </ModuleCard>
  );
}
