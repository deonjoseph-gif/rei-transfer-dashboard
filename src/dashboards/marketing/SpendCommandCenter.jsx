import { useState } from 'react';
import ModuleCard from '../../components/ModuleCard';
import { formatCurrency, formatCurrencyFull, TOOLTIP_STYLE, GRID_STROKE, AXIS_TICK } from '../../utils/formatters';
import { dailySpend, weeklySpendByPlatform, budgetConfig, getMonthToDateSpend } from '../../data/marketingData';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts';

const VIEW_TABS = ['Daily', 'Weekly', 'Monthly'];

export default function SpendCommandCenter() {
  const [view, setView] = useState('Weekly');
  const mtd = getMonthToDateSpend();

  const pacingColor = mtd.pacing === 'ahead' ? 'text-amber-500' : mtd.pacing === 'behind' ? 'text-red-500' : 'text-emerald-500';
  const pacingBg = mtd.pacing === 'ahead' ? 'bg-amber-500/5 border border-amber-500/15' : mtd.pacing === 'behind' ? 'bg-red-500/5 border border-red-500/15' : 'bg-emerald-500/5 border border-emerald-500/15';
  const pacingLabel = mtd.pacing === 'ahead' ? 'Pacing Ahead' : mtd.pacing === 'behind' ? 'Pacing Behind' : 'On Track';

  // Trailing 4 weeks for cost trend
  const trailing4 = weeklySpendByPlatform.slice(-5, -1); // exclude partial current week

  // Chart data based on view
  const chartData = view === 'Daily'
    ? dailySpend.map(d => ({ name: d.date.slice(5), meta: d.meta, youtube: d.youtube }))
    : view === 'Weekly'
    ? weeklySpendByPlatform.map(w => ({ name: w.week, meta: w.meta, youtube: w.youtube }))
    : [
        { name: 'Jan', meta: 5553, youtube: 2997 },
        { name: 'Feb', meta: 5688, youtube: 3062 },
        { name: 'Mar', meta: mtd.totalMeta, youtube: mtd.totalYoutube },
      ];

  return (
    <ModuleCard title="Spend Command Center">
      {/* Top KPIs */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-5">
        <div className="bg-[#0F172A] rounded-lg p-3">
          <div className="text-[11px] text-slate-500 uppercase tracking-[0.06em] mb-1">MTD Total Spend</div>
          <div className="text-xl font-semibold text-white tabular-nums">{formatCurrencyFull(mtd.total)}</div>
          <div className="text-[11px] text-slate-500">of {formatCurrencyFull(budgetConfig.monthlyBudget)} budget</div>
        </div>
        <div className="bg-[#0F172A] rounded-lg p-3">
          <div className="text-[11px] text-slate-500 uppercase tracking-[0.06em] mb-1">Meta Spend</div>
          <div className="text-xl font-semibold text-blue-400 tabular-nums">{formatCurrencyFull(mtd.totalMeta)}</div>
          <div className="text-[11px] text-slate-500 tabular-nums">{mtd.metaBudgetPct}% of {formatCurrency(budgetConfig.metaBudget)} budget</div>
        </div>
        <div className="bg-[#0F172A] rounded-lg p-3">
          <div className="text-[11px] text-slate-500 uppercase tracking-[0.06em] mb-1">YouTube Spend</div>
          <div className="text-xl font-semibold text-red-400 tabular-nums">{formatCurrencyFull(mtd.totalYoutube)}</div>
          <div className="text-[11px] text-slate-500 tabular-nums">{mtd.youtubeBudgetPct}% of {formatCurrency(budgetConfig.youtubeBudget)} budget</div>
        </div>
        <div className={`rounded-lg p-3 ${pacingBg}`}>
          <div className="text-[11px] text-slate-500 uppercase tracking-[0.06em] mb-1">Burn Rate</div>
          <div className={`text-xl font-semibold tabular-nums ${pacingColor}`}>{formatCurrencyFull(mtd.burnRate)}</div>
          <div className={`text-[11px] ${pacingColor} tabular-nums`}>{pacingLabel} &middot; ${mtd.dailyAvg}/day</div>
        </div>
      </div>

      {/* Budget Progress Bars */}
      <div className="mb-5 space-y-3">
        <div>
          <div className="flex justify-between text-[11px] mb-1">
            <span className="text-slate-500">Total Budget ({mtd.budgetPct}%)</span>
            <span className="text-slate-500 tabular-nums">{formatCurrencyFull(mtd.total)} / {formatCurrencyFull(budgetConfig.monthlyBudget)}</span>
          </div>
          <div className="h-2 bg-[#1E293B] rounded-full overflow-hidden">
            <div
              className="h-full bg-emerald-500 rounded-full transition-all"
              style={{ width: `${Math.min(mtd.budgetPct, 100)}%` }}
            />
          </div>
        </div>
        <div className="grid grid-cols-2 gap-3">
          <div>
            <div className="flex justify-between text-[11px] mb-1">
              <span className="text-blue-400 tabular-nums">Meta ({mtd.metaBudgetPct}%)</span>
              <span className="text-slate-500 tabular-nums">{formatCurrency(mtd.totalMeta)}</span>
            </div>
            <div className="h-1.5 bg-[#1E293B] rounded-full overflow-hidden">
              <div className="h-full bg-blue-500 rounded-full" style={{ width: `${Math.min(mtd.metaBudgetPct, 100)}%` }} />
            </div>
          </div>
          <div>
            <div className="flex justify-between text-[11px] mb-1">
              <span className="text-red-400 tabular-nums">YouTube ({mtd.youtubeBudgetPct}%)</span>
              <span className="text-slate-500 tabular-nums">{formatCurrency(mtd.totalYoutube)}</span>
            </div>
            <div className="h-1.5 bg-[#1E293B] rounded-full overflow-hidden">
              <div className="h-full bg-red-500 rounded-full" style={{ width: `${Math.min(mtd.youtubeBudgetPct, 100)}%` }} />
            </div>
          </div>
        </div>
      </div>

      {/* View Toggle + Chart */}
      <div className="border-t border-[#1E293B] pt-4">
        <div className="flex items-center justify-between mb-3">
          <h3 className="text-[11px] text-slate-500 uppercase tracking-[0.06em] font-medium">Spend Trend</h3>
          <div className="flex gap-1">
            {VIEW_TABS.map(t => (
              <button
                key={t}
                onClick={() => setView(t)}
                className={`px-2.5 py-1 text-[11px] rounded transition-colors ${
                  view === t ? 'bg-[#1E293B] text-white' : 'text-slate-500 hover:text-slate-300'
                }`}
              >
                {t}
              </button>
            ))}
          </div>
        </div>
        <div className="h-48">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={chartData} barGap={0}>
              <CartesianGrid strokeDasharray="3 3" stroke={GRID_STROKE} />
              <XAxis dataKey="name" tick={AXIS_TICK} />
              <YAxis tick={AXIS_TICK} tickFormatter={v => `$${v}`} />
              <Tooltip
                contentStyle={TOOLTIP_STYLE}
                formatter={(value) => [`$${value.toLocaleString()}`, '']}
              />
              <Bar dataKey="meta" fill="#3b82f6" name="Meta" radius={[2, 2, 0, 0]} />
              <Bar dataKey="youtube" fill="#ef4444" name="YouTube" radius={[2, 2, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Trailing 4 Week Cost Trend */}
      <div className="border-t border-[#1E293B] pt-4 mt-4">
        <h3 className="text-[11px] text-slate-500 uppercase tracking-[0.06em] font-medium mb-3">Trailing 4-Week Cost Trend</h3>
        <div className="grid grid-cols-4 gap-2">
          {trailing4.map((w, i) => {
            const prev = i > 0 ? trailing4[i - 1].total : w.total;
            const delta = w.total - prev;
            const isDown = delta < 0;
            return (
              <div key={w.week} className="bg-[#0F172A] rounded-lg p-2.5 text-center">
                <div className="text-[11px] text-slate-500 mb-1">{w.week}</div>
                <div className="text-[13px] font-semibold text-white tabular-nums">{formatCurrencyFull(w.total)}</div>
                {i > 0 && (
                  <div className={`text-[11px] tabular-nums ${isDown ? 'text-emerald-500' : 'text-amber-500'}`}>
                    {isDown ? '↓' : '↑'} ${Math.abs(delta)}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </ModuleCard>
  );
}
