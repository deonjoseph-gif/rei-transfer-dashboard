import ModuleCard from "../../../components/ModuleCard";
import { formatCurrency } from "../../../utils/formatters";
import { useKPIConfig } from "../../../config/kpiConfig";

export default function MarketingEfficiency({ data, onNavigate }) {
  const cfg = useKPIConfig();
  const { totalSpendMTD, channels, attributionGapPct, topCampaign, worstCampaign } = data;
  const totalLeads = channels.reduce((s, c) => s + c.leads, 0);
  const blendedCPL = Math.round(totalSpendMTD / totalLeads);
  const blendedCPA = Math.round(channels.reduce((s, c) => s + c.cpa * c.leads, 0) / totalLeads);
  const cpaTarget = cfg.cpaTarget;
  const attributionTarget = cfg.attributionGapTarget;
  const attrBad = attributionGapPct > attributionTarget;

  return (
    <ModuleCard title="Marketing Efficiency" onNavigate={onNavigate} navigateLabel="Marketing">
      <div className="grid grid-cols-3 gap-3 mb-4">
        {[
          { label: "Spend MTD", val: formatCurrency(totalSpendMTD), cls: "text-slate-200" },
          { label: "Blended CPL", val: formatCurrency(blendedCPL), cls: "text-slate-200" },
          { label: "Blended CPA", val: formatCurrency(blendedCPA), cls: blendedCPA <= cpaTarget ? "text-emerald-500" : "text-red-500" },
        ].map((k) => (
          <div key={k.label} className="text-center py-2.5 rounded border border-[#1E293B] bg-[#0F172A]">
            <div className={`text-[15px] font-semibold tabular-nums ${k.cls}`}>{k.val}</div>
            <div className="text-[11px] text-slate-500 mt-0.5">{k.label}</div>
          </div>
        ))}
      </div>

      <div className="mb-4">
        <div className="text-[11px] text-slate-500 uppercase tracking-[0.06em] mb-2">By Channel</div>
        <table className="w-full zebra-table text-[12px]">
          <thead>
            <tr className="border-b border-[#1E293B]">
              <th className="text-left pb-2 text-slate-600 font-medium text-[11px] uppercase tracking-[0.06em]">Channel</th>
              <th className="text-right pb-2 text-slate-600 font-medium text-[11px] uppercase tracking-[0.06em]">Spend</th>
              <th className="text-right pb-2 text-slate-600 font-medium text-[11px] uppercase tracking-[0.06em]">Leads</th>
              <th className="text-right pb-2 text-slate-600 font-medium text-[11px] uppercase tracking-[0.06em]">CPL</th>
              <th className="text-right pb-2 text-slate-600 font-medium text-[11px] uppercase tracking-[0.06em]">CPA</th>
            </tr>
          </thead>
          <tbody>
            {channels.map((ch) => (
              <tr key={ch.name}>
                <td className="py-2 text-slate-300 font-medium">{ch.name}</td>
                <td className="py-2 text-right text-slate-400 tabular-nums">{formatCurrency(ch.spend)}</td>
                <td className="py-2 text-right text-slate-400 tabular-nums">{ch.leads}</td>
                <td className="py-2 text-right text-slate-300 tabular-nums">{formatCurrency(ch.cpl)}</td>
                <td className={`py-2 text-right font-medium tabular-nums ${ch.cpa <= cpaTarget ? "text-emerald-500" : ch.cpa <= cpaTarget * 1.5 ? "text-amber-500" : "text-red-500"}`}>
                  {formatCurrency(ch.cpa)}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className={`mb-4 px-3 py-2.5 rounded border ${attrBad ? "border-red-500/15 bg-red-500/5" : "border-emerald-500/15 bg-emerald-500/5"}`}>
        <div className="flex items-center justify-between">
          <div>
            <div className={`text-[11px] font-semibold uppercase tracking-[0.06em] ${attrBad ? "text-red-500" : "text-emerald-500"}`}>Attribution Gap</div>
            <div className="text-[11px] text-slate-600 mt-0.5">Untracked revenue — target &lt;{attributionTarget}%</div>
          </div>
          <div className={`text-xl font-semibold tabular-nums ${attrBad ? "text-red-500" : "text-emerald-500"}`}>{attributionGapPct}%</div>
        </div>
        <div className="w-full bg-[#1E293B] rounded-full h-1 mt-2">
          <div className={`h-1 rounded-full ${attrBad ? "bg-red-500/60" : "bg-emerald-500/60"}`} style={{ width: `${Math.min(attributionGapPct, 100)}%` }} />
        </div>
      </div>

      <div className="grid grid-cols-2 gap-3 border-t border-[#1E293B] pt-4">
        <div className="rounded border border-emerald-500/15 bg-emerald-500/5 p-2.5">
          <div className="text-[11px] text-emerald-500 font-medium mb-1">Best Campaign</div>
          <div className="text-[12px] text-slate-300 truncate">{topCampaign.name}</div>
          <div className="text-[13px] font-semibold tabular-nums text-emerald-500 mt-1">{formatCurrency(topCampaign.cpa)} CPA</div>
        </div>
        <div className="rounded border border-red-500/15 bg-red-500/5 p-2.5">
          <div className="text-[11px] text-red-500 font-medium mb-1">Worst Campaign</div>
          <div className="text-[12px] text-slate-300 truncate">{worstCampaign.name}</div>
          <div className="text-[13px] font-semibold tabular-nums text-red-500 mt-1">{formatCurrency(worstCampaign.cpa)} CPA</div>
        </div>
      </div>
    </ModuleCard>
  );
}
