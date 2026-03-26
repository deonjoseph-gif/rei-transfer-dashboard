import ModuleCard from '../../components/ModuleCard';
import { formatCurrencyFull } from '../../utils/formatters';
import { getWeeklySummary } from '../../data/marketingData';

const ACTION_STYLES = {
  scale: { bg: 'bg-emerald-500/5', border: 'border-emerald-500/15', text: 'text-emerald-500', icon: '↑', label: 'SCALE' },
  pause: { bg: 'bg-red-500/5', border: 'border-red-500/15', text: 'text-red-500', icon: '⏸', label: 'PAUSE' },
  test: { bg: 'bg-blue-500/5', border: 'border-blue-500/15', text: 'text-blue-400', icon: '⚡', label: 'TEST' },
};

export default function WeeklyOptimizationSummary() {
  const summary = getWeeklySummary();

  const cpaColor = summary.cpaDirection === 'improving' ? 'text-emerald-500' : 'text-red-500';
  const cpaArrow = summary.cpaDirection === 'improving' ? '↓' : '↑';

  return (
    <ModuleCard title="Weekly Optimization Summary">
      <div className="text-[11px] text-slate-500 mb-4">Monday Morning Review &middot; Week of March 17–23, 2026</div>

      {/* Key Metrics Row */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-5">
        <div className="bg-[#0F172A] rounded-lg p-3">
          <div className="text-[11px] text-slate-500 uppercase tracking-[0.06em] mb-1">Last Week Spend</div>
          <div className="text-xl font-semibold text-white tabular-nums">{formatCurrencyFull(summary.lastWeekSpend)}</div>
        </div>
        <div className="bg-[#0F172A] rounded-lg p-3">
          <div className="text-[11px] text-slate-500 uppercase tracking-[0.06em] mb-1">Cost/Appointment</div>
          <div className={`text-xl font-semibold tabular-nums ${cpaColor}`}>
            {formatCurrencyFull(summary.lastWeekCPA)}
          </div>
          <div className={`text-[11px] tabular-nums ${cpaColor}`}>
            {cpaArrow} vs {formatCurrencyFull(summary.trailingAvgCPA)} avg
          </div>
        </div>
        <div className="bg-[#0F172A] rounded-lg p-3">
          <div className="text-[11px] text-slate-500 uppercase tracking-[0.06em] mb-1">Booked / Showed</div>
          <div className="text-xl font-semibold text-white tabular-nums">{summary.lastWeekBooked} / {summary.lastWeekShowed}</div>
          <div className="text-[11px] text-slate-500 tabular-nums">{summary.lastWeekClosedWon} closed won</div>
        </div>
        <div className="bg-[#0F172A] rounded-lg p-3">
          <div className="text-[11px] text-slate-500 uppercase tracking-[0.06em] mb-1">Revenue</div>
          <div className="text-xl font-semibold text-emerald-500 tabular-nums">{formatCurrencyFull(summary.lastWeekRevenue)}</div>
        </div>
      </div>

      {/* Best & Worst Campaigns */}
      <div className="grid grid-cols-2 gap-3 mb-5">
        {summary.bestCampaign && (
          <div className="bg-emerald-500/5 border border-emerald-500/15 rounded-lg p-3">
            <div className="text-[11px] text-slate-500 uppercase tracking-[0.06em] mb-1">Best Campaign</div>
            <div className="text-[13px] font-semibold text-white truncate">{summary.bestCampaign.name}</div>
            <div className="flex items-center gap-2 mt-1">
              <span className="text-[11px] text-slate-500">{summary.bestCampaign.platform}</span>
              <span className="text-[11px] text-emerald-500 tabular-nums">CPA: {formatCurrencyFull(summary.bestCampaign.cpa)}</span>
            </div>
          </div>
        )}
        {summary.worstCampaign && (
          <div className="bg-red-500/5 border border-red-500/15 rounded-lg p-3">
            <div className="text-[11px] text-slate-500 uppercase tracking-[0.06em] mb-1">Worst Campaign</div>
            <div className="text-[13px] font-semibold text-white truncate">{summary.worstCampaign.name}</div>
            <div className="flex items-center gap-2 mt-1">
              <span className="text-[11px] text-slate-500">{summary.worstCampaign.platform}</span>
              <span className="text-[11px] text-red-500 tabular-nums">CPA: {formatCurrencyFull(summary.worstCampaign.cpa)}</span>
            </div>
          </div>
        )}
      </div>

      {/* Recommended Actions */}
      {summary.recommendations.length > 0 && (
        <div className="border-t border-[#1E293B] pt-4">
          <h3 className="text-[11px] text-slate-500 uppercase tracking-[0.06em] font-medium mb-3">Recommended Actions</h3>
          <div className="space-y-2">
            {summary.recommendations.map((rec, i) => {
              const style = ACTION_STYLES[rec.action] || ACTION_STYLES.test;
              return (
                <div key={i} className={`flex items-start gap-3 rounded-lg p-3 border ${style.bg} ${style.border}`}>
                  <span className={`text-[13px] font-semibold ${style.text} shrink-0`}>{style.icon}</span>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-0.5">
                      <span className={`text-[11px] font-semibold uppercase ${style.text}`}>{style.label}</span>
                      <span className="text-[11px] text-slate-500">{rec.platform}</span>
                    </div>
                    <div className="text-[12px] font-semibold text-white truncate">{rec.campaign}</div>
                    <div className="text-[11px] text-slate-500 mt-0.5">{rec.reason}</div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </ModuleCard>
  );
}
