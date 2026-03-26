import ModuleCard from '../../components/ModuleCard';
import KpiCard from '../../components/KpiCard';
import { getRepStats, getNickEarningsPace, getBriaTriageStats, getFounderInvolvement } from '../../data/salesPipelineData';
import { formatCurrency, formatPercent } from '../../utils/formatters';
import { useKPIConfig } from '../../config/kpiConfig';

export default function RepPerformance() {
  const cfg = useKPIConfig();
  const nickStats = getRepStats('nick');
  const nickEarnings = getNickEarningsPace();
  const briaStats = getBriaTriageStats();
  const founderInvolvement = getFounderInvolvement();

  const earningsMin = cfg.nickEarningsMin;
  const earningsMax = cfg.nickEarningsMax;
  const earningsPct = Math.min(100, Math.round((nickEarnings.projected / earningsMin) * 100));

  return (
    <ModuleCard title="Rep Performance">
      {/* Nick Section */}
      <div className="mb-5 pb-5 border-b border-[#1E293B]">
        <div className="flex items-center gap-2 mb-4">
          <span className="text-[13px] font-semibold text-white">Nick</span>
          <span className="text-[10px] px-2 py-0.5 rounded border bg-emerald-500/8 border-emerald-500/15 text-emerald-500 font-medium">Primary Closer</span>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-4">
          <KpiCard label="Total Calls" value={nickStats.totalCalls} status="neutral" />
          <KpiCard
            label="Show Rate"
            value={formatPercent(nickStats.showRate)}
            status={nickStats.showRate >= 40 ? 'good' : nickStats.showRate >= 30 ? 'warning' : 'bad'}
          />
          <KpiCard
            label="Deals Closed"
            value={nickStats.dealsClosed}
            status={nickStats.dealsClosed >= cfg.monthlyNewClientsMin ? 'good' : nickStats.dealsClosed >= 5 ? 'warning' : 'bad'}
          />
          <KpiCard
            label="Revenue Closed"
            value={formatCurrency(nickStats.revenueClosed)}
            status={nickStats.revenueClosed >= 70000 ? 'good' : 'warning'}
          />
        </div>

        {/* Earnings pace progress bar */}
        <div>
          <div className="flex items-baseline justify-between mb-1.5">
            <span className="text-[11px] text-slate-500 uppercase tracking-[0.06em]">Earnings Pace</span>
            <span className={`text-[15px] font-semibold tabular-nums ${nickEarnings.projected >= earningsMin ? 'text-emerald-500' : 'text-amber-500'}`}>
              {formatCurrency(nickEarnings.projected)} projected
            </span>
          </div>
          <div className="relative h-3 bg-[#1E293B] rounded-full overflow-hidden">
            <div
              className={`h-full rounded-full transition-all ${nickEarnings.projected >= earningsMin ? 'bg-emerald-500' : 'bg-amber-500'}`}
              style={{ width: `${earningsPct}%` }}
            />
          </div>
          <div className="flex justify-between mt-1">
            <span className="text-[10px] text-slate-500 tabular-nums">{formatCurrency(nickEarnings.earned)} earned</span>
            <span className="text-[10px] text-slate-500 tabular-nums">
              ${(earningsMin / 1000).toFixed(0)}K–${(earningsMax / 1000).toFixed(0)}K target
            </span>
          </div>
        </div>
      </div>

      {/* Bria Section */}
      <div className="mb-5 pb-5 border-b border-[#1E293B]">
        <div className="flex items-center gap-2 mb-3">
          <span className="text-[13px] font-semibold text-white">Bria</span>
          <span className="text-[10px] px-2 py-0.5 rounded border bg-purple-500/8 border-purple-500/15 text-purple-500 font-medium">Triage Backup</span>
        </div>

        <div className="flex items-center gap-6">
          <div>
            <div className="text-[11px] text-slate-500 uppercase tracking-[0.06em] mb-0.5">Leads Triaged</div>
            <div className="text-[15px] font-semibold text-white tabular-nums">{briaStats.totalTriaged}</div>
          </div>
          <div>
            <div className="text-[11px] text-slate-500 uppercase tracking-[0.06em] mb-0.5">Booked from Triage</div>
            <div className="text-[15px] font-semibold text-white tabular-nums">{briaStats.bookedFromTriage}</div>
          </div>
          <div>
            <div className="text-[11px] text-slate-500 uppercase tracking-[0.06em] mb-0.5">Triage-to-Booked Rate</div>
            <div className={`text-[15px] font-semibold tabular-nums ${briaStats.conversionRate >= 60 ? 'text-emerald-500' : briaStats.conversionRate >= 40 ? 'text-amber-500' : 'text-red-500'}`}>
              {briaStats.conversionRate}%
            </div>
          </div>
        </div>
      </div>

      {/* Founder Section */}
      <div>
        <div className="flex items-center gap-2 mb-3">
          <span className="text-[13px] font-semibold text-white">Will</span>
          <span className="text-[10px] px-2 py-0.5 rounded border bg-slate-500/8 border-slate-500/15 text-slate-400 font-medium">Founder</span>
        </div>

        {founderInvolvement.count > 0 ? (
          <div className="bg-amber-500/5 border border-amber-500/15 rounded-lg p-4">
            <div className="flex items-center gap-2 mb-1">
              <span className="text-amber-500 text-[13px]">⚠</span>
              <span className="text-[13px] font-semibold text-amber-500">
                {founderInvolvement.count} close{founderInvolvement.count !== 1 ? 's' : ''} assisted this month
              </span>
            </div>
            <div className="text-[11px] text-slate-500 mb-2">Target: 0 founder involvement</div>
            {founderInvolvement.leads.map(l => (
              <div key={l.id} className="text-[12px] text-slate-300 mt-1">
                • {l.businessName} — <span className="tabular-nums">{formatCurrency(l.dealValue)}</span>
              </div>
            ))}
          </div>
        ) : (
          <div className="bg-emerald-500/5 border border-emerald-500/15 rounded-lg p-4">
            <div className="flex items-center gap-2">
              <span className="text-emerald-500 text-[13px]">✓</span>
              <span className="text-[13px] font-semibold text-emerald-500">
                Zero founder involvement this month
              </span>
            </div>
            <div className="text-[11px] text-slate-500 mt-1">Goal achieved — Nick handling all closes independently</div>
          </div>
        )}
      </div>
    </ModuleCard>
  );
}
