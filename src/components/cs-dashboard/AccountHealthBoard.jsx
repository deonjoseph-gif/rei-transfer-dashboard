import { useState } from "react";
import ModuleCard from "../ModuleCard";
import { clients, getSortedClients, getHealthCounts, daysBetween } from "../../data/csData";

const STATUS_CONFIG = {
  all: { label: "All", color: "bg-slate-700 text-slate-200 border-slate-600" },
  green: { label: "Healthy", color: "bg-emerald-900/50 text-emerald-400 border-emerald-700" },
  yellow: { label: "At Risk", color: "bg-amber-900/50 text-amber-400 border-amber-700" },
  red: { label: "Critical", color: "bg-red-900/50 text-red-400 border-red-700" },
};

const STAGE_COLORS = {
  onboarding: "bg-blue-900/50 text-blue-400",
  active: "bg-emerald-900/50 text-emerald-400",
  "at-risk": "bg-amber-900/50 text-amber-400",
};

const STATUS_DOT = {
  green: "bg-emerald-400",
  yellow: "bg-amber-400",
  red: "bg-red-400",
};

function getDaysColor(days) {
  if (days <= 3) return "text-slate-300";
  if (days <= 6) return "text-amber-400";
  return "text-red-400";
}

export default function AccountHealthBoard() {
  const [filter, setFilter] = useState("all");
  const counts = getHealthCounts();
  const sorted = getSortedClients(filter);

  const filterButtons = [
    { key: "all", count: clients.length },
    { key: "green", count: counts.green },
    { key: "yellow", count: counts.yellow },
    { key: "red", count: counts.red },
  ];

  return (
    <ModuleCard title="Account Health Board" className="lg:col-span-2">
      {/* Filter Bar */}
      <div className="flex flex-wrap gap-2 mb-5">
        {filterButtons.map(({ key, count }) => (
          <button
            key={key}
            onClick={() => setFilter(key)}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium border transition-all ${
              filter === key
                ? STATUS_CONFIG[key].color + " ring-1 ring-white/20"
                : "bg-slate-800 text-slate-400 border-slate-600 hover:border-slate-500"
            }`}
          >
            {key !== "all" && (
              <span className={`w-1.5 h-1.5 rounded-full ${STATUS_DOT[key]}`} />
            )}
            <span className="font-bold">{count}</span>
            {STATUS_CONFIG[key].label}
          </button>
        ))}
      </div>

      {/* Client Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-3">
        {sorted.map((client) => {
          const daysSinceContact = daysBetween(client.lastContactDate);
          return (
            <div
              key={client.id}
              className="bg-slate-900/50 rounded-lg p-3.5 border border-slate-700/50 hover:border-slate-600 transition-colors"
            >
              {/* Header: Name + Status Dot */}
              <div className="flex items-start justify-between mb-2">
                <h4 className="text-sm font-medium text-white leading-tight pr-2">
                  {client.name}
                </h4>
                <span
                  className={`w-2.5 h-2.5 rounded-full shrink-0 mt-0.5 ${STATUS_DOT[client.status]}`}
                />
              </div>

              {/* Days Since Contact */}
              <div className="flex items-center gap-1.5 mb-2">
                <span className="text-xs text-slate-500">Last contact:</span>
                <span className={`text-xs font-medium ${getDaysColor(daysSinceContact)}`}>
                  {daysSinceContact === 0 ? "Today" : `${daysSinceContact}d ago`}
                </span>
              </div>

              {/* Stage + Team Member */}
              <div className="flex items-center justify-between">
                <span
                  className={`text-[10px] font-medium uppercase tracking-wider px-2 py-0.5 rounded ${
                    STAGE_COLORS[client.lifecycleStage] || "bg-slate-700 text-slate-300"
                  }`}
                >
                  {client.lifecycleStage}
                </span>
                <span className="text-[11px] text-slate-500 truncate ml-2">
                  {client.assignedTo}
                </span>
              </div>
            </div>
          );
        })}
      </div>
    </ModuleCard>
  );
}
