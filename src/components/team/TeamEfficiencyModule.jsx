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
import { formatPercent } from "../../utils/formatters";

export default function TeamEfficiencyModule({ data }) {
  const {
    ticketsOpen,
    ticketsResolvedThisWeek,
    avgResolutionHours,
    messagesWithin30Seconds,
  } = data;

  const ticketData = [
    { name: "Open", value: ticketsOpen },
    { name: "Resolved (Week)", value: ticketsResolvedThisWeek },
  ];

  const ticketColors = ["#f59e0b", "#34d399"];

  return (
    <ModuleCard title="Team Efficiency" className="lg:col-span-2">
      <div className="grid grid-cols-5 gap-6 items-center">
        {/* KPIs */}
        <KpiCard
          label="Tickets Open"
          value={ticketsOpen}
          status={ticketsOpen <= 15 ? "good" : ticketsOpen <= 25 ? "warning" : "bad"}
        />
        <KpiCard
          label="Resolved This Week"
          value={ticketsResolvedThisWeek}
          status="good"
        />
        <KpiCard
          label="Avg Resolution"
          value={`${avgResolutionHours}h`}
          subtitle="Per ticket"
          status={avgResolutionHours <= 6 ? "good" : avgResolutionHours <= 12 ? "warning" : "bad"}
        />
        <KpiCard
          label="< 30s Response"
          value={formatPercent(messagesWithin30Seconds)}
          subtitle="Client messages"
          status={messagesWithin30Seconds >= 85 ? "good" : messagesWithin30Seconds >= 70 ? "warning" : "bad"}
        />

        {/* Mini bar chart */}
        <div>
          <ResponsiveContainer width="100%" height={80}>
            <BarChart data={ticketData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
              <XAxis
                dataKey="name"
                tick={{ fill: "#94a3b8", fontSize: 10 }}
                axisLine={false}
                tickLine={false}
              />
              <YAxis hide />
              <Tooltip
                contentStyle={{
                  background: "#1e293b",
                  border: "1px solid #334155",
                  borderRadius: 6,
                  color: "#e2e8f0",
                  fontSize: 12,
                }}
              />
              <Bar dataKey="value" radius={[4, 4, 0, 0]}>
                {ticketData.map((_, idx) => (
                  <Cell key={idx} fill={ticketColors[idx]} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </ModuleCard>
  );
}
