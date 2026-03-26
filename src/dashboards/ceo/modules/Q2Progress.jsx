import ModuleCard from "../../../components/ModuleCard";
import { formatCurrency } from "../../../utils/formatters";
import { useKPIConfig } from "../../../config/kpiConfig";

function MonthBar({ month }) {
  const { name, actual, targetLow, targetHigh } = month;

  const hasPct = actual !== null;
  const pct = hasPct ? Math.min(100, Math.round((actual / targetLow) * 100)) : 0;

  const status =
    actual === null
      ? "pending"
      : actual >= targetHigh
      ? "good"
      : actual >= targetLow
      ? "good"
      : actual >= targetLow * 0.85
      ? "warning"
      : "bad";

  const barColor = {
    good: "bg-emerald-500",
    warning: "bg-amber-500",
    bad: "bg-red-500",
    pending: "bg-slate-700",
  }[status];

  const badge = {
    good: { label: "On Track", cls: "bg-emerald-500/8 text-emerald-500 border-emerald-500/15" },
    warning: { label: "At Risk", cls: "bg-amber-500/8 text-amber-500 border-amber-500/15" },
    bad: { label: "Behind", cls: "bg-red-500/8 text-red-500 border-red-500/15" },
    pending: { label: "Upcoming", cls: "bg-white/[0.02] text-slate-600 border-[#1E293B]" },
  }[status];

  return (
    <div>
      <div className="flex items-center justify-between mb-1">
        <span className="text-[12px] text-slate-400 font-medium">{name}</span>
        <div className="flex items-center gap-2">
          <span className="text-[12px] tabular-nums text-slate-300">
            {actual !== null ? formatCurrency(actual) : "—"}
            <span className="text-slate-600"> / {formatCurrency(targetLow)}–{formatCurrency(targetHigh)}</span>
          </span>
          <span className={`text-[10px] px-1.5 py-px rounded-full border ${badge.cls}`}>{badge.label}</span>
        </div>
      </div>
      <div className="w-full bg-[#1E293B] rounded-full h-1.5 relative">
        <div
          className="absolute top-0 left-0 h-1.5 rounded-full opacity-20"
          style={{ width: `${(targetHigh / targetHigh) * 100}%`, background: "#10b981" }}
        />
        <div
          className={`h-1.5 rounded-full opacity-80 transition-all ${barColor}`}
          style={{ width: hasPct ? `${pct}%` : "0%" }}
        />
      </div>
    </div>
  );
}

