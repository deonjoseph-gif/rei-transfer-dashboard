import ModuleCard from "../ModuleCard";
import KpiCard from "../KpiCard";
import StatusBadge from "../StatusBadge";
import { formatPercent } from "../../utils/formatters";

export default function ClientSuccessModule({ data }) {
  const {
    totalActive,
    health,
    avgOnboardingDays,
    onboardingTarget,
    avgResponseSeconds,
    responseTarget,
    churnRate,
    avgChurnTimelineDays,
  } = data;

  return (
    <ModuleCard title="Client Success">
      {/* Active Clients + Health */}
      <div className="flex items-center justify-between mb-5">
        <div>
          <span className="text-xs text-slate-400 uppercase tracking-wide block mb-1">
            Active Clients
          </span>
          <span className="text-3xl font-bold text-white">{totalActive}</span>
        </div>
        <div className="flex gap-2">
          <StatusBadge status="green" label="Healthy" count={health.green} />
          <StatusBadge status="yellow" label="At Risk" count={health.yellow} />
          <StatusBadge status="red" label="Critical" count={health.red} />
        </div>
      </div>

      {/* Onboarding + Response Time */}
      <div className="grid grid-cols-2 gap-4 mb-5">
        <div className="bg-slate-900/50 rounded-lg p-3">
          <KpiCard
            label="Avg Onboarding"
            value={`${avgOnboardingDays} days`}
            subtitle={`Target: ${onboardingTarget} days`}
            status={avgOnboardingDays <= onboardingTarget ? "good" : "bad"}
          />
        </div>
        <div className="bg-slate-900/50 rounded-lg p-3">
          <KpiCard
            label="Avg Response Time"
            value={`${avgResponseSeconds}s`}
            subtitle={`Target: ${responseTarget}s`}
            status={avgResponseSeconds <= responseTarget ? "good" : "bad"}
          />
        </div>
      </div>

      {/* Churn */}
      <div className="grid grid-cols-2 gap-4 pt-4 border-t border-slate-700">
        <KpiCard
          label="Churn Rate"
          value={formatPercent(churnRate)}
          subtitle="Monthly"
          status={churnRate <= 5 ? "good" : churnRate <= 8 ? "warning" : "bad"}
        />
        <KpiCard
          label="Avg Churn Timeline"
          value={`${avgChurnTimelineDays} days`}
          subtitle="Time before client churns"
          status="neutral"
        />
      </div>
    </ModuleCard>
  );
}
