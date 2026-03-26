import ModuleCard from "../../../components/ModuleCard";
import { useKPIConfig } from "../../../config/kpiConfig";

export default function ClientHealthSummary({ data, onNavigate }) {
  const cfg = useKPIConfig();
  const { totalActive, health, inOnboarding, avgOnboardingDays, trailingChurnRate, churnRiskCount } = data;
  const onboardingTarget  = cfg.onboardingTimeDays;
  const churnWarning      = cfg.churnRateWarning;
  const churnCritical     = cfg.churnRateCritical;
  const total = health.green + health.yellow + health.red;
  const greenPct = Math.round((health.green / total) * 100);
  const yellowPct = Math.round((health.yellow / total) * 100);
  const redPct = Math.round((health.red / total) * 100);
  const onboardingOver = avgOnboardingDays > onboardingTarget;

  return (
    <ModuleCard title="Client Health" onNavigate={onNavigate} navigateLabel="Client Success">
      <div className="flex items-start justify-between mb-4">
        <div>
          <div className="text-[36px] font-semibold tabular-nums text-slate-100 leading-none">{totalActive}</div>
          <div className="text-[11px] text-slate-500 mt-1.5">Active Clients</div>
        </div>
        <div className="flex flex-col gap-1 items-end">
          {[
            { count: health.green, label: "Healthy", cls: "text-emerald-500 bg-emerald-500/8 border-emerald-500/15" },
            { count: health.yellow, label: "At Risk", cls: "text-amber-500 bg-amber-500/8 border-amber-500/15" },
            { count: health.red, label: "Critical", cls: "text-red-500 bg-red-500/8 border-red-500/15" },
          ].map((b) => (
            <span key={b.label} className={`inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full text-[11px] font-medium border ${b.cls}`}>
              <span className="w-1.5 h-1.5 rounded-full bg-current opacity-70" />
              <span className="tabular-nums">{b.count}</span> {b.label}
            </span>
          ))}
        </div>
      </div>

      <div className="mb-4">
        <div className="text-[11px] text-slate-500 uppercase tracking-[0.06em] mb-2">7-Day Lead Health</div>
        <div className="flex rounded-full overflow-hidden h-2">
          <div className="bg-emerald-500/70" style={{ width: `${greenPct}%` }} />
          <div className="bg-amber-500/70" style={{ width: `${yellowPct}%` }} />
          <div className="bg-red-500/70" style={{ width: `${redPct}%` }} />
        </div>
        <div className="flex justify-between text-[11px] text-slate-600 mt-1 tabular-nums">
          <span>{greenPct}%</span>
          <span>{yellowPct}%</span>
          <span>{redPct}%</span>
        </div>
      </div>

      <div className={`px-3 py-2.5 rounded border ${onboardingOver ? "border-amber-500/15 bg-amber-500/5" : "border-emerald-500/15 bg-emerald-500/5"}`}>
        <div className="flex items-center justify-between">
          <div>
            <div className="text-[11px] text-slate-500 uppercase tracking-[0.06em]">Onboarding</div>
            <div className="text-[11px] text-slate-600 mt-0.5">{inOnboarding} clients · avg {avgOnboardingDays}d</div>
          </div>
          <div className="text-right">
            <div className={`text-lg font-semibold tabular-nums ${onboardingOver ? "text-amber-500" : "text-emerald-500"}`}>{avgOnboardingDays}d</div>
            <div className="text-[11px] text-slate-600">target {onboardingTarget}d</div>
          </div>
        </div>
        {onboardingOver && (
          <div className="text-[11px] text-amber-500/80 mt-1.5">+{(avgOnboardingDays - onboardingTarget).toFixed(1)}d over — delays time-to-ads</div>
        )}
      </div>

      <div className="grid grid-cols-2 gap-3 mt-4 border-t border-[#1E293B] pt-4">
        <div className="rounded border border-[#1E293B] bg-[#0F172A] p-3">
          <div className="text-[11px] text-slate-500 mb-1">Monthly Churn</div>
          <div className={`text-lg font-semibold tabular-nums ${trailingChurnRate < churnWarning ? "text-emerald-500" : trailingChurnRate <= churnCritical ? "text-amber-500" : "text-red-500"}`}>{trailingChurnRate}%</div>
          <div className="text-[11px] text-slate-600">trailing 30d</div>
        </div>
        <div className="rounded border border-[#1E293B] bg-[#0F172A] p-3">
          <div className="text-[11px] text-slate-500 mb-1">Churn Window</div>
          <div className="text-lg font-semibold tabular-nums text-amber-500">{churnRiskCount}</div>
          <div className="text-[11px] text-slate-600">at 2–3 mo. mark</div>
        </div>
      </div>
    </ModuleCard>
  );
}
