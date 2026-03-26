import ModuleCard from "../../../components/ModuleCard";

const STATUS = {
  green: { dot: "bg-emerald-500", text: "text-emerald-500", badge: "bg-emerald-500/8 border-emerald-500/15 text-emerald-500", label: "On Track" },
  yellow: { dot: "bg-amber-500", text: "text-amber-500", badge: "bg-amber-500/8 border-amber-500/15 text-amber-500", label: "Attention" },
  red: { dot: "bg-red-500", text: "text-red-500", badge: "bg-red-500/8 border-red-500/15 text-red-500", label: "Off Target" },
};

// Team members that have scorecards
const SCORECARD_MEMBERS = ['Nick', 'Bria', 'Kevin', 'Christian', 'Read'];

export default function TeamPulse({ data, onNavigate }) {
  const counts = { green: 0, yellow: 0, red: 0 };
  data.forEach((m) => counts[m.status]++);

  function handleMemberClick(name) {
    if (onNavigate && SCORECARD_MEMBERS.includes(name)) {
      onNavigate("scorecards");
    }
  }

  return (
    <ModuleCard
      title="Team Pulse"
      onNavigate={onNavigate ? () => onNavigate("scorecards") : undefined}
      navigateLabel="View Scorecards"
    >
      <div className="flex items-center gap-5 mb-4 pb-3 border-b border-[#1E293B]">
        <span className="text-[11px] text-slate-500">{data.length} members</span>
        {Object.entries(counts).filter(([, v]) => v > 0).map(([k, v]) => (
          <div key={k} className="flex items-center gap-1.5">
            <span className={`w-1.5 h-1.5 rounded-full ${STATUS[k].dot}`} />
            <span className={`text-[11px] font-medium ${STATUS[k].text}`}>{v} {STATUS[k].label.toLowerCase()}</span>
          </div>
        ))}
      </div>

      <div className="space-y-px">
        {data.map((m, i) => {
          const s = STATUS[m.status];
          const hasScorecard = SCORECARD_MEMBERS.includes(m.name);
          return (
            <div
              key={m.name}
              onClick={() => handleMemberClick(m.name)}
              className={`flex items-center gap-4 px-3 py-2 rounded transition-colors hover:bg-white/[0.02] ${
                i % 2 === 1 ? "bg-white/[0.01]" : ""
              } ${hasScorecard ? "cursor-pointer" : ""}`}
            >
              <span className={`w-2 h-2 rounded-full flex-shrink-0 ${s.dot}`} />

              <div className="w-24 flex-shrink-0">
                <div className={`text-[13px] font-medium text-slate-200 ${hasScorecard ? "group-hover:text-blue-400" : ""}`}>
                  {m.name}
                </div>
                <div className="text-[11px] text-slate-600 truncate">{m.role}</div>
              </div>

              <div className="flex-1 min-w-0">
                <div className="text-[12px] text-slate-400 truncate">{m.kpi}</div>
                <div className="text-[11px] text-slate-600 truncate">{m.detail}</div>
              </div>

              <div className="text-right flex-shrink-0 mr-2">
                <div className={`text-[13px] font-medium tabular-nums ${s.text}`}>{m.value}</div>
                <div className="text-[11px] text-slate-600">{m.target}</div>
              </div>

              <span className={`px-2 py-0.5 rounded-full text-[11px] font-medium border flex-shrink-0 ${s.badge}`}>
                {s.label}
              </span>

              {hasScorecard && (
                <svg className="w-3 h-3 text-slate-600 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                </svg>
              )}
            </div>
          );
        })}
      </div>

      <div className="mt-3 pt-3 border-t border-[#1E293B]">
        <div className="flex items-center gap-2 px-3 py-2 rounded border border-blue-500/15 bg-blue-500/5">
          <span className="w-1.5 h-1.5 rounded-full bg-blue-500 flex-shrink-0" />
          <span className="text-[11px] text-blue-400 font-medium">CEO Hire</span>
          <span className="text-[11px] text-slate-600 flex-1">Q2 2026 — will own all daily ops</span>
          <span className="text-[11px] text-blue-400 font-medium">Recruiting</span>
        </div>
      </div>
    </ModuleCard>
  );
}