export default function Q2Progress({ data }) {
  const cfg = useKPIConfig();
  const {
    current,
    q1Actual,
    daysRemainingInQ2,
    daysInQ2,
    pacePerDay,
    projected,
    months,
  } = data;
  const targetLow  = cfg.quarterlyRevenueMin;
  const targetHigh = cfg.quarterlyRevenueMax;

  const pace =
    projected >= targetHigh
      ? "ahead"
      : projected >= targetLow
      ? "on-track"
      : "behind";

  const paceConfig = {
    ahead: {
      label: "Ahead of Pace",
      color: "text-emerald-400",
      bg: "bg-emerald-500/10",
      border: "border-emerald-500/20",
      barColor: "bg-emerald-500",
    },
    "on-track": {
      label: "On Track",
      color: "text-emerald-400",
      bg: "bg-emerald-500/10",
      border: "border-emerald-500/20",
      barColor: "bg-emerald-500",
    },
    behind: {
      label: "Behind Pace",
      color: "text-red-400",
      bg: "bg-red-500/10",
      border: "border-red-500/20",
      barColor: "bg-red-500",
    },
  };
  const pc = paceConfig[pace];

  const barMax = targetHigh;
  const currentPct = Math.min(100, (current / barMax) * 100);
  const projectedPct = Math.min(100, (projected / barMax) * 100);
  const targetLowPct = (targetLow / barMax) * 100;

  const qoqPct = q1Actual > 0 ? (((projected - q1Actual) / q1Actual) * 100).toFixed(1) : null;
  const qoqUp = qoqPct !== null && Number(qoqPct) >= 0;

  const daysElapsed = daysInQ2 - daysRemainingInQ2;
  const q2NotStarted = daysElapsed <= 0;

  return (
    <ModuleCard title="Q2 Progress — Apr · May · Jun">
      <div className="space-y-5">
        {/* ── Big pace callout ── */}
        <div className={`rounded-lg border px-4 py-3 flex items-center justify-between ${pc.bg} ${pc.border}`}>
          <div>
            <div className={`text-[22px] font-bold leading-none ${pc.color}`}>{pc.label}</div>
            <div className="text-[11px] text-slate-500 mt-1">
              Projecting{" "}
              <span className="text-slate-300 font-medium tabular-nums">{formatCurrency(projected)}</span>
              {" "}by end of Q2 · target {formatCurrency(targetLow)}–{formatCurrency(targetHigh)}
            </div>
          </div>
          <div className="text-right flex-shrink-0 ml-4">
            <div className="text-[11px] text-slate-500 uppercase tracking-[0.06em]">Days Left in Q2</div>
            <div className="text-[22px] font-semibold tabular-nums text-slate-200 leading-none mt-0.5">
              {daysRemainingInQ2}
            </div>
            <div className="text-[11px] text-slate-600 mt-0.5 tabular-nums">
              {formatCurrency(pacePerDay)}/day pace
            </div>
          </div>
        </div>

        {/* ── Q2 progress bar ── */}
        <div>
          <div className="flex items-center justify-between mb-1.5">
            <span className="text-[11px] text-slate-500 uppercase tracking-[0.06em]">Q2 Revenue vs Target</span>
            <span className="text-[11px] text-slate-400 tabular-nums">
              {formatCurrency(current)} earned · {formatCurrency(targetLow)}–{formatCurrency(targetHigh)} target
            </span>
          </div>
          <div className="w-full bg-[#1E293B] rounded-full h-4 relative overflow-hidden">
            {/* target zone highlight */}
            <div
              className="absolute top-0 h-4 bg-emerald-500 opacity-10 rounded-full"
              style={{ left: `${targetLowPct}%`, width: `${100 - targetLowPct}%` }}
            />
            {/* actual fill */}
            {currentPct > 0 && (
              <div
                className={`absolute top-0 left-0 h-4 rounded-full opacity-80 ${pc.barColor}`}
                style={{ width: `${currentPct}%` }}
              />
            )}
            {/* projected marker */}
            <div
              className="absolute top-0 bottom-0 w-0.5 bg-slate-400 opacity-60"
              style={{ left: `${projectedPct}%` }}
            />
          </div>
          <div className="flex items-center justify-between mt-1.5">
            <span className="text-[11px] text-slate-600">
              {q2NotStarted
                ? "Q2 starts Apr 1 — bar shows projected trajectory"
                : `${Math.round(currentPct)}% of min target`}
            </span>
            <span className="text-[11px] text-slate-500 tabular-nums">
              ◆ projected {formatCurrency(projected)}
            </span>
          </div>
        </div>

        {/* ── Month-by-month breakdown ── */}
        <div>
          <div className="text-[11px] text-slate-500 uppercase tracking-[0.06em] mb-3">Monthly Breakdown</div>
          <div className="space-y-3">
            {months.map((m) => (
              <MonthBar key={m.name} month={m} />
            ))}
          </div>
        </div>

        {/* ── Q1 vs Q2 comparison ── */}
        <div className="grid grid-cols-2 gap-4 border-t border-[#1E293B] pt-4">
          <div className="bg-[#0f172a] rounded-lg px-4 py-3 border border-[#1E293B]">
            <div className="text-[11px] text-slate-500 uppercase tracking-[0.06em] mb-1">Q1 Actual</div>
            <div className="text-[22px] font-semibold tabular-nums text-slate-200 leading-none">
              {formatCurrency(q1Actual)}
            </div>
            <div className="text-[11px] text-slate-600 mt-1">Jan + Feb + Mar</div>
          </div>
          <div className={`rounded-lg px-4 py-3 border ${pc.bg} ${pc.border}`}>
            <div className="text-[11px] text-slate-500 uppercase tracking-[0.06em] mb-1">Q2 Projected</div>
            <div className={`text-[22px] font-semibold tabular-nums leading-none ${pc.color}`}>
              {formatCurrency(projected)}
            </div>
            <div className="text-[11px] text-slate-600 mt-1">
              {qoqPct !== null && (
                <span className={qoqUp ? "text-emerald-500" : "text-red-500"}>
                  {qoqUp ? "+" : ""}{qoqPct}% QoQ
                </span>
              )}
              {" "}vs Q1
            </div>
          </div>
        </div>
      </div>
    </ModuleCard>
  );
}
