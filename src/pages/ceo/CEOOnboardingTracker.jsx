import { useState } from "react";
import {
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip,
  ResponsiveContainer, ReferenceLine,
} from "recharts";
import ModuleCard from "../../components/ModuleCard";
import { ceoDashboardData } from "../../data/ceoDashboardData";
import {
  candidates as initialCandidates,
  interviews as initialInterviews,
  checklistDetail,
  pipelineStages,
  roleRequirements,
  milestones,
  handoffAreas as initialHandoff,
  involvementTrend,
} from "../../data/ceoOnboardingData";
import { TOOLTIP_STYLE, GRID_STROKE, AXIS_TICK } from "../../utils/formatters";

const ceoHire = ceoDashboardData.ceoHire;

// ── Helpers ────────────────────────────────────────────────────────────────
function formatDate(iso) {
  if (!iso) return "—";
  return new Date(iso + "T00:00:00").toLocaleDateString("en-US", { month: "short", day: "numeric" });
}

function daysBetween(a, b) {
  return Math.round((new Date(b) - new Date(a)) / 86400000);
}

const STAGE_COLORS = {
  Applied: "bg-slate-500",
  Screening: "bg-blue-500",
  Interview: "bg-amber-500",
  "Final Round": "bg-purple-500",
  Offer: "bg-emerald-500",
  Hired: "bg-emerald-600",
};

const STATUS_BADGE = {
  Scheduled: "bg-blue-500/8 text-blue-400 border-blue-500/15",
  Completed: "bg-emerald-500/8 text-emerald-500 border-emerald-500/15",
  Cancelled: "bg-red-500/8 text-red-500 border-red-500/15",
};

const OFFER_STATUS_BADGE = {
  Draft: "bg-slate-500/8 text-slate-400 border-slate-500/15",
  Sent: "bg-blue-500/8 text-blue-400 border-blue-500/15",
  Accepted: "bg-emerald-500/8 text-emerald-500 border-emerald-500/15",
  Declined: "bg-red-500/8 text-red-500 border-red-500/15",
};

const HANDOFF_BADGE = {
  "Not Started": "bg-slate-500/8 text-slate-400 border-slate-500/15",
  "In Progress": "bg-amber-500/8 text-amber-500 border-amber-500/15",
  Transferred: "bg-emerald-500/8 text-emerald-500 border-emerald-500/15",
};

// ── Rating dots ────────────────────────────────────────────────────────────
function RatingDots({ value, max = 5 }) {
  return (
    <div className="flex gap-0.5">
      {Array.from({ length: max }, (_, i) => (
        <div key={i} className={`w-2 h-2 rounded-full ${i < value ? "bg-blue-400" : "bg-[#1E293B]"}`} />
      ))}
    </div>
  );
}

// ═══════════════════════════════════════════════════════════════════════════
// PRE-HIRE MODE
// ═══════════════════════════════════════════════════════════════════════════

function PreHireHeader() {
  const pct = Math.round((ceoHire.completedCount / ceoHire.totalCount) * 100);
  const daysLeft = ceoHire.daysToQ2;
  const urgency = daysLeft < 30 ? "text-red-500" : daysLeft < 60 ? "text-amber-500" : "text-blue-400";

  return (
    <div className="bg-[#111827] rounded-lg border border-[#1E293B] p-5 mb-5">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <h1 className="text-[20px] font-semibold text-slate-100">CEO Hire Tracker</h1>
          <p className="text-[13px] text-slate-500 mt-1">Q2 2026 — Active Search</p>
        </div>
        <div className="flex items-center gap-6">
          <div className="text-right">
            <div className="text-[11px] text-slate-500 uppercase tracking-[0.06em]">Days to Q2</div>
            <div className={`text-[22px] font-semibold tabular-nums ${urgency}`}>{daysLeft}</div>
          </div>
          <div className="text-right">
            <div className="text-[11px] text-slate-500 uppercase tracking-[0.06em]">Progress</div>
            <div className="text-[22px] font-semibold tabular-nums text-blue-400">{pct}%</div>
          </div>
        </div>
      </div>
      <div className="mt-4">
        <div className="flex justify-between text-[11px] text-slate-500 mb-1">
          <span>Hire Progress</span>
          <span className="tabular-nums">{ceoHire.completedCount}/{ceoHire.totalCount} steps</span>
        </div>
        <div className="w-full bg-[#1E293B] rounded-full h-2">
          <div className="bg-blue-500/70 h-2 rounded-full transition-all" style={{ width: `${pct}%` }} />
        </div>
      </div>
    </div>
  );
}

