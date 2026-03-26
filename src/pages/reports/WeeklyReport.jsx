import { useState, useRef, useEffect } from "react";
import {
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip,
  ResponsiveContainer, ReferenceLine, BarChart, Bar, Cell,
} from "recharts";
import ModuleCard from "../../components/ModuleCard";
import {
  allWeeklyReports, weeks, currentWeekId,
  getWeekReport, getWeekMeta, generateActionItems,
  formatTelegramReport,
} from "../../data/weeklyReportData";
import { sendMessage } from "../../integrations/telegram/telegramService";
import { formatCurrency } from "../../utils/formatters";
import { TOOLTIP_STYLE, GRID_STROKE, AXIS_TICK } from "../../utils/formatters";
import { useKPIConfig } from "../../config/kpiConfig";

// ── Status config ────────────────────────────────────────────────────────────
const STATUS = {
  green: { bg: "bg-emerald-500/10", border: "border-emerald-500/30", text: "text-emerald-400", dot: "bg-emerald-500" },
  amber: { bg: "bg-amber-500/10", border: "border-amber-500/30", text: "text-amber-400", dot: "bg-amber-500" },
  red:   { bg: "bg-red-500/10", border: "border-red-500/30", text: "text-red-400", dot: "bg-red-500" },
};

const TEAM_STATUS = {
  green: { badge: "bg-emerald-500/8 text-emerald-500 border-emerald-500/15", label: "On Track" },
  amber: { badge: "bg-amber-500/8 text-amber-500 border-amber-500/15", label: "Needs Attention" },
  red:   { badge: "bg-red-500/8 text-red-500 border-red-500/15", label: "Off Target" },
};

// ── Helpers ──────────────────────────────────────────────────────────────────
function pct(a, b) { return b > 0 ? Math.round((a / b) * 100) : 0; }
function delta(a, b) { return a - b; }
function sign(n) { return n > 0 ? "+" : ""; }

function TrendArrow({ value }) {
  if (value > 0) return <span className="text-emerald-400 text-[11px] font-medium">{sign(value)}{value}</span>;
  if (value < 0) return <span className="text-red-400 text-[11px] font-medium">{value}</span>;
  return <span className="text-slate-500 text-[11px]">—</span>;
}

function SectionDivider({ id, label }) {
  return (
    <div id={id} className="flex items-center gap-3 pt-2">
      <h2 className="text-[13px] font-semibold text-slate-300 whitespace-nowrap">{label}</h2>
      <div className="flex-1 h-px bg-[#1E293B]" />
    </div>
  );
}

function Flag({ type, children }) {
  const s = type === "red" ? "bg-red-500/8 border-red-500/20 text-red-400" : "bg-amber-500/8 border-amber-500/20 text-amber-400";
  return (
    <div className={`px-3 py-2 rounded border text-[11px] leading-relaxed ${s}`}>
      {children}
    </div>
  );
}

// ── Print stylesheet injection ───────────────────────────────────────────────
function injectPrintStyles() {
  if (document.getElementById("weekly-report-print-style")) return;
  const style = document.createElement("style");
  style.id = "weekly-report-print-style";
  style.textContent = `
    @media print {
      nav, .dashboard-nav, button, .no-print, input, textarea { display: none !important; }
      body { background: white !important; color: #1e293b !important; -webkit-print-color-adjust: exact !important; print-color-adjust: exact !important; }
      * { color-adjust: exact !important; -webkit-print-color-adjust: exact !important; print-color-adjust: exact !important; }
      .print-break { page-break-before: always; }
      .bg-\\[\\#111827\\], .bg-\\[\\#0F172A\\] { background: #f8fafc !important; border-color: #e2e8f0 !important; }
      .bg-slate-900, .min-h-screen { background: white !important; }
      .max-w-\\[1400px\\] { max-width: 100% !important; }
      .text-slate-100, .text-slate-200, .text-slate-300 { color: #1e293b !important; }
      .text-slate-400 { color: #475569 !important; }
      .text-slate-500, .text-slate-600 { color: #64748b !important; }
      .text-emerald-400, .text-emerald-500 { color: #059669 !important; }
      .text-amber-400, .text-amber-500 { color: #d97706 !important; }
      .text-red-400, .text-red-500 { color: #dc2626 !important; }
      .text-blue-400 { color: #2563eb !important; }
      .border-\\[\\#1E293B\\] { border-color: #e2e8f0 !important; }
      div[class*="ModuleCard"], div[class*="rounded-lg"] { page-break-inside: avoid; }
      @page { margin: 1.5cm; size: A4; }
      @page :first { margin-top: 1cm; }
    }
  `;
  document.head.appendChild(style);
}

