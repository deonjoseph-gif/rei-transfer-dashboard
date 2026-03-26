import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
  Line,
  ComposedChart,
} from "recharts";
import ModuleCard from "../ModuleCard";
import KpiCard from "../KpiCard";
import { teamMembers, weeklyResponseTrend } from "../../data/csData";

export default function ResponseTimeTracker() {
  const avgResponse = Math.round(
    teamMembers.reduce((s, m) => s + m.avgResponseSeconds, 0) / teamMembers.length
  );
  const avgPctWithin30 = Math.round(
    teamMembers.reduce((s, m) => s + m.pctWithin30s, 0) / teamMembers.length
  );

  return (
    <ModuleCard title="Response Time Tracker">
      {/* KPI Row */}
      <div className="grid grid-cols-2 gap-4 mb-5">
        <div className="bg-slate-900/50 rounded-lg p-3">
          <KpiCard
            label="Avg Response Time"
            value={`${avgResponse}s`}
            subtitle="Target: 30s"
            status={avgResponse <= 30 ? "good" : "bad"}
          />
        </div>
        <div className="bg-slate-900/50 rounded-lg p-3">
          <KpiCard
            label="Within 30s"
            value={`${avgPctWithin30}%`}
            subtitle="Office hours"
            status={avgPctWithin30 >= 85 ? "good" : avgPctWithin30 >= 70 ? "warning" : "bad"}
          />
        </div>
      </div>

      {/* Weekly Trend Chart */}
      <div className="mb-5">
        <h4 className="text-xs text-slate-400 uppercase tracking-wide mb-3">
          Weekly Trend
        </h4>
        <ResponsiveContainer width="100%" height={160}>
          <ComposedChart data={weeklyResponseTrend}>
            <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
            <XAxis
              dataKey="week"
              tick={{ fill: "#94a3b8", fontSize: 10 }}
              axisLine={false}
              tickLine={false}
            />
            <YAxis
              yAxisId="seconds"
              tick={{ fill: "#94a3b8", fontSize: 10 }}
              axisLine={false}
              tickLine={false}
              domain={[15, 35]}
              label={{ value: "Seconds", angle: -90, position: "insideLeft", fill: "#64748b", fontSize: 10 }}
            />
            <YAxis
              yAxisId="pct"
              orientation="right"
              tick={{ fill: "#94a3b8", fontSize: 10 }}
              axisLine={false}
              tickLine={false}
              domain={[70, 100]}
              label={{ value: "%", angle: 90, position: "insideRight", fill: "#64748b", fontSize: 10 }}
            />
            <Tooltip
              contentStyle={{
                background: "#1e293b",
                border: "1px solid #334155",
                borderRadius: 6,
                color: "#e2e8f0",
                fontSize: 12,
              }}
              formatter={(value, name) => {
                if (name === "avgSeconds") return [`${value}s`, "Avg Response"];
                return [`${value}%`, "Within 30s"];
              }}
            />
            <Area
              yAxisId="seconds"
              type="monotone"
              dataKey="avgSeconds"
              stroke="#60a5fa"
              fill="#60a5fa"
              fillOpacity={0.15}
              strokeWidth={2}
            />
            <Line
              yAxisId="pct"
              type="monotone"
              dataKey="pctWithin30s"
              stroke="#34d399"
              strokeWidth={2}
              dot={{ fill: "#34d399", r: 3 }}
            />
          </ComposedChart>
        </ResponsiveContainer>
      </div>

      {/* Team Member Breakdown */}
      <div>
        <h4 className="text-xs text-slate-400 uppercase tracking-wide mb-3">
          Team Breakdown
        </h4>
        <div className="space-y-2">
          {teamMembers.map((member) => (
            <div
              key={member.id}
              className="flex items-center justify-between bg-slate-900/50 rounded-lg px-3 py-2"
            >
              <div className="flex-1">
                <span className="text-xs font-medium text-white">{member.name}</span>
                <span className="text-[10px] text-slate-500 ml-2">{member.role}</span>
              </div>
              <div className="flex items-center gap-4">
                <span
                  className={`text-xs font-bold ${
                    member.avgResponseSeconds <= 30 ? "text-emerald-400" : "text-red-400"
                  }`}
                >
                  {member.avgResponseSeconds}s
                </span>
                <span
                  className={`text-xs font-bold min-w-[40px] text-right ${
                    member.pctWithin30s >= 85
                      ? "text-emerald-400"
                      : member.pctWithin30s >= 70
                        ? "text-amber-400"
                        : "text-red-400"
                  }`}
                >
                  {member.pctWithin30s}%
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </ModuleCard>
  );
}
