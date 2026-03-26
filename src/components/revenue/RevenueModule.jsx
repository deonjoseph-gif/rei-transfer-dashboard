import {
  BarChart,
  Bar,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
} from "recharts";
import ModuleCard from "../ModuleCard";
import KpiCard from "../KpiCard";
import { formatCurrency, formatCurrencyFull, formatPercent } from "../../utils/formatters";

export default function RevenueModule({ data }) {
  const { currentMonth, target, previousMonth, byStream, trailing3Months, cashFlow } = data;
  const pctOfTarget = ((currentMonth / target) * 100).toFixed(0);
  const momChange = (((currentMonth - previousMonth) / previousMonth) * 100).toFixed(1);

  return (
    <ModuleCard title="Revenue">
      {/* Main KPI: Current vs Target */}
      <div className="mb-5">
        <div className="flex items-end justify-between mb-2">
          <div>
            <span className="text-3xl font-bold text-white">
              {formatCurrency(currentMonth)}
            </span>
            <span className="text-slate-400 ml-2">
              / {formatCurrency(target)} target
            </span>
          </div>
          <span className={`text-sm font-medium ${Number(momChange) >= 0 ? "text-emerald-400" : "text-red-400"}`}>
            {Number(momChange) >= 0 ? "+" : ""}{momChange}% MoM
          </span>
        </div>
        {/* Progress bar */}
        <div className="w-full bg-slate-700 rounded-full h-2.5">
          <div
            className="bg-emerald-500 h-2.5 rounded-full transition-all"
            style={{ width: `${Math.min(pctOfTarget, 100)}%` }}
          />
        </div>
        <div className="text-xs text-slate-500 mt-1">{pctOfTarget}% of monthly target</div>
      </div>

      {/* Revenue by Stream + Trailing Trend side by side */}
      <div className="grid grid-cols-2 gap-4 mb-5">
        <div>
          <div className="text-xs text-slate-400 uppercase tracking-wide mb-2">
            By Stream
          </div>
          <ResponsiveContainer width="100%" height={120}>
            <BarChart data={byStream} layout="vertical">
              <CartesianGrid strokeDasharray="3 3" stroke="#334155" horizontal={false} />
              <XAxis type="number" hide />
              <YAxis
                type="category"
                dataKey="name"
                width={80}
                tick={{ fill: "#94a3b8", fontSize: 11 }}
                axisLine={false}
                tickLine={false}
              />
              <Tooltip
                formatter={(v) => formatCurrencyFull(v)}
                contentStyle={{
                  background: "#1e293b",
                  border: "1px solid #334155",
                  borderRadius: 6,
                  color: "#e2e8f0",
                  fontSize: 12,
                }}
              />
              <Bar dataKey="value" fill="#34d399" radius={[0, 4, 4, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
        <div>
          <div className="text-xs text-slate-400 uppercase tracking-wide mb-2">
            3-Month Trend
          </div>
          <ResponsiveContainer width="100%" height={120}>
            <AreaChart data={trailing3Months}>
              <defs>
                <linearGradient id="revGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#34d399" stopOpacity={0.3} />
                  <stop offset="100%" stopColor="#34d399" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
              <XAxis
                dataKey="month"
                tick={{ fill: "#94a3b8", fontSize: 11 }}
                axisLine={false}
                tickLine={false}
              />
              <YAxis
                tick={{ fill: "#94a3b8", fontSize: 11 }}
                axisLine={false}
                tickLine={false}
                tickFormatter={(v) => formatCurrency(v)}
              />
              <Tooltip
                formatter={(v) => formatCurrencyFull(v)}
                contentStyle={{
                  background: "#1e293b",
                  border: "1px solid #334155",
                  borderRadius: 6,
                  color: "#e2e8f0",
                  fontSize: 12,
                }}
              />
              <Area
                type="monotone"
                dataKey="revenue"
                stroke="#34d399"
                fill="url(#revGradient)"
                strokeWidth={2}
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Cash Flow Summary */}
      <div className="grid grid-cols-3 gap-4 pt-4 border-t border-slate-700">
        <KpiCard
          label="Cash In"
          value={formatCurrency(cashFlow.cashIn)}
          status="good"
        />
        <KpiCard
          label="Cash Out"
          value={formatCurrency(cashFlow.cashOut)}
          status="neutral"
        />
        <KpiCard
          label="Net Position"
          value={formatCurrency(cashFlow.netPosition)}
          status={cashFlow.netPosition > 0 ? "good" : "bad"}
        />
      </div>
    </ModuleCard>
  );
}
