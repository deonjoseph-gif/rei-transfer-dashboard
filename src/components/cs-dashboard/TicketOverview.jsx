import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
  Cell,
} from "recharts";
import ModuleCard from "../ModuleCard";
import KpiCard from "../KpiCard";
import { getTicketStats, getTeamWorkload } from "../../data/csData";

const CATEGORY_COLORS = {
  technical: "#60a5fa",
  billing: "#f59e0b",
  onboarding: "#a78bfa",
  "feature-request": "#34d399",
  general: "#94a3b8",
};

const CATEGORY_LABELS = {
  technical: "Technical",
  billing: "Billing",
  onboarding: "Onboarding",
  "feature-request": "Feature Request",
  general: "General",
};

export default function TicketOverview() {
  const stats = getTicketStats();
  const workload = getTeamWorkload();

  const categoryData = stats.byCategory.map((c) => ({
    name: CATEGORY_LABELS[c.name] || c.name,
    count: c.count,
    color: CATEGORY_COLORS[c.name] || "#94a3b8",
  }));

  return (
    <ModuleCard title="Ticket Overview" className="lg:col-span-2">
      {/* KPI Row */}
      <div className="grid grid-cols-3 gap-4 mb-6">
        <div className="bg-slate-900/50 rounded-lg p-3">
          <KpiCard
            label="Open Tickets"
            value={stats.open}
            status={stats.open <= 10 ? "good" : stats.open <= 15 ? "warning" : "bad"}
          />
        </div>
        <div className="bg-slate-900/50 rounded-lg p-3">
          <KpiCard
            label="Avg Resolution"
            value={`${stats.avgResolutionHours}h`}
            subtitle="Per ticket"
            status={stats.avgResolutionHours <= 6 ? "good" : stats.avgResolutionHours <= 12 ? "warning" : "bad"}
          />
        </div>
        <div className="bg-slate-900/50 rounded-lg p-3">
          <KpiCard
            label="Resolved"
            value={stats.resolved}
            subtitle="All time"
            status="good"
          />
        </div>
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Tickets by Category */}
        <div>
          <h4 className="text-xs text-slate-400 uppercase tracking-wide mb-3">
            By Category
          </h4>
          <ResponsiveContainer width="100%" height={180}>
            <BarChart data={categoryData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
              <XAxis
                dataKey="name"
                tick={{ fill: "#94a3b8", fontSize: 10 }}
                axisLine={false}
                tickLine={false}
                interval={0}
                angle={-20}
                textAnchor="end"
                height={40}
              />
              <YAxis
                tick={{ fill: "#94a3b8", fontSize: 10 }}
                axisLine={false}
                tickLine={false}
                allowDecimals={false}
              />
              <Tooltip
                contentStyle={{
                  background: "#1e293b",
                  border: "1px solid #334155",
                  borderRadius: 6,
                  color: "#e2e8f0",
                  fontSize: 12,
                }}
              />
              <Bar dataKey="count" radius={[4, 4, 0, 0]}>
                {categoryData.map((entry, idx) => (
                  <Cell key={idx} fill={entry.color} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Team Workload */}
        <div>
          <h4 className="text-xs text-slate-400 uppercase tracking-wide mb-3">
            Team Workload (Open Tickets)
          </h4>
          <ResponsiveContainer width="100%" height={180}>
            <BarChart data={workload} layout="vertical">
              <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
              <XAxis
                type="number"
                tick={{ fill: "#94a3b8", fontSize: 10 }}
                axisLine={false}
                tickLine={false}
                allowDecimals={false}
              />
              <YAxis
                type="category"
                dataKey="name"
                tick={{ fill: "#94a3b8", fontSize: 10 }}
                axisLine={false}
                tickLine={false}
                width={100}
              />
              <Tooltip
                contentStyle={{
                  background: "#1e293b",
                  border: "1px solid #334155",
                  borderRadius: 6,
                  color: "#e2e8f0",
                  fontSize: 12,
                }}
              />
              <Bar dataKey="tickets" fill="#f59e0b" radius={[0, 4, 4, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </ModuleCard>
  );
}
