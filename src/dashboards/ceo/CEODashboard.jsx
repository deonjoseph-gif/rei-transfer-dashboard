import { ceoDashboardData as d } from "../../data/ceoDashboardData";
import DashboardHeader from "../../components/DashboardHeader";
import Sparkline from "../../components/Sparkline";
import RevenueOverview from "./modules/RevenueOverview";
import Q2Progress from "./modules/Q2Progress";
import SalesSnapshot from "./modules/SalesSnapshot";
import ClientHealthSummary from "./modules/ClientHealthSummary";
import MarketingEfficiency from "./modules/MarketingEfficiency";
import TeamPulse from "./modules/TeamPulse";
import CEOHireReadiness from "./modules/CEOHireReadiness";
import OpenIssues from "./modules/OpenIssues";
import { formatCurrency } from "../../utils/formatters";
import { useKPIConfig } from "../../config/kpiConfig";

function HeroKpi({ label, value, sub, status, sparkData, onClick }) {
  const border = {
    good: "border-emerald-500/20",
    warning: "border-amber-500/20",
    bad: "border-red-500/20",
    neutral: "border-[#1E293B]",
  };
  const text = {
    good: "text-emerald-500",
    warning: "text-amber-500",
    bad: "text-red-500",
    neutral: "text-slate-100",
  };

  const Wrapper = onClick ? "button" : "div";

  return (
    <Wrapper
      onClick={onClick}
      className={`bg-[#111827] rounded-lg border p-4 ${border[status] || border.neutral} ${onClick ? "cursor-pointer hover:bg-[#1a2236] transition-colors text-left w-full group" : ""}`}
    >
      <div className="flex items-center justify-between mb-2">
        <span className="text-[11px] text-slate-500 uppercase tracking-[0.06em]">
          {label}
        </span>
        <div className="flex items-center gap-2">
          {sparkData && (
            <Sparkline
              data={sparkData}
              width={48}
              height={16}
              color={text[status]?.replace("text-", "#") || "#64748B"}
            />
          )}
          {onClick && (
            <svg className="w-3 h-3 text-slate-600 group-hover:text-blue-400 transition-colors" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
            </svg>
          )}
        </div>
      </div>
      <div className={`text-[32px] font-semibold tabular-nums leading-none ${text[status] || text.neutral}`}>
        {value}
      </div>
      {sub && (
        <div className="text-[11px] text-slate-600 mt-2.5 leading-relaxed">{sub}</div>
      )}
    </Wrapper>
  );
}

function FounderEjectionBar({ sales, openIssues, ceoHire }) {
  const cfg = useKPIConfig();
  const closesScore =
    sales.dealsClosedThisMonth > 0
      ? Math.round(
          ((sales.dealsClosedThisMonth - sales.founderAssistedCloses) /
            sales.dealsClosedThisMonth) *
            100
        )
      : 100;
  const escalationsScore =
    openIssues.total > 0
      ? Math.round(
          ((openIssues.total - openIssues.requiresFounder) / openIssues.total) * 100
        )
      : 100;
  const checklistScore = Math.round(
    (ceoHire.completedCount / ceoHire.totalCount) * 100
  );

  const pct = Math.round(
    closesScore * 0.4 + escalationsScore * 0.4 + checklistScore * 0.2
  );

  const onTrack = cfg.scorecardOnTrackThreshold;
  const needsAttn = cfg.scorecardNeedsAttentionThreshold;

  const barColor =
    pct >= onTrack ? "bg-emerald-500" : pct >= needsAttn ? "bg-amber-500" : "bg-red-500";
  const textColor =
    pct >= onTrack ? "text-emerald-400" : pct >= needsAttn ? "text-amber-400" : "text-red-400";
  const sublabel =
    pct >= onTrack
      ? "On Track to Eject"
      : pct >= needsAttn
      ? "In Progress"
      : "High Founder Dependency";

  return (
    <div className="bg-[#111827] rounded-lg border border-[#1E293B] px-5 py-3.5 mb-6">
      <div className="flex items-center justify-between mb-2">
        <span className="text-[11px] font-semibold text-slate-500 uppercase tracking-[0.08em]">
          Founder Ejection Progress
        </span>
        <span className={`text-[15px] font-semibold tabular-nums ${textColor}`}>
          {pct}%
        </span>
      </div>
      <div className="w-full bg-[#1E293B] rounded-full h-2.5">
        <div
          className={`h-2.5 rounded-full opacity-80 transition-all ${barColor}`}
          style={{ width: `${pct}%` }}
        />
      </div>
      <div className="flex items-center justify-between mt-2">
        <span className={`text-[11px] font-medium ${textColor}`}>{sublabel}</span>
        <span className="text-[11px] text-slate-600">
          Closes: {closesScore}% · Issues: {escalationsScore}% · CEO Hire: {checklistScore}%
        </span>
      </div>
    </div>
  );
}

