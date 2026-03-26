import ModuleCard from '../../components/ModuleCard';
import {
  allScorecards,
  getCriticalFlags,
  founderEjectionSummary,
  CURRENT_WEEK,
} from '../../data/scorecardData';

const STATUS = {
  green: { dot: 'bg-emerald-500', text: 'text-emerald-500', badge: 'bg-emerald-500/8 border-emerald-500/15 text-emerald-500', label: 'On Track' },
  amber: { dot: 'bg-amber-500',   text: 'text-amber-500',   badge: 'bg-amber-500/8 border-amber-500/15 text-amber-500',     label: 'Needs Attention' },
  red:   { dot: 'bg-red-500',     text: 'text-red-500',     badge: 'bg-red-500/8 border-red-500/15 text-red-500',           label: 'Off Target' },
};

export default function WeeklyReport({ onBack }) {
  const criticalFlags = getCriticalFlags();

  const countByStatus = { green: 0, amber: 0, red: 0 };
  allScorecards.forEach(sc => countByStatus[sc.status]++);

  function handleExportPDF() {
    // Placeholder — would use html2pdf or jsPDF in production
    alert('PDF export will be available when connected to a PDF generation service.');
  }

  function handleSendTelegram() {
    // Placeholder — uses existing Telegram integration
    alert('Telegram summary will be sent via the configured Telegram bot.');
  }

  return (
    <div className="space-y-5">
      {/* Back link */}
      <button
        onClick={onBack}
        className="text-[12px] text-slate-500 hover:text-slate-300 transition-colors flex items-center gap-1"
      >
        <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
        </svg>
        Back to Scorecards
      </button>

      {/* Header */}
      <div className="bg-[#111827] rounded-lg border border-[#1E293B] p-5">
        <div className="flex items-start justify-between">
          <div>
            <h1 className="text-[17px] font-semibold text-slate-100">Weekly Scorecard Report</h1>
            <p className="text-[12px] text-slate-500 mt-0.5">{CURRENT_WEEK.label}</p>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={handleExportPDF}
              className="px-3 py-1.5 text-[11px] font-medium text-slate-300 border border-[#1E293B] hover:border-slate-500 rounded transition-colors"
            >
              Export to PDF
            </button>
            <button
              onClick={handleSendTelegram}
              className="px-3 py-1.5 text-[11px] font-medium bg-blue-600 hover:bg-blue-700 text-white rounded transition-colors"
            >
              Send to Telegram
            </button>
          </div>
        </div>

        {/* Executive summary */}
        <div className="mt-4 flex items-center gap-5">
          {countByStatus.green > 0 && (
            <div className="flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-emerald-500" />
              <span className="text-[13px] font-medium text-emerald-400">{countByStatus.green} On Track</span>
            </div>
          )}
          {countByStatus.amber > 0 && (
            <div className="flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-amber-500" />
              <span className="text-[13px] font-medium text-amber-400">{countByStatus.amber} Needs Attention</span>
            </div>
          )}
          {countByStatus.red > 0 && (
            <div className="flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-red-500" />
              <span className="text-[13px] font-medium text-red-400">{countByStatus.red} Off Target</span>
            </div>
          )}
        </div>
      </div>

      {/* ── Team Member Sections ─────────────────────────────────────── */}
      {allScorecards.map(sc => {
        const s = STATUS[sc.status];
        const scoreDiff = sc.overallScore - sc.prevWeekScore;
        const matchingNote = sc.ceoNotes[0]; // most recent

        return (
          <ModuleCard key={sc.id} title={`${sc.name} — ${sc.role}`}>
            <div className="flex items-start gap-5">
              {/* Avatar + score */}
              <div className="flex-shrink-0 text-center">
                <div className="w-10 h-10 rounded-full bg-[#1E293B] flex items-center justify-center mx-auto">
                  <span className="text-[12px] font-bold text-slate-400">{sc.initials}</span>
                </div>
                <p className={`text-[22px] font-bold tabular-nums mt-1 leading-none ${s.text}`}>
                  {sc.overallScore}
                </p>
                <p className={`text-[11px] mt-0.5 ${
                  scoreDiff > 0 ? 'text-emerald-400' : scoreDiff < 0 ? 'text-red-400' : 'text-slate-500'
                }`}>
                  {scoreDiff > 0 ? '+' : ''}{scoreDiff}
                </p>
              </div>

              {/* Content */}
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-2">
                  <span className={`px-2 py-0.5 rounded-full text-[10px] font-medium border ${s.badge}`}>
                    {s.label}
                  </span>
                  {sc.rampWeek && (
                    <span className="text-[10px] text-blue-400">Week {sc.rampWeek}/{sc.rampTotal} ramp</span>
                  )}
                </div>

                {/* Win + Gap */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-3">
                  <div className="p-2.5 rounded bg-emerald-500/5 border border-emerald-500/15">
                    <p className="text-[10px] text-emerald-500 uppercase tracking-[0.06em] mb-0.5">Top Win</p>
                    <p className="text-[11px] text-slate-300 leading-snug">{sc.topWin}</p>
                  </div>
                  <div className="p-2.5 rounded bg-amber-500/5 border border-amber-500/15">
                    <p className="text-[10px] text-amber-500 uppercase tracking-[0.06em] mb-0.5">Biggest Gap</p>
                    <p className="text-[11px] text-slate-300 leading-snug">{sc.biggestGap}</p>
                  </div>
                </div>

                {/* KPI summary row */}
                <div className="flex flex-wrap gap-2 mb-3">
                  {sc.kpis.map(kpi => {
                    const ks = STATUS[kpi.status];
                    return (
                      <div key={kpi.name} className="flex items-center gap-1.5">
                        <span className={`w-1.5 h-1.5 rounded-full ${ks.dot}`} />
                        <span className="text-[11px] text-slate-400">{kpi.name}: </span>
                        <span className={`text-[11px] font-medium ${ks.text}`}>{kpi.displayValue}</span>
                      </div>
                    );
                  })}
                </div>

                {/* CEO Note */}
                {matchingNote && (
                  <div className="p-2.5 rounded bg-[#0F172A] border border-[#1E293B]">
                    <p className="text-[10px] text-slate-600 uppercase tracking-[0.06em] mb-0.5">
                      CEO Note — {new Date(matchingNote.date + 'T00:00:00').toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
                    </p>
                    <p className="text-[11px] text-slate-400 leading-relaxed">{matchingNote.content}</p>
                  </div>
                )}
              </div>
            </div>
          </ModuleCard>
        );
      })}

      {/* ── Critical Flags ────────────────────────────────────────────── */}
      {criticalFlags.length > 0 && (
        <ModuleCard title="Critical Flags">
          <div className="space-y-2">
            {criticalFlags.map((flag, i) => (
              <div key={i} className="flex items-start gap-3 p-3 rounded-lg bg-red-500/5 border border-red-500/15">
                <span className="w-2 h-2 rounded-full bg-red-500 flex-shrink-0 mt-1 animate-pulse" />
                <div>
                  <p className="text-[12px] text-red-400 font-medium">
                    {flag.name} — {flag.kpiName} is {flag.value} vs {flag.target}
                  </p>
                  <p className="text-[11px] text-slate-500 mt-0.5">{flag.note}</p>
                </div>
              </div>
            ))}
          </div>
        </ModuleCard>
      )}

      {/* ── Founder Ejection Update ──────────────────────────────────── */}
      <ModuleCard title="Founder Ejection Update">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="p-3 rounded-lg bg-[#0F172A] border border-[#1E293B]">
            <p className="text-[10px] text-slate-600 uppercase tracking-[0.06em] mb-1">Founder-Assisted Closes</p>
            <p className={`text-[22px] font-semibold leading-none ${
              founderEjectionSummary.founderAssistedCloses === 0 ? 'text-emerald-400' : 'text-red-400'
            }`}>
              {founderEjectionSummary.founderAssistedCloses}
            </p>
            <p className="text-[11px] text-slate-500 mt-0.5">Target: 0</p>
          </div>
          <div className="p-3 rounded-lg bg-[#0F172A] border border-[#1E293B]">
            <p className="text-[10px] text-slate-600 uppercase tracking-[0.06em] mb-1">Founder Escalations</p>
            <p className={`text-[22px] font-semibold leading-none ${
              founderEjectionSummary.founderEscalations === 0 ? 'text-emerald-400' : 'text-amber-400'
            }`}>
              {founderEjectionSummary.founderEscalations}
            </p>
            <p className="text-[11px] text-slate-500 mt-0.5">Target: 0</p>
          </div>
          <div className="p-3 rounded-lg bg-[#0F172A] border border-[#1E293B]">
            <p className="text-[10px] text-slate-600 uppercase tracking-[0.06em] mb-1">CEO Hire Status</p>
            <p className="text-[13px] font-medium text-blue-400 leading-snug mt-1">
              {founderEjectionSummary.ceoHireStatus}
            </p>
          </div>
        </div>
        <div className="mt-4 pt-3 border-t border-[#1E293B]">
          <div className="flex items-center justify-between">
            <span className="text-[11px] text-slate-500">Ejection Score</span>
            <span className={`text-[13px] font-semibold tabular-nums ${
              founderEjectionSummary.ejectionScore >= 80 ? 'text-emerald-400' :
              founderEjectionSummary.ejectionScore >= 60 ? 'text-amber-400' : 'text-red-400'
            }`}>
              {founderEjectionSummary.ejectionScore}%
            </span>
          </div>
          <div className="h-1.5 rounded-full bg-[#1E293B] overflow-hidden mt-1.5">
            <div
              className={`h-full rounded-full ${
                founderEjectionSummary.ejectionScore >= 80 ? 'bg-emerald-500' :
                founderEjectionSummary.ejectionScore >= 60 ? 'bg-amber-500' : 'bg-red-500'
              }`}
              style={{ width: `${founderEjectionSummary.ejectionScore}%` }}
            />
          </div>
        </div>
      </ModuleCard>
    </div>
  );
}