// ── Expandable Checklist Step ──────────────────────────────────────────────
function ChecklistStep({ step, index, expanded, onToggle, children }) {
  const status = step.complete ? "complete" : step.inProgress ? "active" : "pending";
  const badge = {
    complete: { label: "Complete", cls: "bg-emerald-500/8 text-emerald-500 border-emerald-500/15" },
    active: { label: "Active", cls: "bg-amber-500/8 text-amber-500 border-amber-500/15" },
    pending: { label: "Pending", cls: "bg-white/[0.02] text-slate-600 border-[#1E293B]" },
  }[status];

  const iconColor = {
    complete: "border-emerald-500/40 bg-emerald-500/10",
    active: "border-amber-500/40 bg-amber-500/10",
    pending: "border-slate-600 opacity-40",
  }[status];

  return (
    <div className="border border-[#1E293B] rounded-lg overflow-hidden">
      <button
        onClick={onToggle}
        className="w-full flex items-center gap-3 px-4 py-3 text-left hover:bg-[#1a2236] transition-colors"
      >
        <div className={`w-5 h-5 rounded-full border flex items-center justify-center flex-shrink-0 ${iconColor}`}>
          {status === "complete" && (
            <svg className="w-3 h-3 text-emerald-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
            </svg>
          )}
          {status === "active" && <div className="w-1.5 h-1.5 rounded-full bg-amber-500" />}
          {status === "pending" && <span className="text-[10px] text-slate-600 font-medium">{index + 1}</span>}
        </div>
        <div className="flex-1 min-w-0">
          <span className={`text-[13px] font-medium ${status === "complete" ? "text-slate-500" : status === "active" ? "text-slate-200" : "text-slate-500"}`}>
            Step {index + 1} — {step.label}
          </span>
        </div>
        <span className={`text-[10px] px-2 py-0.5 rounded-full border font-medium ${badge.cls}`}>{badge.label}</span>
        <svg className={`w-3.5 h-3.5 text-slate-500 transition-transform ${expanded ? "rotate-180" : ""}`} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
        </svg>
      </button>
      {expanded && (
        <div className="px-4 pb-4 pt-1 border-t border-[#1E293B]">{children}</div>
      )}
    </div>
  );
}

// ── Step 1: JD Finalized Detail ────────────────────────────────────────────
function JDDetail() {
  const d = checklistDetail.jd;
  return (
    <div className="space-y-3 text-[12px]">
      <div className="flex gap-4">
        <div>
          <span className="text-slate-500">Completed:</span>{" "}
          <span className="text-emerald-500 font-medium">{formatDate(d.dateCompleted)}</span>
        </div>
        <div>
          <span className="text-slate-500">Approved by:</span>{" "}
          <span className="text-slate-300">{d.approvedBy}</span>
        </div>
      </div>
      <div>
        <span className="text-slate-500 block text-[11px] uppercase tracking-[0.06em] mb-1">Notes</span>
        <p className="text-slate-400 leading-relaxed">{d.notes}</p>
      </div>
      <div>
        <span className="text-slate-500 block text-[11px] uppercase tracking-[0.06em] mb-1">Document Link</span>
        <input
          type="text"
          placeholder="Paste Google Doc / Notion link\u2026"
          defaultValue={d.link}
          className="w-full max-w-md text-[12px] bg-[#1E293B] text-slate-200 border border-[#1E293B] rounded px-3 py-2 focus:outline-none focus:border-slate-500 placeholder-slate-600"
        />
      </div>
    </div>
  );
}

