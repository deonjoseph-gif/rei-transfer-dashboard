import {
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip,
  ResponsiveContainer, ReferenceLine,
} from 'recharts';
import ModuleCard from '../../components/ModuleCard';
import { responseTimeData } from '../../data/csDataV2';
import { TOOLTIP_STYLE, GRID_STROKE, AXIS_TICK } from '../../utils/formatters';
import { useKPIConfig } from '../../config/kpiConfig';

function secondsDisplay(s) {
  if (s < 60) return `${s}s`;
  const m = Math.floor(s / 60);
  const rem = s % 60;
  return rem === 0 ? `${m}m` : `${m}m ${rem}s`;
}

function pctColor(pct) {
  if (pct >= 90) return 'text-emerald-400';
  if (pct >= 70) return 'text-amber-400';
  return 'text-red-400';
}

function pctBarColor(pct) {
  if (pct >= 90) return 'bg-emerald-500';
  if (pct >= 70) return 'bg-amber-500';
  return 'bg-red-500';
}

export default function ResponseTimeTracker() {
  const cfg = useKPIConfig();
  const { today, thisWeek, thisMonth, teamMembers, dailyTrend } = responseTimeData;

  const heroValue = thisMonth.within30Pct;
  const withinTarget = cfg.responseTimeWithinTargetPct;
  const responseTarget = cfg.responseTimeSeconds;
  const heroStatus =
    heroValue >= withinTarget
      ? 'On Target'
      : heroValue >= 70
      ? 'Approaching Target'
      : 'Below Target — Trending Up';

  return (
    <ModuleCard title="Response Time">
      {/* ── Hero + period summary ── */}
      <div className="flex flex-wrap items-start justify-between gap-6 mb-5 pb-5 border-b border-[#1E293B]">
        <div>
          <div className="text-[11px] text-slate-500 uppercase tracking-[0.06em] mb-1">
            Within 30s · Office Hours · This Month
          </div>
          <div className={`text-[52px] font-semibold tabular-nums leading-none ${pctColor(heroValue)}`}>
            {heroValue}%
          </div>
          <div className={`text-[12px] font-medium mt-2 ${pctColor(heroValue)}`}>
            {heroStatus}
          </div>
          <div className="text-[11px] text-slate-600 mt-1">Q2 Goal: ≥{withinTarget}% within {responseTarget}s</div>
        </div>

        <div className="flex gap-6">
          {[
            { label: 'Today', data: today },
            { label: 'This Week', data: thisWeek },
            { label: 'This Month', data: thisMonth },
          ].map(({ label, data }) => (
            <div key={label} className="text-right">
              <div className="text-[11px] text-slate-500 uppercase tracking-[0.06em] mb-1">{label}</div>
              <div className="text-[20px] font-semibold tabular-nums text-slate-200 leading-none">
                {secondsDisplay(data.avgSeconds)}
              </div>
              <div className="text-[11px] text-slate-500 tabular-nums mt-1">avg response</div>
              <div className={`text-[11px] font-medium tabular-nums mt-0.5 ${pctColor(data.within30Pct)}`}>
                {data.within30Pct}% ≤30s
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* ── 14-day trend chart ── */}
      <div className="mb-5">
        <div className="text-[11px] text-slate-500 uppercase tracking-[0.06em] mb-3">
          14-Day Avg Response Time
        </div>
        <ResponsiveContainer width="100%" height={120}>
          <LineChart data={dailyTrend} margin={{ top: 4, right: 8, left: 0, bottom: 0 }}>
            <CartesianGrid strokeDasharray="3 3" stroke={GRID_STROKE} />
            <XAxis dataKey="date" tick={AXIS_TICK} interval={2} axisLine={false} tickLine={false} />
            <YAxis
              tick={AXIS_TICK}
              tickFormatter={v => `${v}s`}
              width={32}
              domain={[0, 90]}
              axisLine={false}
              tickLine={false}
            />
            <Tooltip
              contentStyle={TOOLTIP_STYLE}
              formatter={v => [`${v}s`, 'Avg Response']}
              labelStyle={{ color: '#94a3b8', fontSize: 11 }}
            />
            <ReferenceLine
              y={responseTarget}
              stroke="#10b981"
              strokeDasharray="5 4"
              strokeOpacity={0.7}
              label={{ value: `${responseTarget}s target`, position: 'insideTopRight', fill: '#10b981', fontSize: 10 }}
            />
            <Line
              type="monotone"
              dataKey="avgSeconds"
              stroke="#60a5fa"
              strokeWidth={2}
              dot={{ r: 2.5, fill: '#60a5fa', strokeWidth: 0 }}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>

      {/* ── Per-member breakdown ── */}
      <div className="mb-5">
        <div className="text-[11px] text-slate-500 uppercase tracking-[0.06em] mb-3">By Team Member</div>
        <div className="space-y-3.5">
          {teamMembers.map(m => (
            <div key={m.name}>
              <div className="flex items-center justify-between mb-1.5">
                <div className="flex items-center gap-2">
                  <span className="text-[13px] font-medium text-slate-200">{m.name}</span>
                  {m.note && (
                    <span className="text-[10px] text-slate-600">{m.note}</span>
                  )}
                </div>
                <div className="flex items-center gap-4 text-right">
                  <span className="text-[11px] text-slate-600 tabular-nums">
                    avg {secondsDisplay(m.avgSeconds)}
                  </span>
                  <span className={`text-[13px] font-semibold tabular-nums ${pctColor(m.within30Pct)}`}>
                    {m.within30Pct}% ≤30s
                  </span>
                  <span className="text-[11px] text-slate-600 tabular-nums">
                    {m.messagesHandled} msgs
                  </span>
                </div>
              </div>
              <div className="w-full bg-[#1E293B] rounded-full h-1.5">
                <div
                  className={`h-1.5 rounded-full opacity-80 ${pctBarColor(m.within30Pct)}`}
                  style={{ width: `${m.within30Pct}%` }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* ── Data source note ── */}
      <div className="pt-3 border-t border-[#1E293B]">
        <p className="text-[11px] text-slate-600 leading-relaxed">
          Data source:{' '}
          <span className="text-amber-500/80 font-medium">Crisp (pending A2P verification)</span>.
          Currently showing placeholder data.
        </p>
      </div>
    </ModuleCard>
  );
}
