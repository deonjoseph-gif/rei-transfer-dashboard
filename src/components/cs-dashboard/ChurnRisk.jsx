import ModuleCard from "../ModuleCard";
import KpiCard from "../KpiCard";
import { getChurnRiskClients, getChurnRiskReasons, daysBetween } from "../../data/csData";

const REASON_STYLES = {
  "Near Churn Timeline": "bg-amber-900/50 text-amber-400 border-amber-700",
  "Declining Engagement": "bg-amber-900/50 text-amber-400 border-amber-700",
  "Ticket >48h": "bg-red-900/50 text-red-400 border-red-700",
  "Red >7 Days": "bg-red-900/50 text-red-400 border-red-700",
};

const STATUS_DOT = {
  green: "bg-emerald-400",
  yellow: "bg-amber-400",
  red: "bg-red-400",
};

export default function ChurnRisk() {
  const atRiskClients = getChurnRiskClients();

  return (
    <ModuleCard title="Churn Risk">
      {/* KPI */}
      <div className="mb-5">
        <KpiCard
          label="Clients At Risk"
          value={atRiskClients.length}
          subtitle="Matching one or more risk criteria"
          status={atRiskClients.length <= 3 ? "warning" : "bad"}
        />
      </div>

      {/* Risk Client List */}
      <div className="space-y-2 max-h-[420px] overflow-y-auto pr-1">
        {atRiskClients.map((client) => {
          const reasons = getChurnRiskReasons(client);
          const daysSinceContact = daysBetween(client.lastContactDate);
          const daysAsCustomer = daysBetween(client.startDate);

          return (
            <div
              key={client.id}
              className="bg-slate-900/50 rounded-lg p-3 border border-slate-700/50"
            >
              {/* Name + Status */}
              <div className="flex items-center gap-2 mb-2">
                <span className={`w-2 h-2 rounded-full shrink-0 ${STATUS_DOT[client.status]}`} />
                <span className="text-sm font-medium text-white">{client.name}</span>
              </div>

              {/* Risk Reason Pills */}
              <div className="flex flex-wrap gap-1 mb-2">
                {reasons.map((reason) => (
                  <span
                    key={reason}
                    className={`text-[10px] font-medium px-2 py-0.5 rounded border ${
                      REASON_STYLES[reason] || "bg-slate-700 text-slate-300 border-slate-600"
                    }`}
                  >
                    {reason}
                  </span>
                ))}
              </div>

              {/* Meta */}
              <div className="flex items-center justify-between text-[11px] text-slate-500">
                <span>Customer for {daysAsCustomer}d</span>
                <span>Last contact: {daysSinceContact}d ago</span>
              </div>
              <div className="text-[11px] text-slate-500 mt-0.5">
                {client.assignedTo}
              </div>
            </div>
          );
        })}
      </div>
    </ModuleCard>
  );
}