export default function CEODashboard({ onNavigate }) {
  const cfg = useKPIConfig();
  const { revenue, sales, clients, openIssues, ceoHire, team, marketing, q2 } = d;

  const revenueMin = cfg.monthlyRevenueMin;
  const revenueMax = cfg.monthlyRevenueMax;
  const cpaTarget  = cfg.cpaTarget;

  const revStatus =
    revenue.currentMTD >= revenueMin
      ? "good"
      : revenue.currentMTD >= revenueMin * 0.85
      ? "warning"
      : "bad";

  const cpaStatus =
    sales.costPerQualifiedAppt <= cpaTarget
      ? "good"
      : sales.costPerQualifiedAppt <= cpaTarget * 1.5
      ? "warning"
      : "bad";

  const founderTotal = sales.founderAssistedCloses + openIssues.requiresFounder;
  const founderStatus =
    founderTotal === 0 ? "good" : founderTotal <= 3 ? "warning" : "bad";

  return (
    <>
      <DashboardHeader lastUpdated={d.lastUpdated} />

      {/* ── Hero KPI strip ── */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <HeroKpi
          label="Revenue MTD"
          value={formatCurrency(revenue.currentMTD)}
          sub={`$${revenueMin / 1000}K–$${revenueMax / 1000}K target · ${Math.round((revenue.currentMTD / revenueMin) * 100)}% of min`}
          status={revStatus}
          sparkData={revenue.trailing.map((t) => t.revenue)}
          onClick={() => onNavigate("sales")}
        />
        <HeroKpi
          label="Active Clients"
          value={String(clients.totalActive)}
          sub={`${clients.health.red} critical · ${clients.health.yellow} at risk · ${clients.churnRiskCount} in churn window`}
          status={clients.health.red >= 5 ? "warning" : "neutral"}
          onClick={() => onNavigate("cs")}
        />
        <HeroKpi
          label="Cost / Appt"
          value={formatCurrency(sales.costPerQualifiedAppt)}
          sub={`Target: <$${cpaTarget} · ${Math.round((sales.costPerQualifiedAppt / cpaTarget - 1) * 100)}% over`}
          status={cpaStatus}
          onClick={() => onNavigate("sales")}
        />
        <HeroKpi
          label="Founder Dependencies"
          value={String(founderTotal)}
          sub={`${sales.founderAssistedCloses} assisted closes · ${openIssues.requiresFounder} escalated issues · target: 0`}
          status={founderStatus}
        />
      </div>

      {/* ── Founder Ejection Progress ── */}
      <FounderEjectionBar sales={sales} openIssues={openIssues} ceoHire={ceoHire} />

      {/* ── Main module grid ── */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <div className="lg:col-span-2">
          <RevenueOverview data={revenue} onNavigate={() => onNavigate("sales")} />
        </div>
        <div>
          <SalesSnapshot data={sales} onNavigate={() => onNavigate("sales")} />
        </div>

        <div className="lg:col-span-3">
          <Q2Progress data={q2} />
        </div>

        <div>
          <ClientHealthSummary data={clients} onNavigate={() => onNavigate("cs")} />
        </div>
        <div>
          <MarketingEfficiency data={marketing} onNavigate={() => onNavigate("marketing")} />
        </div>
        <div>
          <CEOHireReadiness data={ceoHire} onNavigate={onNavigate} />
        </div>

        <div className="lg:col-span-2">
          <TeamPulse data={team} onNavigate={onNavigate} />
        </div>
        <div>
          <OpenIssues data={openIssues} onNavigate={() => onNavigate("cs")} />
        </div>
      </div>
    </>
  );
}
