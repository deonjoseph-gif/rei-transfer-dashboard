import ModuleCard from "../ModuleCard";
import KpiCard from "../KpiCard";
import { getOnboardingClients, getAvgOnboardingDays, daysBetween } from "../../data/csData";

const STAGES = ["kickoff", "setup", "training", "go-live"];
const STAGE_LABELS = {
  kickoff: "Kickoff",
  setup: "Setup",
  training: "Training",
  "go-live": "Go-Live",
};

export default function OnboardingPipeline() {
  const onboardingClients = getOnboardingClients();
  const avgDays = getAvgOnboardingDays();

  const clientsByStage = {};
  STAGES.forEach((s) => { clientsByStage[s] = []; });
  onboardingClients.forEach((c) => {
    const stage = c.onboarding.currentStage;
    if (clientsByStage[stage]) clientsByStage[stage].push(c);
  });

  return (
    <ModuleCard title="Onboarding Pipeline" className="lg:col-span-2">
      {/* KPIs */}
      <div className="flex gap-8 mb-5">
        <KpiCard
          label="Currently Onboarding"
          value={onboardingClients.length}
          status="neutral"
        />
        <KpiCard
          label="Avg Onboarding Time"
          value={`${avgDays} days`}
          subtitle="Target: 4 days"
          status={avgDays <= 4 ? "good" : "bad"}
        />
      </div>

      {/* Kanban Columns */}
      <div className="grid grid-cols-4 gap-3">
        {STAGES.map((stage) => {
          const stageClients = clientsByStage[stage];
          return (
            <div key={stage} className="flex flex-col">
              {/* Column Header */}
              <div className="flex items-center justify-between px-3 py-2 bg-slate-700/50 rounded-t-lg border-b border-slate-600">
                <span className="text-xs font-semibold text-slate-300 uppercase tracking-wider">
                  {STAGE_LABELS[stage]}
                </span>
                <span className="text-xs font-bold text-slate-400 bg-slate-800 px-1.5 py-0.5 rounded">
                  {stageClients.length}
                </span>
              </div>

              {/* Column Body */}
              <div className="bg-slate-900/30 rounded-b-lg p-2 min-h-[120px] flex flex-col gap-2">
                {stageClients.length === 0 && (
                  <div className="text-xs text-slate-600 text-center py-6">
                    No clients
                  </div>
                )}
                {stageClients.map((client) => {
                  const isOverdue = client.onboarding.totalDaysInOnboarding > 4;
                  const daysInStage = daysBetween(client.onboarding.stageEnteredDate);
                  return (
                    <div
                      key={client.id}
                      className={`bg-slate-800 rounded-md p-2.5 border transition-colors ${
                        isOverdue
                          ? "border-l-2 border-l-red-500 border-t-slate-700/50 border-r-slate-700/50 border-b-slate-700/50"
                          : "border-slate-700/50"
                      }`}
                    >
                      <div className="flex items-start justify-between mb-1.5">
                        <span className="text-xs font-medium text-white leading-tight">
                          {client.name}
                        </span>
                        {isOverdue && (
                          <span className="text-[9px] font-bold uppercase bg-red-900/60 text-red-400 px-1.5 py-0.5 rounded shrink-0 ml-1">
                            Overdue
                          </span>
                        )}
                      </div>
                      <div className="flex items-center justify-between text-[11px]">
                        <span className="text-slate-500">
                          Stage: {daysInStage}d
                        </span>
                        <span className={`font-medium ${isOverdue ? "text-red-400" : "text-slate-400"}`}>
                          Total: {client.onboarding.totalDaysInOnboarding}d
                        </span>
                      </div>
                      <div className="text-[10px] text-slate-500 mt-1">
                        {client.assignedTo}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>
    </ModuleCard>
  );
}