// ══════════════════════════════════════════════════════════════════════════════
// MAIN COMPONENT
// ══════════════════════════════════════════════════════════════════════════════
export default function WeeklyReport({ onBack }) {
  const cfg = useKPIConfig();
  const [activeWeekId, setActiveWeekId] = useState(currentWeekId);
  const [showHistory, setShowHistory] = useState(false);
  const [checkedActions, setCheckedActions] = useState({});
  const [customActions, setCustomActions] = useState([]);
  const [newActionText, setNewActionText] = useState("");
  const [telegramSending, setTelegramSending] = useState(false);
  const [telegramSent, setTelegramSent] = useState(false);
  const [reportViewed, setReportViewed] = useState(true);
  const printRef = useRef(null);

  // Mark report as viewed this week (clears Monday badge)
  useEffect(() => {
    const now = new Date();
    const monday = new Date(now);
    monday.setDate(now.getDate() - ((now.getDay() + 6) % 7));
    localStorage.setItem("weeklyReportLastViewed", monday.toISOString().split("T")[0]);
  }, []);

  const report = getWeekReport(activeWeekId);
  const weekMeta = getWeekMeta(activeWeekId);
  const weekIdx = weeks.findIndex(w => w.id === activeWeekId);

  if (!report || !weekMeta) return null;

  const r = report.revenue;
  const p = report.pipeline;
  const c = report.clients;
  const mk = report.marketing;
  const t = report.team;
  const f = report.founderEjection;
  const s = STATUS[report.verdict];
  const autoActions = generateActionItems(report);
  const allActions = [...autoActions, ...customActions];
  const onTrack = t.members.filter(m => m.status === "green").length;

  // Week navigation
  function prevWeek() {
    if (weekIdx > 0) setActiveWeekId(weeks[weekIdx - 1].id);
  }
  function nextWeek() {
    if (weekIdx < weeks.length - 1) setActiveWeekId(weeks[weekIdx + 1].id);
  }

  // Telegram
  async function sendToTelegram() {
    setTelegramSending(true);
    const msg = formatTelegramReport(report, weekMeta);
    await sendMessage(null, null, msg);
    setTelegramSending(false);
    setTelegramSent(true);
    setTimeout(() => setTelegramSent(false), 3000);
  }

  // Print
  function handlePrint() {
    injectPrintStyles();
    setTimeout(() => window.print(), 100);
  }

  // Export PDF (same as print)
  function handleExportPDF() {
    injectPrintStyles();
    setTimeout(() => window.print(), 100);
  }

  // Action items
  function toggleAction(idx) {
    setCheckedActions(prev => ({ ...prev, [idx]: !prev[idx] }));
  }
  function addCustomAction() {
    if (!newActionText.trim()) return;
    setCustomActions(prev => [...prev, { text: newActionText.trim(), owner: "—", due: "—" }]);
    setNewActionText("");
  }
  function copyActions() {
    const unchecked = allActions
      .filter((_, i) => !checkedActions[i])
      .map(a => `- ${a.text} — ${a.owner} — ${a.due}`)
      .join("\n");
    navigator.clipboard.writeText(unchecked);
  }

  // Executive summary paragraph
  const summaryParagraph = `REI Transfer closed ${p.closed} deal${p.closed !== 1 ? "s" : ""} this week at an average CPA of $${p.cpa}, ${r.mtd >= r.targetLow ? "on pace" : "behind pace"} for the $${Math.round(r.targetLow / 1000)}K monthly target. ${c.greenCount} of ${c.totalActive} clients are in good health with ${c.redCount} account${c.redCount !== 1 ? "s" : ""} flagged for attention. ${onTrack} of ${t.totalCount} team members are on track this week.`;

  // Revenue trend for mini chart
  const revTrend = allWeeklyReports.map((w, i) => ({
    week: weeks[i]?.label.split(" – ")[0] || `W${i + 1}`,
    revenue: w.revenue.weekRevenue,
  }));

  // Ejection trend for mini chart
  const ejectionTrend = allWeeklyReports.map((w, i) => ({
    week: weeks[i]?.label.split(" – ")[0] || `W${i + 1}`,
    score: w.founderEjection.score,
  }));

  return (
    <div ref={printRef} className="space-y-5">
      {/* ── Back link ──────────────────────────────────────────────────────── */}
      <button
        onClick={onBack}
        className="no-print text-[12px] text-slate-500 hover:text-slate-300 transition-colors flex items-center gap-1"
      >
        <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
        </svg>
        Back
      </button>

      {/* ── HEADER ─────────────────────────────────────────────────────────── */}
      <div className="bg-[#111827] rounded-lg border border-[#1E293B] p-5">
        <div className="flex items-start justify-between flex-wrap gap-4">
          <div>
            <h1 className="text-[20px] font-semibold text-slate-100">Weekly Report</h1>
            <p className="text-[13px] text-slate-500 mt-1">Week of {weekMeta.label}</p>
            <p className="text-[11px] text-slate-600 mt-0.5">
              Generated {new Date(report.generatedAt).toLocaleString("en-US", { month: "short", day: "numeric", year: "numeric", hour: "numeric", minute: "2-digit" })}
            </p>
          </div>

          {/* Week nav */}
          <div className="flex items-center gap-2 no-print">
            <button
              onClick={prevWeek}
              disabled={weekIdx === 0}
              className="p-1.5 rounded border border-[#1E293B] hover:border-slate-600 text-slate-400 hover:text-slate-200 disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
            >
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
              </svg>
            </button>
            <span className="text-[12px] text-slate-400 min-w-[100px] text-center">{weekMeta.label.split(" – ")[0]}</span>
            <button
              onClick={nextWeek}
              disabled={weekIdx === weeks.length - 1}
              className="p-1.5 rounded border border-[#1E293B] hover:border-slate-600 text-slate-400 hover:text-slate-200 disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
            >
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
              </svg>
            </button>
          </div>

          {/* Action buttons */}
          <div className="flex items-center gap-2 no-print">
            <button onClick={handleExportPDF} className="px-3 py-1.5 text-[11px] font-medium rounded border border-[#1E293B] text-slate-400 hover:text-slate-200 hover:border-slate-600 transition-colors">
              Export PDF
            </button>
            <button
              onClick={sendToTelegram}
              disabled={telegramSending}
              className="px-3 py-1.5 text-[11px] font-medium rounded border border-blue-500/30 text-blue-400 hover:bg-blue-500/10 transition-colors disabled:opacity-50"
            >
              {telegramSending ? "Sending..." : telegramSent ? "Sent!" : "Send to Telegram"}
            </button>
            <button onClick={handlePrint} className="px-3 py-1.5 text-[11px] font-medium rounded border border-[#1E293B] text-slate-400 hover:text-slate-200 hover:border-slate-600 transition-colors">
              Print
            </button>
            <button
              onClick={() => setShowHistory(!showHistory)}
              className={`px-3 py-1.5 text-[11px] font-medium rounded border transition-colors ${showHistory ? "border-blue-500/30 text-blue-400 bg-blue-500/10" : "border-[#1E293B] text-slate-400 hover:text-slate-200 hover:border-slate-600"}`}
            >
              History
            </button>
          </div>
        </div>
      </div>

      {/* ── Report History Sidebar ─────────────────────────────────────────── */}
      {showHistory && (
        <div className="bg-[#111827] rounded-lg border border-[#1E293B] p-4 no-print">
          <h3 className="text-[11px] font-semibold text-slate-500 uppercase tracking-[0.08em] mb-3">Report History</h3>
          <div className="space-y-2">
            {[...allWeeklyReports].reverse().map((w) => {
              const wm = getWeekMeta(w.weekId);
              const ws = STATUS[w.verdict];
              const isActive = w.weekId === activeWeekId;
              return (
                <button
                  key={w.weekId}
                  onClick={() => setActiveWeekId(w.weekId)}
                  className={`w-full text-left px-3 py-2.5 rounded border transition-colors ${isActive ? "bg-[#0F172A] border-blue-500/30" : "border-[#1E293B] hover:border-slate-600"}`}
                >
                  <div className="flex items-center gap-2">
                    <span className={`w-2 h-2 rounded-full ${ws.dot}`} />
                    <span className="text-[12px] text-slate-300 font-medium">{wm?.label}</span>
                    {isActive && <span className="text-[10px] text-blue-400 ml-auto">Current</span>}
                  </div>
                  <p className="text-[11px] text-slate-500 mt-1 ml-4">{w.verdictLabel}</p>
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* ── STATUS BANNER ──────────────────────────────────────────────────── */}
      <div className={`rounded-lg border px-5 py-3.5 ${s.bg} ${s.border}`}>
        <div className="flex items-center gap-3">
          <span className={`w-2.5 h-2.5 rounded-full ${s.dot}`} />
          <span className={`text-[14px] font-semibold ${s.text}`}>{report.verdictLabel}</span>
        </div>
      </div>

      {/* ══════════════════════════════════════════════════════════════════════ */}
      {/* SECTION 1 — EXECUTIVE SUMMARY                                        */}
      {/* ══════════════════════════════════════════════════════════════════════ */}
      <SectionDivider id="exec-summary" label="1 — Executive Summary" />

      {/* KPI Tiles */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Revenue */}
        <div className={`bg-[#111827] rounded-lg border p-4 ${r.mtd >= r.targetLow ? "border-emerald-500/20" : r.mtd >= r.targetLow * 0.85 ? "border-amber-500/20" : "border-red-500/20"}`}>
          <p className="text-[10px] text-slate-600 uppercase tracking-[0.06em]">Revenue</p>
          <p className={`text-[28px] font-semibold tabular-nums leading-none mt-1 ${r.mtd >= r.targetLow ? "text-emerald-500" : r.mtd >= r.targetLow * 0.85 ? "text-amber-500" : "text-red-500"}`}>
            {formatCurrency(r.weekRevenue)}
          </p>
          <p className="text-[11px] text-slate-500 mt-1.5">
            MTD {formatCurrency(r.mtd)} / {formatCurrency(r.targetLow)}–{formatCurrency(r.targetHigh)} · <TrendArrow value={delta(r.weekRevenue, r.prevWeekRevenue)} />
          </p>
        </div>

        {/* Pipeline */}
        <div className={`bg-[#111827] rounded-lg border p-4 ${p.cpa <= cfg.cpaTarget ? "border-emerald-500/20" : p.cpa <= cfg.cpaTarget * 1.5 ? "border-amber-500/20" : "border-red-500/20"}`}>
          <p className="text-[10px] text-slate-600 uppercase tracking-[0.06em]">Pipeline</p>
          <p className="text-[28px] font-semibold tabular-nums leading-none mt-1 text-slate-100">
            {p.closed} <span className="text-[14px] text-slate-500">closed</span>
          </p>
          <p className="text-[11px] text-slate-500 mt-1.5">
            {p.newLeads} leads · CPA ${p.cpa} vs ${cfg.cpaTarget}
          </p>
        </div>

        {/* Client Health */}
        <div className={`bg-[#111827] rounded-lg border p-4 ${c.redCount >= 5 ? "border-amber-500/20" : "border-[#1E293B]"}`}>
          <p className="text-[10px] text-slate-600 uppercase tracking-[0.06em]">Client Health</p>
          <p className="text-[28px] font-semibold tabular-nums leading-none mt-1 text-slate-100">
            {c.totalActive}
          </p>
          <p className="text-[11px] text-slate-500 mt-1.5">
            {c.redCount} red · {c.churnRiskAccounts.length} churn risk
          </p>
        </div>

        {/* Team */}
        <div className={`bg-[#111827] rounded-lg border p-4 ${onTrack >= 4 ? "border-emerald-500/20" : onTrack >= 3 ? "border-[#1E293B]" : "border-amber-500/20"}`}>
          <p className="text-[10px] text-slate-600 uppercase tracking-[0.06em]">Team</p>
          <p className="text-[28px] font-semibold tabular-nums leading-none mt-1 text-slate-100">
            {onTrack}<span className="text-[14px] text-slate-500">/{t.totalCount}</span>
          </p>
          <p className="text-[11px] text-slate-500 mt-1.5">
            on track · {t.totalCount - onTrack} need attention
          </p>
        </div>
      </div>

      {/* Summary paragraph */}
      <div className="bg-[#111827] rounded-lg border border-[#1E293B] px-5 py-4">
        <p className="text-[12px] text-slate-300 leading-relaxed">{summaryParagraph}</p>
      </div>

      {/* ══════════════════════════════════════════════════════════════════════ */}
      {/* SECTION 2 — REVENUE & PIPELINE                                       */}
      {/* ══════════════════════════════════════════════════════════════════════ */}
      <SectionDivider id="revenue-pipeline" label="2 — Revenue & Pipeline" />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {/* Revenue Block */}
        <ModuleCard title="Revenue">
          {/* MTD progress */}
          <div className="mb-4">
            <div className="flex justify-between items-center mb-1.5">
              <span className="text-[11px] text-slate-500">MTD Revenue</span>
              <span className="text-[11px] font-medium tabular-nums text-slate-300">{formatCurrency(r.mtd)} / {formatCurrency(r.targetLow)}</span>
            </div>
            <div className="w-full bg-[#1E293B] rounded-full h-2">
              <div className={`h-2 rounded-full ${r.mtd >= r.targetLow ? "bg-emerald-500/70" : "bg-amber-500/70"}`} style={{ width: `${Math.min(pct(r.mtd, r.targetHigh), 100)}%` }} />
            </div>
            <p className="text-[10px] text-slate-600 mt-1">{pct(r.mtd, r.targetLow)}% of minimum target</p>
          </div>

          {/* Q2 progress */}
          <div className="mb-4 pb-4 border-b border-[#1E293B]">
            <div className="flex justify-between items-center mb-1.5">
              <span className="text-[11px] text-slate-500">Q2 Projected</span>
              <span className="text-[11px] font-medium tabular-nums text-slate-300">{formatCurrency(r.q2Projected)} / {formatCurrency(r.q2TargetLow)}</span>
            </div>
            <div className="w-full bg-[#1E293B] rounded-full h-2">
              <div className={`h-2 rounded-full ${r.q2Projected >= r.q2TargetLow ? "bg-emerald-500/70" : "bg-amber-500/70"}`} style={{ width: `${Math.min(pct(r.q2Projected, r.q2TargetHigh), 100)}%` }} />
            </div>
          </div>

          {/* WoW change */}
          <div className="flex items-center gap-3 mb-4 pb-4 border-b border-[#1E293B]">
            <span className="text-[11px] text-slate-500">Week-over-Week</span>
            <TrendArrow value={delta(r.weekRevenue, r.prevWeekRevenue)} />
            <span className="text-[11px] text-slate-500">({formatCurrency(r.prevWeekRevenue)} → {formatCurrency(r.weekRevenue)})</span>
          </div>

          {/* Revenue by source */}
          <div className="space-y-2">
            <p className="text-[10px] text-slate-600 uppercase tracking-[0.06em]">Revenue by Source</p>
            {r.bySource.map(src => (
              <div key={src.name} className="flex items-center justify-between">
                <span className="text-[12px] text-slate-400">{src.name}</span>
                <div className="flex items-center gap-2">
                  <span className="text-[12px] text-slate-300 tabular-nums">{formatCurrency(src.value)}</span>
                  <span className="text-[10px] text-slate-600">{src.pct}%</span>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-3 pt-3 border-t border-[#1E293B]">
            <span className="text-[11px] text-slate-500">Attribution tracked: <span className={r.attributionTracked >= 80 ? "text-emerald-400" : "text-amber-400"}>{r.attributionTracked}%</span></span>
          </div>
        </ModuleCard>

        {/* Pipeline Block */}
        <ModuleCard title="Pipeline">
          {/* Funnel */}
          <div className="flex items-center justify-between mb-4 pb-4 border-b border-[#1E293B]">
            {[
              { label: "Leads", val: p.newLeads },
              { label: "Booked", val: p.booked },
              { label: "Showed", val: p.showed },
              { label: "Closed", val: p.closed },
            ].map((stage, i, arr) => (
              <div key={stage.label} className="flex items-center gap-2">
                <div className="text-center">
                  <p className="text-[18px] font-semibold tabular-nums text-slate-200">{stage.val}</p>
                  <p className="text-[10px] text-slate-500">{stage.label}</p>
                </div>
                {i < arr.length - 1 && (
                  <div className="flex flex-col items-center mx-1">
                    <span className="text-[9px] tabular-nums text-slate-500 mb-0.5">{pct(arr[i + 1].val, stage.val)}%</span>
                    <svg className="w-3 h-3 text-slate-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                    </svg>
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* CPA / Show-up / Conversion */}
          <div className="space-y-2 mb-4 pb-4 border-b border-[#1E293B]">
            <div className="flex items-center justify-between">
              <span className="text-[11px] text-slate-500">CPA</span>
              <div className="flex items-center gap-2">
                <span className={`text-[12px] tabular-nums font-medium ${p.cpa <= cfg.cpaTarget ? "text-emerald-400" : "text-amber-400"}`}>${p.cpa}</span>
                <span className="text-[10px] text-slate-600">prev ${p.cpaPrev} · target ${cfg.cpaTarget}</span>
              </div>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-[11px] text-slate-500">Show-Up Rate</span>
              <div className="flex items-center gap-2">
                <span className={`text-[12px] tabular-nums font-medium ${p.showUpRate >= cfg.showUpRateTarget ? "text-emerald-400" : "text-amber-400"}`}>{p.showUpRate}%</span>
                <span className="text-[10px] text-slate-600">prev {p.showUpPrev}% · target {cfg.showUpRateTarget}%</span>
              </div>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-[11px] text-slate-500">Conversion</span>
              <span className="text-[12px] tabular-nums font-medium text-slate-300">{p.conversionRate}%</span>
            </div>
          </div>

          {/* Deals closed */}
          {p.closedDeals.length > 0 && (
            <div className="mb-4 pb-4 border-b border-[#1E293B]">
              <p className="text-[10px] text-slate-600 uppercase tracking-[0.06em] mb-2">Deals Closed</p>
              {p.closedDeals.map((deal, i) => (
                <div key={i} className="flex items-center justify-between py-1.5">
                  <span className="text-[12px] text-slate-300">{deal.client}</span>
                  <div className="flex items-center gap-2">
                    <span className="text-[12px] text-emerald-400 tabular-nums font-medium">{formatCurrency(deal.value)}</span>
                    <span className="text-[10px] text-slate-600">{deal.source}</span>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Referral deals */}
          {p.referralDeals.length > 0 && (
            <div>
              <p className="text-[10px] text-slate-600 uppercase tracking-[0.06em] mb-2">Referral Deals</p>
              {p.referralDeals.map((rd, i) => (
                <div key={i} className="flex items-center justify-between py-1">
                  <span className="text-[11px] text-slate-400">{rd.source} → {rd.client}</span>
                  <span className="text-[11px] text-emerald-400 tabular-nums">{formatCurrency(rd.value)}</span>
                </div>
              ))}
            </div>
          )}
        </ModuleCard>
      </div>

      {/* Pipeline flags */}
      <div className="space-y-2">
        {p.cpa > 250 && <Flag type="amber">CPA above $250 (${ p.cpa}) — review campaign spend with Kevin.</Flag>}
        {p.showUpRate < 33 && <Flag type="amber">Show-up rate below 33% ({p.showUpRate}%) — investigate lead quality and follow-up process.</Flag>}
        {p.founderAssisted > 0 && <Flag type="red">Founder assisted on {p.founderAssisted} close(s) this week. Target: 0. Review with Nick.</Flag>}
      </div>

      {/* ══════════════════════════════════════════════════════════════════════ */}
      {/* SECTION 3 — CLIENT HEALTH                                            */}
      {/* ══════════════════════════════════════════════════════════════════════ */}
      <SectionDivider id="client-health" label="3 — Client Health" />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {/* Health Summary */}
        <ModuleCard title="Health Summary">
          <div className="grid grid-cols-4 gap-3 mb-4 pb-4 border-b border-[#1E293B]">
            {[
              { label: "Green", count: c.greenCount, color: "text-emerald-500" },
              { label: "Yellow", count: c.yellowCount, color: "text-amber-500" },
              { label: "Red", count: c.redCount, color: "text-red-500" },
              { label: "Onboarding", count: c.onboardingCount, color: "text-blue-400" },
            ].map(h => (
              <div key={h.label} className="text-center">
                <p className={`text-[20px] font-semibold tabular-nums ${h.color}`}>{h.count}</p>
                <p className="text-[10px] text-slate-600">{h.label}</p>
              </div>
            ))}
          </div>

          <div className="flex items-center gap-4 mb-3">
            <span className="text-[11px] text-slate-500">Net Health Movement</span>
            <span className="text-[11px] text-emerald-400">{c.healthMovement.improved} improved</span>
            <span className="text-[11px] text-red-400">{c.healthMovement.declined} declined</span>
          </div>

          {c.wentRed.length > 0 && (
            <div className="mb-2">
              <span className="text-[10px] text-red-400 uppercase">Went Red:</span>
              <span className="text-[11px] text-slate-400 ml-2">{c.wentRed.join(", ")}</span>
            </div>
          )}
          {c.wentGreen.length > 0 && (
            <div>
              <span className="text-[10px] text-emerald-400 uppercase">Went Green:</span>
              <span className="text-[11px] text-slate-400 ml-2">{c.wentGreen.join(", ")}</span>
            </div>
          )}
          {c.redOver7Days && c.redOver7Days.length > 0 && (
            <div className="mt-2">
              <Flag type="red">Red 7+ days: {c.redOver7Days.join(", ")} — escalation review required.</Flag>
            </div>
          )}
        </ModuleCard>

        {/* Onboarding & Churn */}
        <ModuleCard title="Onboarding & Churn Risk">
          {c.completedOnboarding.length > 0 && (
            <div className="mb-3 pb-3 border-b border-[#1E293B]">
              <p className="text-[10px] text-emerald-400 uppercase mb-1">Completed Onboarding</p>
              {c.completedOnboarding.map((name, i) => (
                <p key={i} className="text-[11px] text-slate-400">{name}</p>
              ))}
            </div>
          )}

          {c.inOnboarding.length > 0 && (
            <div className="mb-3 pb-3 border-b border-[#1E293B]">
              <p className="text-[10px] text-slate-500 uppercase mb-1">Currently Onboarding</p>
              {c.inOnboarding.map((ob, i) => (
                <div key={i} className="flex items-center justify-between py-1">
                  <span className={`text-[11px] ${ob.daysElapsed > cfg.onboardingTimeDays ? "text-amber-400" : "text-slate-400"}`}>{ob.name}</span>
                  <span className="text-[10px] text-slate-600">{ob.daysElapsed}d — {ob.stage}</span>
                </div>
              ))}
            </div>
          )}

          {c.overdueOnboarding && c.overdueOnboarding.length > 0 && (
            <div className="mb-3 pb-3 border-b border-[#1E293B] space-y-2">
              {c.overdueOnboarding.map((ob, i) => (
                <Flag key={i} type="amber">Overdue: {ob.name} — {ob.daysElapsed} days in {ob.stage} (target: {cfg.onboardingTimeDays} days)</Flag>
              ))}
            </div>
          )}

          {c.churnRiskAccounts.length > 0 && (
            <div>
              <p className="text-[10px] text-amber-400 uppercase mb-1">Churn Risk ({cfg.churnRiskWindowStart}–{cfg.churnRiskWindowEnd} month window)</p>
              <p className="text-[11px] text-slate-400">{c.churnRiskAccounts.join(", ")}</p>
            </div>
          )}

          {c.churnEvents && c.churnEvents.length > 0 && (
            <div className="mt-3 pt-3 border-t border-[#1E293B]">
              <p className="text-[10px] text-red-400 uppercase mb-1">Churn Events This Week</p>
              {c.churnEvents.map((ev, i) => (
                <p key={i} className="text-[11px] text-red-400">{ev}</p>
              ))}
            </div>
          )}
          {(!c.churnEvents || c.churnEvents.length === 0) && (
            <div className="mt-3 pt-3 border-t border-[#1E293B]">
              <p className="text-[10px] text-slate-600 uppercase mb-1">Churn Events</p>
              <p className="text-[11px] text-emerald-400">None this week</p>
            </div>
          )}
        </ModuleCard>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {/* Response Time */}
        <ModuleCard title="Response Time">
          <div className="flex items-center gap-6 mb-3">
            <div>
              <p className={`text-[24px] font-semibold tabular-nums ${c.avgResponseTime <= cfg.responseTimeSeconds ? "text-emerald-500" : "text-amber-500"}`}>{c.avgResponseTime}s</p>
              <p className="text-[10px] text-slate-600">avg this week · target {cfg.responseTimeSeconds}s</p>
            </div>
            <div>
              <p className={`text-[24px] font-semibold tabular-nums ${c.pctWithin30s >= cfg.responseTimeWithinTargetPct ? "text-emerald-500" : "text-amber-500"}`}>{c.pctWithin30s}%</p>
              <p className="text-[10px] text-slate-600">within {cfg.responseTimeSeconds}s · target {cfg.responseTimeWithinTargetPct}%</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-[11px] text-slate-500">vs last week:</span>
            <TrendArrow value={c.prevAvgResponseTime - c.avgResponseTime} />
            <span className="text-[11px] text-slate-500">(lower is better)</span>
          </div>
        </ModuleCard>

        {/* Tickets */}
        <ModuleCard title="Tickets & Escalations">
          <div className="grid grid-cols-3 gap-3 mb-3">
            <div className="text-center">
              <p className="text-[18px] font-semibold tabular-nums text-slate-200">{c.ticketsOpened}</p>
              <p className="text-[10px] text-slate-600">Opened</p>
            </div>
            <div className="text-center">
              <p className="text-[18px] font-semibold tabular-nums text-emerald-400">{c.ticketsResolved}</p>
              <p className="text-[10px] text-slate-600">Resolved</p>
            </div>
            <div className="text-center">
              <p className="text-[18px] font-semibold tabular-nums text-slate-200">{c.ticketsOpen}</p>
              <p className="text-[10px] text-slate-600">Still Open</p>
            </div>
          </div>
          {c.ticketsOver48h > 0 && <Flag type="amber">{c.ticketsOver48h} ticket(s) open over {cfg.ticketResolutionHours} hours.</Flag>}
          {c.founderEscalations > 0 && (
            <div className="mt-2">
              <Flag type="red">{c.founderEscalations} founder escalation(s) this week. Target: 0.</Flag>
            </div>
          )}
        </ModuleCard>
      </div>

      {/* ══════════════════════════════════════════════════════════════════════ */}
      {/* SECTION 4 — MARKETING                                                */}
      {/* ══════════════════════════════════════════════════════════════════════ */}
      <SectionDivider id="marketing" label="4 — Marketing" />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <ModuleCard title="Ad Spend & Pacing">
          <div className="flex items-center gap-6 mb-4 pb-4 border-b border-[#1E293B]">
            <div>
              <p className="text-[11px] text-slate-500">This Week</p>
              <p className="text-[20px] font-semibold tabular-nums text-slate-200">{formatCurrency(mk.totalSpend)}</p>
              <p className="text-[10px] text-slate-600">budget: {formatCurrency(mk.weeklyBudget)}</p>
            </div>
            <div className="flex-1 space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-[11px] text-slate-500">Meta</span>
                <span className="text-[11px] tabular-nums text-slate-400">{formatCurrency(mk.metaSpend)}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-[11px] text-slate-500">YouTube</span>
                <span className="text-[11px] tabular-nums text-slate-400">{formatCurrency(mk.youtubeSpend)}</span>
              </div>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-[11px] text-slate-500">Month pacing:</span>
            <span className={`text-[11px] font-medium px-2 py-0.5 rounded-full border ${mk.monthPacing === "on-track" ? "bg-emerald-500/8 text-emerald-500 border-emerald-500/15" : mk.monthPacing === "behind" ? "bg-amber-500/8 text-amber-500 border-amber-500/15" : "bg-blue-500/8 text-blue-400 border-blue-500/15"}`}>
              {mk.monthPacing === "on-track" ? "On Track" : mk.monthPacing === "behind" ? "Behind" : "Ahead"}
            </span>
          </div>
        </ModuleCard>

        <ModuleCard title="Channel Performance">
          <table className="w-full text-[11px]">
            <thead>
              <tr className="border-b border-[#1E293B]">
                <th className="text-left text-slate-600 pb-2 font-medium">Channel</th>
                <th className="text-right text-slate-600 pb-2 font-medium">Spend</th>
                <th className="text-right text-slate-600 pb-2 font-medium">Leads</th>
                <th className="text-right text-slate-600 pb-2 font-medium">CPA</th>
              </tr>
            </thead>
            <tbody>
              {mk.channels.map(ch => (
                <tr key={ch.name} className="border-b border-[#1E293B]/50">
                  <td className="py-2 text-slate-300">{ch.name}</td>
                  <td className="py-2 text-right tabular-nums text-slate-400">{formatCurrency(ch.spend)}</td>
                  <td className="py-2 text-right tabular-nums text-slate-400">{ch.leads}</td>
                  <td className={`py-2 text-right tabular-nums font-medium ${ch.cpa === 0 ? "text-emerald-400" : ch.cpa <= cfg.cpaTarget ? "text-emerald-400" : ch.cpa <= cfg.cpaTarget * 1.25 ? "text-amber-400" : "text-red-400"}`}>
                    {ch.cpa > 0 ? `$${ch.cpa}` : "$0"}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </ModuleCard>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <ModuleCard title="CAPI Health">
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2">
              <span className={`w-2 h-2 rounded-full ${mk.capiHealthy ? "bg-emerald-500" : "bg-red-500"}`} />
              <span className="text-[12px] text-slate-300">{mk.capiHealthy ? "All events firing" : "Issues detected"}</span>
            </div>
            <div>
              <span className="text-[11px] text-slate-500">Match rate: </span>
              <span className={`text-[12px] font-medium ${mk.capiMatchRate >= cfg.capiMatchRateMin ? "text-emerald-400" : "text-amber-400"}`}>{mk.capiMatchRate}%</span>
            </div>
            {mk.capiErrors > 0 && <span className="text-[11px] text-red-400">{mk.capiErrors} error(s)</span>}
          </div>
        </ModuleCard>

        <ModuleCard title="Attribution">
          <div className="flex items-center gap-4">
            <div>
              <span className="text-[11px] text-slate-500">Gap: </span>
              <span className={`text-[14px] font-semibold tabular-nums ${mk.attributionGap <= cfg.attributionGapTarget ? "text-emerald-400" : "text-amber-400"}`}>{mk.attributionGap}%</span>
              <span className="text-[11px] text-slate-600 ml-1">untracked</span>
            </div>
            <div>
              <span className="text-[11px] text-slate-500">WoW: </span>
              <TrendArrow value={mk.attributionPrev - mk.attributionGap} />
              <span className="text-[11px] text-slate-500 ml-1">(lower is better)</span>
            </div>
            <div>
              <span className={`text-[10px] px-2 py-0.5 rounded-full border ${mk.attributionOnTrack ? "bg-emerald-500/8 text-emerald-500 border-emerald-500/15" : "bg-amber-500/8 text-amber-500 border-amber-500/15"}`}>
                {mk.attributionOnTrack ? "On track" : "Behind"} for {cfg.attributionGapTarget}% target by end of Q2
              </span>
            </div>
          </div>
          <div className="flex items-center gap-4 mt-3 pt-3 border-t border-[#1E293B]">
            <span className="text-[11px] text-slate-500">Top: <span className="text-emerald-400">{mk.topCampaign.name}</span> (${mk.topCampaign.cpa} CPA)</span>
          </div>
          <div className="mt-1">
            <span className="text-[11px] text-slate-500">Worst: <span className="text-red-400">{mk.worstCampaign.name}</span> (${mk.worstCampaign.cpa} CPA)</span>
          </div>
        </ModuleCard>
      </div>

      {/* ══════════════════════════════════════════════════════════════════════ */}
      {/* SECTION 5 — TEAM SCORECARDS                                          */}
      {/* ══════════════════════════════════════════════════════════════════════ */}
      <SectionDivider id="team" label="5 — Team Scorecards" />

      {/* Team overview strip */}
      <div className="grid grid-cols-5 gap-3">
        {t.members.map(m => {
          const ts = TEAM_STATUS[m.status];
          const diff = m.score - m.prevScore;
          return (
            <div key={m.name} className="bg-[#111827] rounded-lg border border-[#1E293B] p-3 text-center">
              <p className="text-[13px] font-semibold text-slate-200">{m.name}</p>
              <p className={`text-[24px] font-bold tabular-nums leading-none mt-1 ${m.status === "green" ? "text-emerald-500" : m.status === "amber" ? "text-amber-500" : "text-red-500"}`}>
                {m.score}
              </p>
              <span className={`inline-block mt-1.5 px-2 py-0.5 rounded-full text-[10px] font-medium border ${ts.badge}`}>
                {ts.label}
              </span>
              <div className="mt-1">
                <TrendArrow value={diff} />
                <span className="text-[10px] text-slate-600 ml-1">vs last week</span>
              </div>
            </div>
          );
        })}
      </div>

      {/* Individual highlights */}
      <div className="space-y-3">
        {t.members.map(m => {
          const ts = TEAM_STATUS[m.status];
          return (
            <div key={m.name} className="bg-[#111827] rounded-lg border border-[#1E293B] p-4">
              <div className="flex items-center gap-3 mb-2">
                <span className="text-[13px] font-semibold text-slate-200">{m.name}</span>
                <span className={`text-[13px] font-semibold tabular-nums ${m.status === "green" ? "text-emerald-500" : m.status === "amber" ? "text-amber-500" : "text-red-500"}`}>
                  {m.score}
                </span>
                <span className={`px-2 py-0.5 rounded-full text-[10px] font-medium border ${ts.badge}`}>
                  {ts.label}
                </span>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-2 text-[11px]">
                <div>
                  <span className="text-emerald-400">Top win:</span>
                  <span className="text-slate-400 ml-1">{m.topWin}</span>
                </div>
                <div>
                  <span className="text-amber-400">Watch:</span>
                  <span className="text-slate-400 ml-1">{m.watch}</span>
                </div>
              </div>
              {m.latestNote && (
                <div className="mt-2 pt-2 border-t border-[#1E293B]">
                  <span className="text-[10px] text-slate-600">CEO Note:</span>
                  <p className="text-[11px] text-slate-400 mt-0.5 italic">{m.latestNote}</p>
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Critical flags */}
      {t.criticalFlags.length > 0 && (
        <ModuleCard title="Critical Flags">
          <div className="space-y-2">
            {t.criticalFlags.map((flag, i) => (
              <Flag key={i} type="red">
                <span className="font-medium">{flag.name}</span> — {flag.kpi}: {flag.value} (target: {flag.target})
              </Flag>
            ))}
          </div>
        </ModuleCard>
      )}

      {/* ══════════════════════════════════════════════════════════════════════ */}
      {/* SECTION 6 — FOUNDER EJECTION UPDATE                                  */}
      {/* ══════════════════════════════════════════════════════════════════════ */}
      <SectionDivider id="ejection" label="6 — Founder Ejection Update" />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <ModuleCard title="Ejection Progress">
          <div className="flex items-center gap-6 mb-4">
            <div>
              <p className={`text-[36px] font-bold tabular-nums leading-none ${f.score >= 80 ? "text-emerald-500" : f.score >= 60 ? "text-amber-500" : "text-red-500"}`}>
                {f.score}%
              </p>
              <div className="flex items-center gap-1.5 mt-1">
                <TrendArrow value={f.score - f.prevScore} />
                <span className="text-[10px] text-slate-600">vs last week</span>
              </div>
            </div>
            <div className="flex-1 space-y-2 text-[11px]">
              <div className="flex justify-between">
                <span className="text-slate-500">Founder-assisted closes</span>
                <span className={f.founderCloses > 0 ? "text-red-400 font-medium" : "text-emerald-400"}>{f.founderCloses} <span className="text-slate-600">(target: 0)</span></span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Founder escalations</span>
                <span className={f.founderEscalations > 0 ? "text-red-400 font-medium" : "text-emerald-400"}>{f.founderEscalations} <span className="text-slate-600">(target: 0)</span></span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">CEO hire status</span>
                <span className="text-blue-400">{f.ceoHireStep}</span>
              </div>
            </div>
          </div>

          {f.founderInvolvement.length > 0 && (
            <div className="space-y-2 mb-3">
              {f.founderInvolvement.map((note, i) => (
                <Flag key={i} type="amber">{note}</Flag>
              ))}
            </div>
          )}

          <div className="pt-3 border-t border-[#1E293B]">
            <p className="text-[11px] text-slate-400">{f.paceNote}</p>
          </div>
        </ModuleCard>

        <ModuleCard title="Ejection Trend (5 Weeks)">
          <ResponsiveContainer width="100%" height={180}>
            <LineChart data={ejectionTrend}>
              <CartesianGrid strokeDasharray="3 3" stroke={GRID_STROKE} />
              <XAxis dataKey="week" tick={AXIS_TICK} />
              <YAxis domain={[0, 100]} tick={AXIS_TICK} />
              <Tooltip contentStyle={TOOLTIP_STYLE} />
              <ReferenceLine y={80} stroke="#22c55e" strokeDasharray="3 3" strokeOpacity={0.4} />
              <ReferenceLine y={60} stroke="#f59e0b" strokeDasharray="3 3" strokeOpacity={0.4} />
              <Line type="monotone" dataKey="score" stroke="#f59e0b" strokeWidth={2} dot={{ fill: "#f59e0b", r: 3 }} />
            </LineChart>
          </ResponsiveContainer>
        </ModuleCard>
      </div>

      {/* ══════════════════════════════════════════════════════════════════════ */}
      {/* SECTION 7 — ACTION ITEMS                                             */}
      {/* ══════════════════════════════════════════════════════════════════════ */}
      <SectionDivider id="actions" label="7 — Action Items" />

      <ModuleCard title="Action Items">
        <div className="space-y-2 mb-4">
          {allActions.map((item, i) => {
            const checked = !!checkedActions[i];
            return (
              <button
                key={i}
                onClick={() => toggleAction(i)}
                className={`w-full text-left flex items-start gap-3 px-3 py-2.5 rounded border transition-colors ${checked ? "border-[#1E293B]/50 opacity-50" : "border-[#1E293B] hover:border-slate-600"}`}
              >
                <div className={`w-4 h-4 mt-0.5 rounded border flex-shrink-0 flex items-center justify-center transition-colors ${checked ? "bg-emerald-500/20 border-emerald-500/40" : "border-slate-600"}`}>
                  {checked && (
                    <svg className="w-2.5 h-2.5 text-emerald-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                    </svg>
                  )}
                </div>
                <div className="flex-1 min-w-0">
                  <p className={`text-[12px] leading-relaxed ${checked ? "text-slate-600 line-through" : "text-slate-300"}`}>{item.text}</p>
                  <div className="flex items-center gap-3 mt-0.5">
                    <span className="text-[10px] text-slate-600">Owner: {item.owner}</span>
                    <span className="text-[10px] text-slate-600">Due: {item.due}</span>
                  </div>
                </div>
              </button>
            );
          })}
        </div>

        {/* Add custom action */}
        <div className="flex gap-2 mb-3 pt-3 border-t border-[#1E293B]">
          <input
            value={newActionText}
            onChange={e => setNewActionText(e.target.value)}
            onKeyDown={e => e.key === "Enter" && addCustomAction()}
            placeholder="Add a custom action item..."
            className="flex-1 text-[12px] bg-[#0F172A] text-slate-200 border border-[#1E293B] rounded px-3 py-2 focus:outline-none focus:border-slate-500 placeholder-slate-600"
          />
          <button
            onClick={addCustomAction}
            className="px-4 py-2 text-[12px] font-medium bg-blue-600 hover:bg-blue-700 text-white rounded transition-colors"
          >
            Add
          </button>
        </div>

        {/* Copy button */}
        <button
          onClick={copyActions}
          className="no-print text-[11px] text-blue-400 hover:text-blue-300 font-medium transition-colors flex items-center gap-1"
        >
          <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
          </svg>
          Copy Unchecked Items
        </button>
      </ModuleCard>

      {/* ── Revenue Trend (5 Weeks) — bottom of report ────────────────────── */}
      <ModuleCard title="Weekly Revenue Trend">
        <ResponsiveContainer width="100%" height={160}>
          <BarChart data={revTrend}>
            <CartesianGrid strokeDasharray="3 3" stroke={GRID_STROKE} />
            <XAxis dataKey="week" tick={AXIS_TICK} />
            <YAxis tick={AXIS_TICK} />
            <Tooltip contentStyle={TOOLTIP_STYLE} formatter={(val) => formatCurrency(val)} />
            <Bar dataKey="revenue" radius={[4, 4, 0, 0]}>
              {revTrend.map((entry, i) => (
                <Cell key={i} fill={i === revTrend.length - 1 ? "#60a5fa" : "#334155"} />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </ModuleCard>

      {/* Print footer */}
      <div className="hidden print:block text-center text-[10px] text-slate-500 pt-4 border-t border-[#1E293B]">
        REI Transfer — Weekly Report — {weekMeta.label} — Generated {new Date(report.generatedAt).toLocaleDateString("en-US")}
      </div>
    </div>
  );
}
