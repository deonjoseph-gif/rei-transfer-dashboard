import ModuleCard from "../../../components/ModuleCard";

const SEV = {
  high: { text: "text-red-500", bg: "bg-red-500/5", border: "border-red-500/15", label: "High" },
  medium: { text: "text-amber-500", bg: "bg-amber-500/5", border: "border-amber-500/15", label: "Med" },
  low: { text: "text-slate-500", bg: "bg-white/[0.02]", border: "border-[#1E293B]", label: "Low" },
};

export default function OpenIssues({ data, onNavigate }) {
  const { total, requiresFounder, avgAgeDays, bySeverity, items } = data;

  return (
    <ModuleCard title="Open Issues" onNavigate={onNavigate} navigateLabel="Client Success">
      <div className="grid grid-cols-2 gap-3 mb-4">
        <div className={`rounded border p-3 ${requiresFounder > 0 ? "border-red-500/15 bg-red-500/5" : "border-emerald-500/15 bg-emerald-500/5"}`}>
          <div className={`text-2xl font-semibold tabular-nums ${requiresFounder > 0 ? "text-red-500" : "text-emerald-500"}`}>{requiresFounder}</div>
          <div className="text-[11px] text-slate-500 mt-0.5">Require Founder</div>
          <div className="text-[11px] text-slate-600">target: 0</div>
        </div>
        <div className="rounded border border-[#1E293B] bg-[#0F172A] p-3">
          <div className="text-2xl font-semibold tabular-nums text-slate-200">{total}</div>
          <div className="text-[11px] text-slate-500 mt-0.5">Total Open</div>
          <div className="text-[11px] text-slate-600">avg {avgAgeDays}d old</div>
        </div>
      </div>

      <div className="flex gap-2 mb-4">
        {[
          { key: "high", count: bySeverity.high },
          { key: "medium", count: bySeverity.medium },
          { key: "low", count: bySeverity.low },
        ].map(({ key, count }) => (
          <div key={key} className={`flex-1 text-center rounded border py-1.5 ${SEV[key].bg} ${SEV[key].border}`}>
            <div className={`text-[15px] font-semibold tabular-nums ${SEV[key].text}`}>{count}</div>
            <div className="text-[11px] text-slate-600">{SEV[key].label}</div>
          </div>
        ))}
      </div>

      <div className="space-y-1.5 border-t border-[#1E293B] pt-3">
        <div className="text-[11px] text-slate-500 uppercase tracking-[0.06em] mb-2">Active Issues</div>
        {items.map((issue) => {
          const s = SEV[issue.severity];
          return (
            <div key={issue.id} className={`rounded border px-2.5 py-2 ${s.bg} ${s.border}`}>
              <div className="flex items-center gap-1.5 mb-0.5">
                <span className={`text-[11px] font-medium ${s.text}`}>{s.label}</span>
                {issue.requiresFounder && (
                  <span className="text-[10px] px-1.5 py-px rounded bg-red-500/8 text-red-500 border border-red-500/15">founder</span>
                )}
                <span className="text-[11px] text-slate-600 tabular-nums">{issue.ageDays}d</span>
              </div>
              <div className="text-[12px] font-medium text-slate-300 truncate">{issue.client}</div>
              <div className="text-[11px] text-slate-500 mt-0.5">{issue.issue}</div>
            </div>
          );
        })}
        {total > items.length && (
          <div className="text-[11px] text-slate-600 text-center py-1">+{total - items.length} more</div>
        )}
      </div>

      <div className="mt-4 pt-3 border-t border-[#1E293B]">
        <div className="text-[11px] text-slate-600">
          Goal: trend to <span className="text-emerald-500 font-medium">zero</span> as Bria ramps and CEO onboards.
        </div>
      </div>
    </ModuleCard>
  );
}