// ── Step 2: Pipeline Detail ────────────────────────────────────────────────
function PipelineDetail({ candidates: cands }) {
  const sb = checklistDetail.pipeline.sourceBreakdown;
  return (
    <div className="space-y-4">
      <div className="flex gap-4 text-[12px]">
        <div className="px-3 py-2 rounded bg-[#0F172A] border border-[#1E293B]">
          <span className="text-slate-500">Referral:</span> <span className="text-slate-200 font-medium">{sb.referral}</span>
        </div>
        <div className="px-3 py-2 rounded bg-[#0F172A] border border-[#1E293B]">
          <span className="text-slate-500">LinkedIn:</span> <span className="text-slate-200 font-medium">{sb.linkedin}</span>
        </div>
        <div className="px-3 py-2 rounded bg-[#0F172A] border border-[#1E293B]">
          <span className="text-slate-500">Total:</span> <span className="text-slate-200 font-medium">{cands.length}</span>
          <span className="text-slate-600"> / {checklistDetail.pipeline.targetMinCandidates} target</span>
        </div>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full text-[12px]">
          <thead>
            <tr className="border-b border-[#1E293B]">
              {["Name", "Source", "Added", "Stage", "Notes"].map(h => (
                <th key={h} className="text-left py-2 px-2 text-[11px] text-slate-500 font-medium uppercase tracking-[0.06em]">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {cands.map(c => (
              <tr key={c.id} className="border-b border-[#1E293B]/50">
                <td className="py-2 px-2 text-slate-200 font-medium">{c.name}</td>
                <td className="py-2 px-2 text-slate-400">{c.source}</td>
                <td className="py-2 px-2 text-slate-400 tabular-nums">{formatDate(c.dateAdded)}</td>
                <td className="py-2 px-2">
                  <span className={`text-[10px] px-2 py-0.5 rounded-full text-white font-medium ${STAGE_COLORS[c.stage] || "bg-slate-500"}`}>
                    {c.stage}
                  </span>
                </td>
                <td className="py-2 px-2 text-slate-500 max-w-[200px] truncate">{c.notes}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

// ── Step 3: Interviews Detail ──────────────────────────────────────────────
function InterviewsDetail({ interviews: ivs, candidates: cands }) {
  const interviewCands = cands.filter(c => c.interviewFeedback);
  return (
    <div className="space-y-5">
      {/* Schedule Table */}
      <div>
        <h4 className="text-[11px] text-slate-500 uppercase tracking-[0.06em] mb-2">Interview Schedule</h4>
        <div className="overflow-x-auto">
          <table className="w-full text-[12px]">
            <thead>
              <tr className="border-b border-[#1E293B]">
                {["Candidate", "Type", "Date", "Time", "Interviewer", "Status"].map(h => (
                  <th key={h} className="text-left py-2 px-2 text-[11px] text-slate-500 font-medium uppercase tracking-[0.06em]">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {ivs.map(iv => (
                <tr key={iv.id} className="border-b border-[#1E293B]/50">
                  <td className="py-2 px-2 text-slate-200 font-medium">{iv.candidateName}</td>
                  <td className="py-2 px-2 text-slate-400">{iv.type}</td>
                  <td className="py-2 px-2 text-slate-400 tabular-nums">{formatDate(iv.date)}</td>
                  <td className="py-2 px-2 text-slate-400 tabular-nums">{iv.time}</td>
                  <td className="py-2 px-2 text-slate-400">{iv.interviewer}</td>
                  <td className="py-2 px-2">
                    <span className={`text-[10px] px-2 py-0.5 rounded-full border font-medium ${STATUS_BADGE[iv.status] || ""}`}>
                      {iv.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Candidate Comparison */}
      {interviewCands.length > 0 && (
        <div>
          <h4 className="text-[11px] text-slate-500 uppercase tracking-[0.06em] mb-2">Candidate Comparison</h4>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {interviewCands.map(c => (
              <div key={c.id} className="bg-[#0F172A] rounded-lg border border-[#1E293B] p-4">
                <div className="flex items-center justify-between mb-3">
                  <span className="text-[13px] font-semibold text-slate-200">{c.name}</span>
                  {c.interviewFeedback.recommend ? (
                    <span className="text-[10px] px-2 py-0.5 rounded-full bg-emerald-500/8 text-emerald-500 border border-emerald-500/15 font-medium">Recommend</span>
                  ) : (
                    <span className="text-[10px] px-2 py-0.5 rounded-full bg-red-500/8 text-red-500 border border-red-500/15 font-medium">Pass</span>
                  )}
                </div>
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-[11px] text-slate-500">Culture Fit</span>
                    <RatingDots value={c.interviewFeedback.cultureFit} />
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-[11px] text-slate-500">Operational Capability</span>
                    <RatingDots value={c.interviewFeedback.operationalCapability} />
                  </div>
                </div>
                <p className="text-[11px] text-slate-500 mt-3 leading-relaxed">{c.interviewFeedback.notes}</p>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

// ── Step 4: Offer Detail ───────────────────────────────────────────────────
function OfferDetail({ offerStatus, setOfferStatus }) {
  const detail = checklistDetail.offer;
  const inputClass = "w-full text-[12px] bg-[#1E293B] text-slate-200 border border-[#1E293B] rounded px-3 py-2 focus:outline-none focus:border-slate-500 placeholder-slate-600";

  return (
    <div className="space-y-4">
      {offerStatus === "Accepted" && (
        <div className="bg-emerald-500/5 border border-emerald-500/15 rounded-lg p-4">
          <div className="flex items-center gap-2">
            <span className="text-emerald-500 text-[13px]">&#10003;</span>
            <span className="text-[13px] font-semibold text-emerald-500">Offer Accepted — Transition to Post-Hire Mode</span>
          </div>
          <p className="text-[11px] text-slate-500 mt-1">Toggle to Post-Hire mode above to begin the 30/60/90 onboarding tracker.</p>
        </div>
      )}
      <div className="grid grid-cols-2 gap-3">
        <div>
          <label className="block text-[11px] text-slate-500 uppercase tracking-[0.06em] mb-1">Candidate Name</label>
          <input type="text" placeholder="Select from pipeline\u2026" defaultValue={detail.candidateName} className={inputClass} />
        </div>
        <div>
          <label className="block text-[11px] text-slate-500 uppercase tracking-[0.06em] mb-1">Offer Status</label>
          <select
            value={offerStatus}
            onChange={e => setOfferStatus(e.target.value)}
            className={inputClass}
          >
            {["Draft", "Sent", "Accepted", "Declined"].map(s => <option key={s}>{s}</option>)}
          </select>
        </div>
        <div>
          <label className="block text-[11px] text-slate-500 uppercase tracking-[0.06em] mb-1">Base Salary</label>
          <input type="text" placeholder="$120,000" defaultValue={detail.baseSalary} className={inputClass} />
        </div>
        <div>
          <label className="block text-[11px] text-slate-500 uppercase tracking-[0.06em] mb-1">Equity</label>
          <input type="text" placeholder="If applicable" defaultValue={detail.equity} className={inputClass} />
        </div>
        <div>
          <label className="block text-[11px] text-slate-500 uppercase tracking-[0.06em] mb-1">Start Date</label>
          <input type="date" defaultValue={detail.startDate} className={inputClass} />
        </div>
        <div>
          <label className="block text-[11px] text-slate-500 uppercase tracking-[0.06em] mb-1">Offer Expiry</label>
          <input type="date" defaultValue={detail.offerExpiry} className={inputClass} />
        </div>
      </div>
      <div>
        <label className="block text-[11px] text-slate-500 uppercase tracking-[0.06em] mb-1">Notes</label>
        <textarea rows={2} placeholder="Offer negotiation notes\u2026" defaultValue={detail.notes} className={`${inputClass} resize-none`} />
      </div>
    </div>
  );
}

// ── Step 5: Start Date Detail ──────────────────────────────────────────────
function StartDateDetail() {
  const d = checklistDetail.start;
  const inputClass = "w-full text-[12px] bg-[#1E293B] text-slate-200 border border-[#1E293B] rounded px-3 py-2 focus:outline-none focus:border-slate-500 placeholder-slate-600";
  return (
    <div className="space-y-4">
      <div className="grid grid-cols-2 gap-3">
        <div>
          <label className="block text-[11px] text-slate-500 uppercase tracking-[0.06em] mb-1">Start Date</label>
          <input type="date" defaultValue={d.startDate} className={inputClass} />
        </div>
        <div>
          <label className="block text-[11px] text-slate-500 uppercase tracking-[0.06em] mb-1">Notice Period</label>
          <input type="text" placeholder="e.g. 14 days" className={inputClass} />
        </div>
      </div>
      <div>
        <h4 className="text-[11px] text-slate-500 uppercase tracking-[0.06em] mb-2">Pre-Start Checklist</h4>
        <div className="space-y-1.5">
          {d.preStartChecklist.map(item => (
            <label key={item.id} className="flex items-center gap-2.5 py-1">
              <input type="checkbox" defaultChecked={item.done} className="accent-emerald-500" />
              <span className="text-[12px] text-slate-300">{item.label}</span>
            </label>
          ))}
        </div>
      </div>
    </div>
  );
}

// ── Candidate Pipeline Kanban ──────────────────────────────────────────────
function CandidatePipeline({ candidates: cands }) {
  return (
    <ModuleCard title="Candidate Pipeline">
      <div className="overflow-x-auto">
        <div className="flex gap-3 min-w-[800px]">
          {pipelineStages.map(stage => {
            const inStage = cands.filter(c => c.stage === stage);
            return (
              <div key={stage} className="flex-1 min-w-[130px]">
                <div className="bg-[#0F172A] rounded-t-lg px-3 pt-3 pb-2 border border-[#1E293B] border-b-0">
                  <div className="flex items-center gap-2 mb-1">
                    <span className={`w-2 h-2 rounded-full ${STAGE_COLORS[stage]}`} />
                    <span className="text-[11px] font-semibold text-white">{stage}</span>
                  </div>
                  <span className="text-[10px] text-slate-500 tabular-nums">{inStage.length} candidate{inStage.length !== 1 ? "s" : ""}</span>
                </div>
                <div className="bg-[#0F172A]/50 rounded-b-lg border border-[#1E293B] border-t-0 p-2 min-h-[80px] space-y-2">
                  {inStage.length === 0 && (
                    <div className="text-[11px] text-slate-600 text-center py-4">Empty</div>
                  )}
                  {inStage.map(c => (
                    <div key={c.id} className="bg-[#111827] rounded border border-[#1E293B] p-3">
                      <div className="text-[12px] font-semibold text-white">{c.name}</div>
                      <div className="text-[10px] text-slate-500 mt-0.5">{c.source}</div>
                      <div className="text-[10px] text-slate-600 mt-1 tabular-nums">
                        {daysBetween(c.dateAdded, "2026-03-25")}d in stage
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </ModuleCard>
  );
}

// ── Role Requirements Panel ────────────────────────────────────────────────
function RoleRequirementsPanel() {
  return (
    <ModuleCard title="Role Requirements — Day One Ownership">
      <div className="space-y-3">
        {roleRequirements.map(r => (
          <div key={r.area} className="flex items-start gap-3 pb-3 border-b border-[#1E293B]/60 last:border-0 last:pb-0">
            <div className="w-1.5 h-1.5 rounded-full bg-blue-400 mt-1.5 flex-shrink-0" />
            <div>
              <div className="text-[12px] font-medium text-slate-200">{r.area}</div>
              <div className="text-[11px] text-slate-500 mt-0.5 leading-relaxed">{r.detail}</div>
            </div>
          </div>
        ))}
      </div>
    </ModuleCard>
  );
}

// ═══════════════════════════════════════════════════════════════════════════
// POST-HIRE MODE
// ═══════════════════════════════════════════════════════════════════════════

function PostHireHeader({ ceoName, startDate, daysSinceStart, currentPhase, progress }) {
  return (
    <div className="bg-[#111827] rounded-lg border border-[#1E293B] p-5 mb-5">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <h1 className="text-[20px] font-semibold text-slate-100">{ceoName} — Onboarding Tracker</h1>
          <p className="text-[13px] text-slate-500 mt-1">
            Started {formatDate(startDate)} · Day {daysSinceStart} · {currentPhase}
          </p>
        </div>
        <div className="flex items-center gap-6">
          <div className="text-right">
            <div className="text-[11px] text-slate-500 uppercase tracking-[0.06em]">Progress</div>
            <div className="text-[22px] font-semibold tabular-nums text-emerald-400">{progress}%</div>
          </div>
        </div>
      </div>
      <div className="mt-4">
        <div className="flex justify-between text-[11px] text-slate-500 mb-1">
          <span>90-Day Onboarding</span>
          <span className="tabular-nums">Day {daysSinceStart} of 90</span>
        </div>
        <div className="w-full bg-[#1E293B] rounded-full h-2">
          <div className="bg-emerald-500/70 h-2 rounded-full transition-all" style={{ width: `${progress}%` }} />
        </div>
      </div>
    </div>
  );
}

function PhaseOverviewStrip({ daysSinceStart }) {
  const phases = [
    { label: "Foundation", range: "Day 1\u201330", start: 1, end: 30 },
    { label: "Ownership", range: "Day 31\u201360", start: 31, end: 60 },
    { label: "Independence", range: "Day 61\u201390", start: 61, end: 90 },
  ];

  return (
    <div className="grid grid-cols-3 gap-4 mb-5">
      {phases.map(p => {
        const isCurrent = daysSinceStart >= p.start && daysSinceStart <= p.end;
        const isComplete = daysSinceStart > p.end;
        const isUpcoming = daysSinceStart < p.start;
        const daysLeft = isComplete ? 0 : isCurrent ? p.end - daysSinceStart : p.end - p.start;
        const pct = isComplete ? 100 : isCurrent ? Math.round(((daysSinceStart - p.start) / (p.end - p.start)) * 100) : 0;

        const borderColor = isCurrent ? "border-blue-500/30" : isComplete ? "border-emerald-500/20" : "border-[#1E293B]";
        const bgColor = isCurrent ? "bg-blue-500/5" : isComplete ? "bg-emerald-500/5" : "bg-[#111827]";

        return (
          <div key={p.label} className={`rounded-lg border p-4 ${borderColor} ${bgColor}`}>
            <div className="text-[11px] text-slate-500 uppercase tracking-[0.06em]">{p.range}</div>
            <div className="text-[15px] font-semibold text-slate-100 mt-1">{p.label}</div>
            <div className={`text-[11px] font-medium mt-1 ${isCurrent ? "text-blue-400" : isComplete ? "text-emerald-500" : "text-slate-600"}`}>
              {isComplete ? "Complete" : isCurrent ? `${daysLeft}d remaining` : "Upcoming"}
            </div>
            <div className="w-full bg-[#1E293B] rounded-full h-1 mt-2">
              <div
                className={`h-1 rounded-full ${isComplete ? "bg-emerald-500" : "bg-blue-500"}`}
                style={{ width: `${pct}%` }}
              />
            </div>
          </div>
        );
      })}
    </div>
  );
}

// ── Milestone Phase Renderer ───────────────────────────────────────────────
function MilestonePhase({ label, range, weeks, items }) {
  const allItems = weeks ? weeks.flatMap(w => w.items) : items;
  const doneCount = allItems.filter(i => i.done).length;
  const pct = allItems.length > 0 ? Math.round((doneCount / allItems.length) * 100) : 0;

  return (
    <ModuleCard title={`${label} — ${range}`}>
      <div className="flex items-center gap-3 mb-4 pb-3 border-b border-[#1E293B]">
        <span className="text-[11px] text-slate-500">{doneCount}/{allItems.length} milestones</span>
        <div className="flex-1 bg-[#1E293B] rounded-full h-1.5">
          <div className="bg-blue-500/70 h-1.5 rounded-full" style={{ width: `${pct}%` }} />
        </div>
        <span className="text-[11px] text-blue-400 tabular-nums font-medium">{pct}%</span>
      </div>

      {weeks ? (
        <div className="space-y-4">
          {weeks.map(week => (
            <div key={week.label}>
              <h4 className="text-[12px] font-semibold text-slate-300 mb-2">{week.label}</h4>
              <div className="space-y-1.5 ml-1">
                {week.items.map(item => (
                  <div key={item.id} className="flex items-center gap-2.5 py-1">
                    <input type="checkbox" defaultChecked={item.done} className="accent-emerald-500" />
                    <span className="text-[12px] text-slate-300 flex-1">{item.task}</span>
                    <span className="text-[10px] text-slate-600 flex-shrink-0">{item.owner}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="space-y-1.5">
          {items.map(item => (
            <div key={item.id} className="flex items-center gap-2.5 py-1">
              <input type="checkbox" defaultChecked={item.done} className="accent-emerald-500" />
              <span className="text-[12px] text-slate-300 flex-1">{item.task}</span>
              <span className="text-[10px] text-slate-600 flex-shrink-0">{item.owner}</span>
            </div>
          ))}
        </div>
      )}
    </ModuleCard>
  );
}

// ── Handoff Tracker ────────────────────────────────────────────────────────
function HandoffTracker({ handoff, setHandoff }) {
  const transferred = handoff.filter(h => h.status === "Transferred").length;
  const allDone = transferred === handoff.length;

  return (
    <ModuleCard title="Handoff Tracker">
      {allDone && (
        <div className="bg-emerald-500/5 border border-emerald-500/15 rounded-lg p-4 mb-4">
          <div className="flex items-center gap-2">
            <span className="text-emerald-500 text-[15px]">&#127881;</span>
            <span className="text-[15px] font-semibold text-emerald-500">Full Ejection Complete</span>
          </div>
          <p className="text-[11px] text-slate-500 mt-1">All operational areas have been transferred to the CEO.</p>
        </div>
      )}
      <div className="overflow-x-auto">
        <table className="w-full text-[12px]">
          <thead>
            <tr className="border-b border-[#1E293B]">
              {["Area", "Current Owner", "Target Owner", "Transfer Status"].map(h => (
                <th key={h} className="text-left py-2 px-2 text-[11px] text-slate-500 font-medium uppercase tracking-[0.06em]">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {handoff.map((row, i) => (
              <tr key={row.id} className="border-b border-[#1E293B]/50">
                <td className="py-2.5 px-2 text-slate-200 font-medium">{row.area}</td>
                <td className="py-2.5 px-2 text-slate-400">{row.currentOwner}</td>
                <td className="py-2.5 px-2 text-slate-400">{row.targetOwner}</td>
                <td className="py-2.5 px-2">
                  <select
                    value={row.status}
                    onChange={e => {
                      const updated = [...handoff];
                      updated[i] = { ...updated[i], status: e.target.value };
                      setHandoff(updated);
                    }}
                    className={`text-[11px] px-2 py-1 rounded-full border font-medium bg-transparent cursor-pointer focus:outline-none ${HANDOFF_BADGE[row.status] || ""}`}
                  >
                    {["Not Started", "In Progress", "Transferred"].map(s => <option key={s}>{s}</option>)}
                  </select>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="mt-3 pt-3 border-t border-[#1E293B] text-[11px] text-slate-500 tabular-nums">
        {transferred}/{handoff.length} areas transferred
      </div>
    </ModuleCard>
  );
}

// ── Will's Involvement Tracker ─────────────────────────────────────────────
function InvolvementTracker({ daysSinceStart }) {
  const currentPct = 60; // current ejection score inverted
  const expectedPct = involvementTrend.find(p => p.day >= daysSinceStart)?.pct ?? 60;
  const behindPace = currentPct > expectedPct + 10;

  return (
    <ModuleCard title="Will's Involvement Tracker">
      <div className="flex items-start justify-between mb-4">
        <div>
          <div className="text-[11px] text-slate-500 uppercase tracking-[0.06em] mb-1">Current Involvement</div>
          <div className="text-[28px] font-semibold tabular-nums text-amber-500">{currentPct}%</div>
          <div className="text-[11px] text-slate-600 mt-1">Target by day 90: 0%</div>
        </div>
        {behindPace && (
          <div className="bg-amber-500/5 border border-amber-500/15 rounded-lg px-3 py-2">
            <span className="text-[11px] text-amber-500 font-medium">Ejection pace behind schedule</span>
          </div>
        )}
      </div>
      <ResponsiveContainer width="100%" height={160}>
        <LineChart data={involvementTrend}>
          <CartesianGrid strokeDasharray="3 3" stroke={GRID_STROKE} />
          <XAxis dataKey="day" tick={AXIS_TICK} tickFormatter={v => `D${v}`} />
          <YAxis domain={[0, 70]} tick={AXIS_TICK} tickFormatter={v => `${v}%`} />
          <Tooltip contentStyle={TOOLTIP_STYLE} formatter={v => [`${v}%`, "Involvement"]} />
          <ReferenceLine y={0} stroke="#10b981" strokeDasharray="4 4" strokeOpacity={0.5} label={{ value: "0% Target", fill: "#10b981", fontSize: 10, position: "right" }} />
          <Line type="monotone" dataKey="pct" stroke="#f59e0b" strokeWidth={2} dot={{ fill: "#f59e0b", r: 3 }} />
        </LineChart>
      </ResponsiveContainer>
    </ModuleCard>
  );
}

// ═══════════════════════════════════════════════════════════════════════════
// MAIN PAGE EXPORT
// ═══════════════════════════════════════════════════════════════════════════

export default function CEOOnboardingTracker({ onBack }) {
  const offerAccepted = ceoHire.checklist.find(s => s.id === "offer")?.complete || false;
  const [mode, setMode] = useState(offerAccepted ? "post-hire" : "pre-hire");
  const [expandedStep, setExpandedStep] = useState(null);
  const [offerStatus, setOfferStatus] = useState(checklistDetail.offer.status);
  const [handoff, setHandoff] = useState(initialHandoff);

  // Post-hire mock state
  const postHireCeoName = "Marcus Rivera";
  const postHireStartDate = "2026-05-01";
  const daysSinceStart = Math.max(0, daysBetween(postHireStartDate, "2026-03-25"));
  const currentPhase = daysSinceStart <= 30 ? "Foundation Phase" : daysSinceStart <= 60 ? "Ownership Phase" : "Independence Phase";
  const allMilestoneItems = [
    ...milestones.phase1.weeks.flatMap(w => w.items),
    ...milestones.phase2.items,
    ...milestones.phase3.items,
  ];
  const milestoneDone = allMilestoneItems.filter(i => i.done).length;
  const milestoneProgress = Math.round((milestoneDone / allMilestoneItems.length) * 100);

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
        Back to CEO Dashboard
      </button>

      {/* Mode Toggle */}
      <div className="flex items-center gap-2">
        <button
          onClick={() => setMode("pre-hire")}
          className={`text-[12px] font-medium px-4 py-2 rounded transition-colors ${
            mode === "pre-hire" ? "bg-blue-600 text-white" : "bg-[#1E293B] text-slate-400 hover:text-slate-200"
          }`}
        >
          Pre-Hire
        </button>
        <button
          onClick={() => setMode("post-hire")}
          className={`text-[12px] font-medium px-4 py-2 rounded transition-colors ${
            mode === "post-hire" ? "bg-emerald-600 text-white" : "bg-[#1E293B] text-slate-400 hover:text-slate-200"
          }`}
        >
          Post-Hire (30/60/90)
        </button>
        <span className="text-[10px] text-slate-600 ml-2">Toggle for planning — mode switches automatically when offer is accepted</span>
      </div>

      {/* ════ PRE-HIRE MODE ════ */}
      {mode === "pre-hire" && (
        <>
          <PreHireHeader />

          {/* Expandable Checklist */}
          <ModuleCard title="Hire Checklist">
            <div className="space-y-2">
              {ceoHire.checklist.map((step, i) => (
                <ChecklistStep
                  key={step.id}
                  step={step}
                  index={i}
                  expanded={expandedStep === i}
                  onToggle={() => setExpandedStep(expandedStep === i ? null : i)}
                >
                  {step.id === "jd" && <JDDetail />}
                  {step.id === "pipeline" && <PipelineDetail candidates={initialCandidates} />}
                  {step.id === "interviews" && <InterviewsDetail interviews={initialInterviews} candidates={initialCandidates} />}
                  {step.id === "offer" && <OfferDetail offerStatus={offerStatus} setOfferStatus={setOfferStatus} />}
                  {step.id === "start" && <StartDateDetail />}
                </ChecklistStep>
              ))}
            </div>
          </ModuleCard>

          {/* Kanban + Role Requirements */}
          <CandidatePipeline candidates={initialCandidates} />
          <RoleRequirementsPanel />
        </>
      )}

      {/* ════ POST-HIRE MODE ════ */}
      {mode === "post-hire" && (
        <>
          <PostHireHeader
            ceoName={postHireCeoName}
            startDate={postHireStartDate}
            daysSinceStart={daysSinceStart}
            currentPhase={currentPhase}
            progress={milestoneProgress}
          />

          <PhaseOverviewStrip daysSinceStart={daysSinceStart} />

          {/* 30-day */}
          <MilestonePhase
            label={milestones.phase1.label}
            range={milestones.phase1.range}
            weeks={milestones.phase1.weeks}
          />

          {/* 60-day */}
          <MilestonePhase
            label={milestones.phase2.label}
            range={milestones.phase2.range}
            items={milestones.phase2.items}
          />

          {/* 90-day */}
          <MilestonePhase
            label={milestones.phase3.label}
            range={milestones.phase3.range}
            items={milestones.phase3.items}
          />

          {/* Handoff Tracker */}
          <HandoffTracker handoff={handoff} setHandoff={setHandoff} />

          {/* Will's Involvement */}
          <InvolvementTracker daysSinceStart={daysSinceStart} />
        </>
      )}
    </div>
  );
}
