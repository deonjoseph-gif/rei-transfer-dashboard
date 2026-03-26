import ModuleCard from "../../../components/ModuleCard";
import { formatCurrency } from "../../../utils/formatters";
import { useKPIConfig } from "../../../config/kpiConfig";

export default function SalesSnapshot({ data, onNavigate }) {
  const cfg = useKPIConfig();
  const {
    activeLeads, bookedCallsThisWeek, dealsClosedThisMonth,
    conversionRate, costPerQualifiedAppt,
    showUpRate, founderAssistedCloses, founderAssistTarget,
  } = data;

  const cpaTarget    = cfg.cpaTarget;
  const showUpTarget = cfg.showUpRateTarget;
  const b2cTarget    = cfg.bookedToClosedTarget;

  const cpaOver = costPerQualifiedAppt > cpaTarget;
  const founderFlag = founderAssistedCloses > founderAssistTarget;

  const metrics = [
    { label: "Conversion (Booked → Closed)", value: `${conversionRate}%`, ok: conversionRate >= b2cTarget },
    { label: "Show-Up Rate", value: `${showUpRate}%`, ok: showUpRate >= showUpTarget, sub: `Target: ${showUpTarget}%+` },
    { label: "Cost / Qualified Appt", value: formatCurrency(costPerQualifiedAppt), ok: !cpaOver, sub: `Target: <${formatCurrency(cpaTarget)}` },
  ];

  return (
    <ModuleCard title="Sales Snapshot" onNavigate={onNavigate} navigateLabel="Sales Pipeline">
      <div className="grid grid-cols-3 gap-3 mb-4">
        {[
          { n: activeLeads, label: "Active Leads" },
          { n: bookedCallsThisWeek, label: "Booked (Week)" },
          { n: dealsClosedThisMonth, label: "Closed (MTD)" },
        ].map((item) => (
          <div key={item.label} className="text-center py-2.5 rounded border border-[#1E293B] bg-[#0F172A]">
            <div className="text-xl font-semibold tabular-nums text-slate-200">{item.n}</div>
            <div className="text-[11px] text-slate-500 mt-0.5">{item.label}</div>
          </div>
        ))}
      </div>

      <div className="mb-4">
        <div className="text-[11px] text-slate-500 uppercase tracking-[0.06em] mb-2">Funnel</div>
        <div className="space-y-1.5">
          {[
            { label: "Leads", count: activeLeads, pct: 100, color: "#475569" },
            { label: "Booked", count: bookedCallsThisWeek * 4, pct: Math.round((bookedCallsThisWeek * 4 / activeLeads) * 100), color: "#3b82f6" },
            { label: "Showed", count: Math.round(bookedCallsThisWeek * 4 * 0.33), pct: 33, color: "#8b5cf6" },
            { label: "Closed", count: dealsClosedThisMonth, pct: Math.round((dealsClosedThisMonth / activeLeads) * 100), color: "#10b981" },
          ].map((row) => (
            <div key={row.label} className="flex items-center gap-2">
              <span className="text-[11px] text-slate-500 w-12">{row.label}</span>
              <div className="flex-1 bg-[#1E293B] rounded-full h-1.5">
                <div className="h-1.5 rounded-full" style={{ width: `${row.pct}%`, background: row.color, opacity: 0.7 }} />
              </div>
              <span className="text-[11px] text-slate-400 tabular-nums w-6 text-right">{row.count}</span>
            </div>
          ))}
        </div>
      </div>

      <table className="w-full zebra-table border-t border-[#1E293B]">
        <tbody>
          {metrics.map((m) => (
            <tr key={m.label}>
              <td className="py-2 text-[12px] text-slate-400">{m.label}</td>
              <td className="py-2 text-right">
                <span className={`text-[13px] font-medium tabular-nums ${m.ok ? "text-emerald-500" : "text-amber-500"}`}>{m.value}</span>
                {m.sub && <div className="text-[11px] text-slate-600">{m.sub}</div>}
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      <div className={`mt-4 rounded border px-3 py-2.5 ${founderFlag ? "border-red-500/15 bg-red-500/5" : "border-emerald-500/15 bg-emerald-500/5"}`}>
        <div className="flex items-center justify-between">
          <div>
            <div className={`text-[11px] font-semibold uppercase tracking-[0.06em] ${founderFlag ? "text-red-500" : "text-emerald-500"}`}>
              Founder-Assisted Closes
            </div>
            <div className="text-[11px] text-slate-600 mt-0.5">Target: 0 — ejection tracker</div>
          </div>
          <div className={`text-xl font-semibold tabular-nums ${founderFlag ? "text-red-500" : "text-emerald-500"}`}>
            {founderAssistedCloses}
          </div>
        </div>
      </div>
    </ModuleCard>
  );
}
