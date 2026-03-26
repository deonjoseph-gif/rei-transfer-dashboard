import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
} from "recharts";
import ModuleCard from "../ModuleCard";
import KpiCard from "../KpiCard";
import { formatCurrency, formatPercent, formatNumber } from "../../utils/formatters";

export default function PipelineModule({ data }) {
  const {
    activeLeads,
    bookedCalls,
    dealsClosed,
    conversionRate,
    costPerDeal,
    costPerAcquisition,
    funnel,
  } = data;

  return (
    <ModuleCard title="Sales Pipeline">
      {/* Top KPIs */}
      <div className="grid grid-cols-3 gap-4 mb-5">
        <KpiCard label="Active Leads" value={formatNumber(activeLeads)} status="neutral" />
        <KpiCard label="Booked Calls" value={formatNumber(bookedCalls)} status="neutral" />
        <KpiCard label="Deals Closed" value={formatNumber(dealsClosed)} status="good" />
      </div>

      {/* Funnel Chart */}
      <div className="mb-5">
        <div className="text-xs text-slate-400 uppercase tracking-wide mb-2">
          Conversion Funnel
        </div>
        <ResponsiveContainer width="100%" height={100}>
          <BarChart data={funnel} layout="vertical">
            <CartesianGrid strokeDasharray="3 3" stroke="#334155" horizontal={false} />
            <XAxis type="number" hide />
            <YAxis
              type="category"
              dataKey="stage"
              width={60}
              tick={{ fill: "#94a3b8", fontSize: 11 }}
              axisLine={false}
              tickLine={false}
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
            <Bar dataKey="count" fill="#60a5fa" radius={[0, 4, 4, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* Bottom KPIs */}
      <div className="grid grid-cols-3 gap-4 pt-4 border-t border-slate-700">
        <KpiCard
          label="Conversion Rate"
          value={formatPercent(conversionRate)}
          subtitle="Booked to Closed"
          status={conversionRate >= 30 ? "good" : "warning"}
        />
        <KpiCard
          label="Cost / Deal"
          value={formatCurrency(costPerDeal)}
          status="neutral"
        />
        <KpiCard
          label="CPA"
          value={formatCurrency(costPerAcquisition)}
          subtitle="Cost per Acquisition"
          status="neutral"
        />
      </div>
    </ModuleCard>
  );
}
