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
import { formatCurrency, formatNumber } from "../../utils/formatters";

export default function MarketingModule({ data }) {
  const { totalSpend, channels, youtube } = data;
  const totalLeads = channels.reduce((sum, c) => sum + c.leads, 0);
  const blendedCPL = Math.round(totalSpend / totalLeads);

  return (
    <ModuleCard title="Marketing">
      {/* Top KPIs */}
      <div className="grid grid-cols-3 gap-4 mb-4">
        <KpiCard label="Total Spend" value={formatCurrency(totalSpend)} status="neutral" />
        <KpiCard label="Total Leads" value={formatNumber(totalLeads)} status="neutral" />
        <KpiCard label="Blended CPL" value={formatCurrency(blendedCPL)} status="neutral" />
      </div>

      {/* Channel Breakdown Table */}
      <div className="mb-4">
        <table className="w-full text-sm">
          <thead>
            <tr className="text-xs text-slate-400 uppercase tracking-wide border-b border-slate-700">
              <th className="text-left py-2 font-medium">Channel</th>
              <th className="text-right py-2 font-medium">Spend</th>
              <th className="text-right py-2 font-medium">Leads</th>
              <th className="text-right py-2 font-medium">CPL</th>
            </tr>
          </thead>
          <tbody>
            {channels.map((ch) => (
              <tr key={ch.name} className="border-b border-slate-700/50">
                <td className="py-2 text-slate-200">{ch.name}</td>
                <td className="py-2 text-right text-slate-300">
                  {formatCurrency(ch.spend)}
                </td>
                <td className="py-2 text-right text-slate-300">{ch.leads}</td>
                <td className="py-2 text-right">
                  <span
                    className={
                      ch.cpl <= 170
                        ? "text-emerald-400"
                        : ch.cpl <= 200
                        ? "text-amber-400"
                        : "text-red-400"
                    }
                  >
                    {formatCurrency(ch.cpl)}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Leads by Channel Chart */}
      <div className="mb-4">
        <div className="text-xs text-slate-400 uppercase tracking-wide mb-2">
          Leads by Channel
        </div>
        <ResponsiveContainer width="100%" height={100}>
          <BarChart data={channels}>
            <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
            <XAxis
              dataKey="name"
              tick={{ fill: "#94a3b8", fontSize: 11 }}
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
            <Bar dataKey="leads" fill="#a78bfa" radius={[4, 4, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* YouTube Performance */}
      <div className="pt-4 border-t border-slate-700">
        <div className="text-xs text-slate-400 uppercase tracking-wide mb-3">
          YouTube Performance
        </div>
        <div className="grid grid-cols-3 gap-4">
          <KpiCard
            label="Subscribers"
            value={formatNumber(youtube.subscribers)}
            status="neutral"
          />
          <KpiCard
            label="Views (Month)"
            value={formatNumber(youtube.viewsThisMonth)}
            status="neutral"
          />
          <KpiCard
            label="Leads Attributed"
            value={youtube.leadsAttributed}
            status="good"
          />
        </div>
      </div>
    </ModuleCard>
  );
}
