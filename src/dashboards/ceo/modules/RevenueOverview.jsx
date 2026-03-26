import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from "recharts";
import ModuleCard from "../../../components/ModuleCard";
import { formatCurrency, formatCurrencyFull, TOOLTIP_STYLE, GRID_STROKE, AXIS_TICK } from "../../../utils/formatters";
import { useKPIConfig } from "../../../config/kpiConfig";

function RevenueGauge({ current, targetLow, targetHigh, max }) {
  const cx = 150, cy = 142;
  const R = 118, r = 84;

  const toXY = (val, radius) => {
    const θ = Math.PI - (Math.min(Math.max(val, 0), max) / max) * Math.PI;
    return [cx + radius * Math.cos(θ), cy - radius * Math.sin(θ)];
  };

  const segment = (v1, v2) => {
    if (v1 >= v2) return "";
    const [ox1, oy1] = toXY(v1, R);
    const [ox2, oy2] = toXY(v2, R);
    const [ix2, iy2] = toXY(v2, r);
    const [ix1, iy1] = toXY(v1, r);
    const large = (v2 - v1) / max > 0.5 ? 1 : 0;
    return `M ${ox1.toFixed(2)} ${oy1.toFixed(2)} A ${R} ${R} 0 ${large} 0 ${ox2.toFixed(2)} ${oy2.toFixed(2)} L ${ix2.toFixed(2)} ${iy2.toFixed(2)} A ${r} ${r} 0 ${large} 1 ${ix1.toFixed(2)} ${iy1.toFixed(2)} Z`;
  };

  const pctOfMin = Math.round((current / targetLow) * 100);
  const [nx, ny] = toXY(current, r - 6);
  const atTarget = current >= targetLow;

  return (
    <svg viewBox="0 0 300 168" className="w-full max-w-[260px] mx-auto">
      <path d={segment(0, max)} fill="#0f172a" />
      <path d={segment(targetLow, targetHigh)} fill="#10b981" opacity="0.1" />
      <path d={segment(0, Math.min(current, targetLow))} fill={atTarget ? "#10b981" : "#d97706"} opacity="0.8" />
      {current > targetLow && (
        <path d={segment(targetLow, Math.min(current, targetHigh))} fill="#10b981" opacity="0.8" />
      )}

      {[targetLow, targetHigh].map((val) => {
        const [x1, y1] = toXY(val, r - 1);
        const [x2, y2] = toXY(val, R + 1);
        return <line key={val} x1={x1.toFixed(2)} y1={y1.toFixed(2)} x2={x2.toFixed(2)} y2={y2.toFixed(2)} stroke="#10b981" strokeWidth="1" opacity="0.4" />;
      })}

      <circle cx={nx.toFixed(2)} cy={ny.toFixed(2)} r="4" fill={atTarget ? "#10b981" : "#d97706"} />

      <text x={cx} y={cy - 30} textAnchor="middle" fill="#F1F5F9" fontSize="28" fontWeight="600" fontFamily="Inter, sans-serif">{formatCurrency(current)}</text>
      <text x={cx} y={cy - 10} textAnchor="middle" fill="#475569" fontSize="11" fontFamily="Inter, sans-serif">of ${targetLow / 1000}K–${targetHigh / 1000}K</text>
      <text x={cx} y={cy + 8} textAnchor="middle" fill={atTarget ? "#10b981" : "#d97706"} fontSize="11" fontWeight="600" fontFamily="Inter, sans-serif">{pctOfMin}% of minimum</text>
      <text x="26" y={cy + 20} fill="#334155" fontSize="9" textAnchor="middle" fontFamily="Inter, sans-serif">$0</text>
      <text x="274" y={cy + 20} fill="#334155" fontSize="9" textAnchor="middle" fontFamily="Inter, sans-serif">${max / 1000}K</text>
    </svg>
  );
}

