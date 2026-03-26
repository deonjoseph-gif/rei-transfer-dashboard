import ModuleCard from "../../../components/ModuleCard";

function CheckItem({ item }) {
  const base = "flex items-start gap-3 py-2.5 border-b border-[#1E293B]/60 last:border-0";

  if (item.complete) {
    return (
      <div className={base}>
        <div className="w-4.5 h-4.5 mt-0.5 rounded-full border border-emerald-500/40 bg-emerald-500/10 flex items-center justify-center flex-shrink-0">
          <svg className="w-2.5 h-2.5 text-emerald-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
          </svg>
        </div>
        <div className="flex-1">
          <div className="text-[13px] text-slate-500 line-through decoration-slate-700">{item.label}</div>
          {item.note && <div className="text-[11px] text-emerald-500/80 mt-0.5">{item.note}</div>}
        </div>
        <span className="text-[11px] px-2 py-px rounded-full bg-emerald-500/8 text-emerald-500 border border-emerald-500/15">Done</span>
      </div>
    );
  }

  if (item.inProgress) {
    return (
      <div className={base}>
        <div className="w-4.5 h-4.5 mt-0.5 rounded-full border border-amber-500/40 bg-amber-500/10 flex items-center justify-center flex-shrink-0">
          <div className="w-1.5 h-1.5 rounded-full bg-amber-500" />
        </div>
        <div className="flex-1">
          <div className="text-[13px] text-slate-200 font-medium">{item.label}</div>
          {item.note && <div className="text-[11px] text-amber-500/80 mt-0.5">{item.note}</div>}
        </div>
        <span className="text-[11px] px-2 py-px rounded-full bg-amber-500/8 text-amber-500 border border-amber-500/15">Active</span>
      </div>
    );
  }

  return (
    <div className={`${base} opacity-40`}>
      <div className="w-4.5 h-4.5 mt-0.5 rounded-full border border-slate-600 flex-shrink-0" />
      <div className="flex-1">
        <div className="text-[13px] text-slate-500">{item.label}</div>
      </div>
      <span className="text-[11px] px-2 py-px rounded-full bg-white/[0.02] text-slate-600 border border-[#1E293B]">Pending</span>
    </div>
  );
}

export default function CEOHireReadiness({ data, onNavigate }) {
  const { targetQuarter, daysToQ2, checklist, completedCount, totalCount } = data;
  const pct = Math.round((completedCount / totalCount) * 100);

  return (
    <ModuleCard title="CEO Hire Readiness">
      <div className="flex items-center justify-between mb-4 pb-4 border-b border-[#1E293B]">
        <div>
          <div className="text-[11px] text-slate-500 uppercase tracking-[0.06em]">Target</div>
          <div className="text-lg font-semibold text-blue-400 mt-0.5">{targetQuarter}</div>
        </div>
        <div className="text-right">
          <div className="text-[11px] text-slate-500 uppercase tracking-[0.06em]">Remaining</div>
          <div className="text-lg font-semibold tabular-nums text-slate-200 mt-0.5">{daysToQ2}d</div>
        </div>
      </div>

      <div className="mb-4">
        <div className="flex justify-between items-center mb-1.5">
          <span className="text-[11px] text-slate-500">Progress</span>
          <span className="text-[11px] font-medium tabular-nums text-blue-400">{completedCount}/{totalCount}</span>
        </div>
        <div className="w-full bg-[#1E293B] rounded-full h-1.5">
          <div className="bg-blue-500/70 h-1.5 rounded-full" style={{ width: `${pct}%` }} />
        </div>
      </div>

      <div>
        {checklist.map((item) => <CheckItem key={item.id} item={item} />)}
      </div>

      <div className="mt-4 pt-3 border-t border-[#1E293B] flex items-center justify-between">
        <div className="text-[11px] text-slate-600 leading-relaxed">
          Post-hire: converts to <span className="text-blue-400 font-medium">30/60/90 onboarding tracker</span>.
        </div>
        {onNavigate && (
          <button
            onClick={() => onNavigate("ceo-onboarding")}
            className="text-[11px] text-blue-400 hover:text-blue-300 font-medium transition-colors flex items-center gap-1"
          >
            View Full Tracker
            <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
            </svg>
          </button>
        )}
      </div>
    </ModuleCard>
  );
}
