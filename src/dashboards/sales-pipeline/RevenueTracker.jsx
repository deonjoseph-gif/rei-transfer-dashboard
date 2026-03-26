import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, ReferenceLine,
} from 'recharts';
import ModuleCard from '../../components/ModuleCard';
import { monthlyRevenue, getAttributionBreakdown, getSourceBreakdown } from '../../data/salesPipelineData';
import { formatCurrency, formatPercent, TOOLTIP_STYLE, GRID_STROKE, AXIS_TICK } from '../../utils/formatters';
import { useKPIConfig } from '../../config/kpiConfig';

export default function RevenueTracker() {
  const cfg = useKPIConfig();
  const currentMonth = monthlyRevenue[2]; // March
  const prevMonth = monthlyRevenue[1];
  const attribution = getAttributionBreakdown();
  const sources = getSourceBreakdown();
  const totalSourceRevenue = sources.referral + sources.paid + sources.recurring;

  const minTarget = cfg.monthlyRevenueMin;
  const maxTarget = cfg.monthlyRevenueMax;
  const progressPct = Math.min(100, Math.round((currentMonth.total / minTarget) * 100));
  const remaining = Math.max(0, minTarget - currentMonth.total);

  // MoM growth
  const momGrowth = prevMonth.total > 0 ? ((currentMonth.total - prevMonth.total) / prevMonth.total * 100) : 0;

  const chartData = monthlyRevenue.map((m, i) => ({
    month: m.month,
    revenue: m.total,
    growth: i > 0 ? `+${((m.total - monthlyRevenue[i - 1].total) / monthlyRevenue[i - 1].total * 100).toFixed(1)}%` : '',
  }));

  return (
    <ModuleCard title="Revenue Tracker">
      {/* Progress bar toward target */}
      <div className="mb-5">
        <div className="flex items-baseline justify-between mb-2">
          <div>
            <span className="text-2xl font-semibold text-white tabular-nums">{formatCurrency(currentMonth.total)}</span>
            <span className="text-[11px] text-slate-500 ml-2">March Revenue</span>
          </div>
          <span className={`text-[11px] font-medium tabular-nums ${momGrowth > 0 ? 'text-emerald-500' : 'text-red-500'}`}>
            +{momGrowth.toFixed(1)}% MoM
          </span>
        </div>
        <div className="relative h-4 bg-[#1E293B] rounded-full overflow-hidden">
          <div
            className="h-full bg-emerald-500 rounded-full transition-all"
            style={{ width: `${progressPct}%` }}
          />
          {/* $100K marker */}
          <div className="absolute top-0 bottom-0 border-l-2 border-dashed border-amber-500" style={{ left: '100%' }} />
        </div>
        <div className="flex justify-between mt-1">
          <span className="text-[10px] text-slate-500 tabular-nums">$0</span>
          <span className="text-[10px] text-amber-500 font-medium tabular-nums">${(minTarget / 1000).toFixed(0)}K target</span>
          <span className="text-[10px] text-slate-500 tabular-nums">${(maxTarget / 1000).toFixed(0)}K stretch</span>
        </div>
        {remaining > 0 && (
          <div className="text-[11px] text-amber-500 mt-2 tabular-nums">{formatCurrency(remaining)} to minimum target</div>
        )}
      </div>

      {/* Revenue by source */}
      <div className="mb-5 pb-5 border-b border-[#1E293B]">
        <h3 className="text-[11px] text-slate-500 uppercase tracking-[0.06em] font-medium mb-3">Revenue by Source</h3>
        <div className="space-y-2">
          {[
            { label: 'Referrals', value: sources.referral, color: 'bg-blue-400' },
            { label: 'Paid Ads', value: sources.paid, color: 'bg-amber-400' },
            { label: 'Recurring', value: sources.recurring, color: 'bg-emerald-400' },
          ].map(s => {
            const pct = totalSourceRevenue > 0 ? (s.value / totalSourceRevenue * 100) : 0;
            return (
              <div key={s.label}>
                <div className="flex justify-between text-[12px] mb-1">
                  <span className="text-slate-300">{s.label}</span>
                  <span className="text-slate-400 tabular-nums">{formatCurrency(s.value)} ({pct.toFixed(0)}%)</span>
                </div>
                <div className="h-1.5 bg-[#1E293B] rounded-full overflow-hidden">
                  <div className={`h-full ${s.color} rounded-full`} style={{ width: `${pct}%` }} />
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Attribution health */}
      <div className="mb-5 pb-5 border-b border-[#1E293B]">
        <h3 className="text-[11px] text-slate-500 uppercase tracking-[0.06em] font-medium mb-3">Attribution Health</h3>
        <div className="flex items-center gap-2 mb-2">
          <div className="flex-1 h-3 bg-[#1E293B] rounded-full overflow-hidden flex">
            <div className="h-full bg-emerald-500" style={{ width: `${attribution.attributedPct}%` }} />
            <div className="h-full bg-red-500/40" style={{ width: `${attribution.unattributedPct}%` }} />
          </div>
        </div>
        <div className="flex justify-between text-[11px]">
          <span className="text-emerald-500 tabular-nums">Attributed: {attribution.attributedPct}% ({formatCurrency(attribution.attributed)})</span>
          <span className={`tabular-nums ${attribution.unattributedPct > 30 ? 'text-red-500' : 'text-slate-500'}`}>
            Untracked: {attribution.unattributedPct}%
          </span>
        </div>
      </div>

      {/* 3-month trend */}
      <div>
        <h3 className="text-[11px] text-slate-500 uppercase tracking-[0.06em] font-medium mb-3">3-Month Trend</h3>
        <ResponsiveContainer width="100%" height={140}>
          <BarChart data={chartData}>
            <CartesianGrid strokeDasharray="3 3" stroke={GRID_STROKE} />
            <XAxis dataKey="month" tick={AXIS_TICK} />
            <YAxis tick={AXIS_TICK} tickFormatter={v => `$${(v / 1000).toFixed(0)}K`} />
            <Tooltip
              contentStyle={TOOLTIP_STYLE}
              formatter={(value) => [formatCurrency(value), 'Revenue']}
            />
            <ReferenceLine y={100000} stroke="#f59e0b" strokeDasharray="4 4" label={{ value: '$100K', fill: '#f59e0b', fontSize: 10, position: 'right' }} />
            <Bar dataKey="revenue" fill="#34d399" radius={[4, 4, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </ModuleCard>
  );
}