export default function RevenueOverview({ data, onNavigate }) {
  const cfg = useKPIConfig();
  const { currentMTD, gaugeMax, prevMonth, bySource, trailing, cashFlow } = data;
  const targetLow  = cfg.monthlyRevenueMin;
  const targetHigh = cfg.monthlyRevenueMax;
  const momPct = (((currentMTD - prevMonth) / prevMonth) * 100).toFixed(1);
  const momUp = Number(momPct) >= 0;
  const marginPct = Math.round((cashFlow.net / cashFlow.cashIn) * 100);

  return (
    <ModuleCard title="Revenue Overview" onNavigate={onNavigate} navigateLabel="Sales Pipeline">
      <div className="grid grid-cols-2 gap-6 mb-5">
        <div className="flex flex-col items-center justify-center">
          <RevenueGauge current={currentMTD} targetLow={targetLow} targetHigh={targetHigh} max={gaugeMax} />
          <div className="flex items-center gap-1.5 mt-1">
            <span className={`text-[13px] font-semibold tabular-nums ${momUp ? "text-emerald-500" : "text-red-500"}`}>
              {momUp ? "+" : ""}{momPct}%
            </span>
            <span className="text-[11px] text-slate-600">vs {formatCurrency(prevMonth)} prev</span>
          </div>
        </div>

        <div className="flex flex-col justify-center">
          <div className="text-[11px] text-slate-500 uppercase tracking-[0.06em] mb-3">By Source</div>
          <div className="space-y-2.5">
            {bySource.map((s) => (
              <div key={s.name}>
                <div className="flex items-center justify-between mb-1">
                  <div className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full flex-shrink-0" style={{ background: s.color }} />
                    <span className="text-[12px] text-slate-400">{s.name}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-[12px] font-medium tabular-nums text-slate-200">{formatCurrency(s.value)}</span>
                    <span className="text-[11px] text-slate-600 tabular-nums w-7 text-right">{s.pct}%</span>
                  </div>
                </div>
                <div className="w-full bg-[#1E293B] rounded-full h-1">
                  <div className="h-1 rounded-full" style={{ width: `${s.pct}%`, background: s.color, opacity: 0.7 }} />
                </div>
              </div>
            ))}
          </div>
          <div className="mt-4 px-3 py-2 rounded border border-amber-500/15 bg-amber-500/5">
            <div className="text-[11px] text-amber-500 font-medium">Attribution Gap: ~50%</div>
            <div className="text-[11px] text-slate-600 mt-0.5">Referral revenue untracked — target &lt;10%</div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4 border-t border-[#1E293B] pt-4">
        <div>
          <div className="text-[11px] text-slate-500 uppercase tracking-[0.06em] mb-2">3-Month Trend</div>
          <ResponsiveContainer width="100%" height={85}>
            <AreaChart data={trailing}>
              <defs>
                <linearGradient id="ceoRevGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#10b981" stopOpacity={0.15} />
                  <stop offset="100%" stopColor="#10b981" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke={GRID_STROKE} />
              <XAxis dataKey="month" tick={AXIS_TICK} axisLine={false} tickLine={false} />
              <YAxis tick={AXIS_TICK} axisLine={false} tickLine={false} tickFormatter={(v) => formatCurrency(v)} />
              <Tooltip formatter={(v) => [formatCurrencyFull(v), "Revenue"]} contentStyle={TOOLTIP_STYLE} />
              <Area type="monotone" dataKey="revenue" stroke="#10b981" fill="url(#ceoRevGrad)" strokeWidth={1.5} dot={{ fill: "#10b981", r: 2.5, strokeWidth: 0 }} />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        <div>
          <div className="text-[11px] text-slate-500 uppercase tracking-[0.06em] mb-2">Cash Flow (MTD)</div>
          <div className="space-y-2.5">
            <div className="flex items-center justify-between">
              <span className="text-[12px] text-slate-500">Cash In</span>
              <span className="text-[13px] font-medium tabular-nums text-emerald-500">{formatCurrency(cashFlow.cashIn)}</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-[12px] text-slate-500">Cash Out</span>
              <span className="text-[13px] font-medium tabular-nums text-slate-300">{formatCurrency(cashFlow.cashOut)}</span>
            </div>
            <div className="h-px bg-[#1E293B]" />
            <div className="flex items-center justify-between">
              <span className="text-[12px] text-slate-400 font-medium">Net Position</span>
              <span className={`text-[15px] font-semibold tabular-nums ${cashFlow.net > 0 ? "text-emerald-500" : "text-red-500"}`}>
                {formatCurrency(cashFlow.net)}
              </span>
            </div>
            <div className="w-full bg-[#1E293B] rounded-full h-1.5">
              <div className="bg-emerald-500/70 h-1.5 rounded-full" style={{ width: `${marginPct}%` }} />
            </div>
            <div className="text-[11px] text-slate-600 tabular-nums">{marginPct}% margin</div>
          </div>
        </div>
      </div>
    </ModuleCard>
  );
}
