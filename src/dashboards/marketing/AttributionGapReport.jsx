import ModuleCard from '../../components/ModuleCard';
import { formatCurrencyFull, formatPercent, TOOLTIP_STYLE, GRID_STROKE, AXIS_TICK } from '../../utils/formatters';
import { getAttributionGap } from '../../data/marketingData';
import { PieChart, Pie, Cell, BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid, Legend } from 'recharts';
import { useKPIConfig } from '../../config/kpiConfig';

const COLORS = {
  fully: '#34d399',
  partial: '#fbbf24',
  unattributed: '#64748b',
};

export default function AttributionGapReport() {
  const cfg = useKPIConfig();
  const attributionGapTarget = cfg.attributionGapTarget;
  const data = getAttributionGap();

  const pieData = [
    { name: 'Fully Attributed', value: data.current.fullyAttributed, pct: data.pcts.fully },
    { name: 'Partially Attributed', value: data.current.partiallyAttributed, pct: data.pcts.partial },
    { name: 'Unattributed', value: data.current.unattributed, pct: data.pcts.unattributed },
  ];

  const trendData = data.trend.map(m => ({
    name: m.month,
    fully: Math.round((m.fullyAttributed / m.total) * 100),
    partial: Math.round((m.partiallyAttributed / m.total) * 100),
    unattributed: Math.round((m.unattributed / m.total) * 100),
  }));

  const adoptionData = data.trackingAdoption;

  return (
    <ModuleCard title="Attribution Gap Report">
      {/* Status KPIs */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-5">
        <div className="bg-emerald-500/5 border border-emerald-500/15 rounded-lg p-3">
          <div className="text-[11px] text-slate-500 uppercase tracking-[0.06em] mb-1">Fully Attributed</div>
          <div className="text-xl font-semibold text-emerald-500 tabular-nums">{data.pcts.fully}%</div>
          <div className="text-[11px] text-slate-500 tabular-nums">{formatCurrencyFull(data.current.fullyAttributed)}</div>
        </div>
        <div className="bg-amber-500/5 border border-amber-500/15 rounded-lg p-3">
          <div className="text-[11px] text-slate-500 uppercase tracking-[0.06em] mb-1">Partially Attributed</div>
          <div className="text-xl font-semibold text-amber-500 tabular-nums">{data.pcts.partial}%</div>
          <div className="text-[11px] text-slate-500 tabular-nums">{formatCurrencyFull(data.current.partiallyAttributed)}</div>
        </div>
        <div className="bg-[#1E293B]/30 rounded-lg p-3">
          <div className="text-[11px] text-slate-500 uppercase tracking-[0.06em] mb-1">Unattributed</div>
          <div className="text-xl font-semibold text-slate-300 tabular-nums">{data.pcts.unattributed}%</div>
          <div className="text-[11px] text-slate-500 tabular-nums">{formatCurrencyFull(data.current.unattributed)}</div>
        </div>
        <div className={`rounded-lg p-3 ${data.weeksToTarget ? 'bg-blue-500/5 border border-blue-500/15' : 'bg-red-500/5 border border-red-500/15'}`}>
          <div className="text-[11px] text-slate-500 uppercase tracking-[0.06em] mb-1">Target Date (≤{attributionGapTarget}%)</div>
          <div className={`text-[15px] font-semibold ${data.projectedDate ? 'text-blue-400' : 'text-red-500'}`}>
            {data.projectedDate || 'No trajectory'}
          </div>
          <div className="text-[11px] text-slate-500">{data.weeksToTarget ? `~${data.weeksToTarget} weeks` : 'Increase adoption rate'}</div>
        </div>
      </div>

      {/* Pie Chart + Trend */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-5">
        {/* Revenue Attribution Pie */}
        <div>
          <h3 className="text-[11px] text-slate-500 uppercase tracking-[0.06em] font-medium mb-3">March Revenue Split</h3>
          <div className="h-48 flex items-center justify-center">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={pieData}
                  cx="50%"
                  cy="50%"
                  innerRadius={50}
                  outerRadius={80}
                  dataKey="value"
                  strokeWidth={0}
                >
                  <Cell fill={COLORS.fully} />
                  <Cell fill={COLORS.partial} />
                  <Cell fill={COLORS.unattributed} />
                </Pie>
                <Tooltip
                  contentStyle={TOOLTIP_STYLE}
                  formatter={(value, name) => [`$${value.toLocaleString()}`, name]}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="flex justify-center gap-4 mt-2">
            {pieData.map((d, i) => (
              <div key={d.name} className="flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full" style={{ backgroundColor: Object.values(COLORS)[i] }} />
                <span className="text-[11px] text-slate-500 tabular-nums">{d.name} ({d.pct}%)</span>
              </div>
            ))}
          </div>
        </div>

        {/* Trailing Trend */}
        <div>
          <h3 className="text-[11px] text-slate-500 uppercase tracking-[0.06em] font-medium mb-3">Attribution Trend</h3>
          <div className="h-48">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={trendData}>
                <CartesianGrid strokeDasharray="3 3" stroke={GRID_STROKE} />
                <XAxis dataKey="name" tick={AXIS_TICK} />
                <YAxis tick={AXIS_TICK} tickFormatter={v => `${v}%`} />
                <Tooltip
                  contentStyle={TOOLTIP_STYLE}
                  formatter={(value) => [`${value}%`, '']}
                />
                <Bar dataKey="fully" stackId="a" fill={COLORS.fully} name="Fully" />
                <Bar dataKey="partial" stackId="a" fill={COLORS.partial} name="Partial" />
                <Bar dataKey="unattributed" stackId="a" fill={COLORS.unattributed} name="Unattributed" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Tracking Adoption Rate */}
      <div className="border-t border-[#1E293B] pt-4">
        <div className="flex items-center justify-between mb-3">
          <h3 className="text-[11px] text-slate-500 uppercase tracking-[0.06em] font-medium">Tracking Adoption Rate</h3>
          <span className="text-[11px] text-slate-500 tabular-nums">Goal: 90% &middot; Current: {data.adoptionRate}% &middot; +{data.weeklyGain}%/wk</span>
        </div>
        <div className="grid grid-cols-9 gap-1">
          {adoptionData.map(w => (
            <div key={w.week} className="text-center">
              <div className="relative h-20 bg-[#1E293B]/30 rounded overflow-hidden">
                <div
                  className="absolute bottom-0 left-0 right-0 rounded-t transition-all"
                  style={{
                    height: `${w.rate}%`,
                    backgroundColor: w.rate >= 90 ? '#34d399' : w.rate >= 60 ? '#fbbf24' : '#64748b',
                  }}
                />
              </div>
              <div className="text-[9px] text-slate-500 mt-1">{w.week}</div>
              <div className="text-[11px] text-slate-400 font-medium tabular-nums">{w.rate}%</div>
            </div>
          ))}
        </div>
        {/* 90% target line indicator */}
        <div className="flex items-center gap-2 mt-2">
          <div className="h-px flex-1 border-t border-dashed border-emerald-500/40" />
          <span className="text-[11px] text-emerald-500">90% target</span>
          <div className="h-px flex-1 border-t border-dashed border-emerald-500/40" />
        </div>
      </div>
    </ModuleCard>
  );
}
