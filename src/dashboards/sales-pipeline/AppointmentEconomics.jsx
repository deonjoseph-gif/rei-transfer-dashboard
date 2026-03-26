import {
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, ReferenceLine,
} from 'recharts';
import ModuleCard from '../../components/ModuleCard';
import KpiCard from '../../components/KpiCard';
import { weeklyMetrics, getAppointmentEconomics } from '../../data/salesPipelineData';
import { formatCurrency, formatPercent, TOOLTIP_STYLE, GRID_STROKE, AXIS_TICK } from '../../utils/formatters';
import { useKPIConfig } from '../../config/kpiConfig';

export default function AppointmentEconomics() {
  const cfg = useKPIConfig();
  const econ = getAppointmentEconomics();
  const cpaTarget      = cfg.cpaTarget;
  const showUpTarget   = cfg.showUpRateTarget;

  return (
    <ModuleCard title="Appointment Economics">
      {/* Hero metrics */}
      <div className="flex flex-wrap items-start gap-8 mb-6 pb-5 border-b border-[#1E293B]">
        <div>
          <div className="text-[11px] text-slate-500 uppercase tracking-[0.06em] mb-1">Cost per Qualified Call</div>
          <div className={`text-[32px] font-semibold tabular-nums ${econ.costPerQualifiedCall > cpaTarget ? 'text-red-500' : 'text-emerald-500'}`}>
            {formatCurrency(econ.costPerQualifiedCall)}
          </div>
          <div className="text-[11px] text-slate-500 mt-1">Target: &lt; ${cpaTarget}</div>
        </div>
        <div>
          <div className="text-[11px] text-slate-500 uppercase tracking-[0.06em] mb-1">Show-up Rate</div>
          <div className={`text-2xl font-semibold tabular-nums ${econ.showUpRate >= showUpTarget ? 'text-emerald-500' : econ.showUpRate >= 33 ? 'text-amber-500' : 'text-red-500'}`}>
            {formatPercent(econ.showUpRate)}
          </div>
          <div className="text-[11px] text-slate-500 mt-1">of booked calls</div>
        </div>
        <div>
          <div className="text-[11px] text-slate-500 uppercase tracking-[0.06em] mb-1">Qualified Calls This Month</div>
          <div className="text-2xl font-semibold text-slate-300 tabular-nums">{econ.qualifiedCallsThisMonth}</div>
          <div className="text-[11px] text-slate-500 mt-1">booked total</div>
        </div>
      </div>

      {/* Trend chart */}
      <div className="mb-6">
        <h3 className="text-[11px] text-slate-500 uppercase tracking-[0.06em] font-medium mb-3">
          Cost per Qualified Call — 8 Week Trend
        </h3>
        <ResponsiveContainer width="100%" height={200}>
          <AreaChart data={weeklyMetrics}>
            <defs>
              <linearGradient id="costGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#f87171" stopOpacity={0.15} />
                <stop offset="95%" stopColor="#f87171" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke={GRID_STROKE} />
            <XAxis dataKey="week" tick={AXIS_TICK} />
            <YAxis tick={AXIS_TICK} domain={[150, 400]} />
            <Tooltip
              contentStyle={TOOLTIP_STYLE}
              formatter={(value) => [`$${value}`, 'Cost/Call']}
            />
            <ReferenceLine y={cpaTarget} stroke="#34d399" strokeDasharray="6 4" strokeWidth={2} label={{ value: `$${cpaTarget} Target`, fill: '#34d399', fontSize: 10, position: 'right' }} />
            <Area
              type="monotone"
              dataKey="costPerQualifiedCall"
              stroke="#f87171"
              strokeWidth={2}
              fill="url(#costGrad)"
              dot={{ fill: '#f87171', r: 3 }}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>

      {/* Secondary metrics */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
        <KpiCard
          label="Cost per Closed Deal"
          value={formatCurrency(econ.costPerClosedDeal)}
          status={econ.costPerClosedDeal > 1500 ? 'bad' : econ.costPerClosedDeal > 1000 ? 'warning' : 'good'}
        />
        <KpiCard
          label="No-Show Rate"
          value={formatPercent(econ.noShowRate)}
          subtitle="of booked calls"
          status={econ.noShowRate > 50 ? 'bad' : econ.noShowRate > 33 ? 'warning' : 'good'}
        />
        <KpiCard
          label="Savings at $200 Target"
          value={formatCurrency(econ.potentialMonthlySavings)}
          subtitle="additional margin/month"
          status="good"
        />
        <KpiCard
          label="Total Ad Spend"
          value={formatCurrency(econ.totalAdSpend)}
          subtitle="this month"
          status="neutral"
        />
      </div>

      {/* Weekly data table */}
      <div>
        <h3 className="text-[11px] text-slate-500 uppercase tracking-[0.06em] font-medium mb-3">Weekly Breakdown</h3>
        <div className="overflow-x-auto">
          <table className="zebra-table w-full text-[12px]">
            <thead>
              <tr className="border-b border-[#1E293B]">
                <th className="text-left py-2 px-2 text-[11px] text-slate-500 font-medium uppercase tracking-[0.06em]">Week</th>
                <th className="text-right py-2 px-2 text-[11px] text-slate-500 font-medium uppercase tracking-[0.06em]">Ad Spend</th>
                <th className="text-right py-2 px-2 text-[11px] text-slate-500 font-medium uppercase tracking-[0.06em]">Booked</th>
                <th className="text-right py-2 px-2 text-[11px] text-slate-500 font-medium uppercase tracking-[0.06em]">Showed</th>
                <th className="text-right py-2 px-2 text-[11px] text-slate-500 font-medium uppercase tracking-[0.06em]">Cost/Call</th>
                <th className="text-right py-2 px-2 text-[11px] text-slate-500 font-medium uppercase tracking-[0.06em]">Show Rate</th>
              </tr>
            </thead>
            <tbody>
              {weeklyMetrics.map((w, i) => {
                const isLatest = i === weeklyMetrics.length - 1;
                return (
                  <tr key={w.week} className={`border-b border-[#1E293B]/50 ${isLatest ? 'bg-white/[0.02]' : ''}`}>
                    <td className={`py-2 px-2 ${isLatest ? 'text-white font-semibold' : 'text-slate-300'}`}>
                      {w.week} {isLatest && <span className="text-emerald-500 text-[10px] ml-1">CURRENT</span>}
                    </td>
                    <td className="text-right py-2 px-2 text-slate-300 tabular-nums">{formatCurrency(w.adSpend)}</td>
                    <td className="text-right py-2 px-2 text-slate-300 tabular-nums">{w.bookedCalls}</td>
                    <td className="text-right py-2 px-2 text-slate-300 tabular-nums">{w.showed}</td>
                    <td className={`text-right py-2 px-2 font-medium tabular-nums ${w.costPerQualifiedCall > cpaTarget ? 'text-red-500' : 'text-emerald-500'}`}>
                      ${w.costPerQualifiedCall}
                    </td>
                    <td className={`text-right py-2 px-2 font-medium tabular-nums ${w.showUpRate >= 33 ? 'text-amber-500' : 'text-red-500'}`}>
                      {w.showUpRate}%
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </ModuleCard>
  );
}
