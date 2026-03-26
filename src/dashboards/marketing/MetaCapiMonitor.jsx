import ModuleCard from '../../components/ModuleCard';
import { capiEventMapping } from '../../data/marketingData';
import { useKPIConfig } from '../../config/kpiConfig';

const STATUS_STYLES = {
  active: { bg: 'bg-emerald-500/5', border: 'border-emerald-500/15', text: 'text-emerald-500', dot: 'bg-emerald-500', label: 'Active' },
  warning: { bg: 'bg-amber-500/5', border: 'border-amber-500/15', text: 'text-amber-500', dot: 'bg-amber-500', label: 'Warning' },
  inactive: { bg: 'bg-[#1E293B]/50', border: 'border-[#1E293B]', text: 'text-slate-500', dot: 'bg-slate-500', label: 'Inactive' },
};

function timeAgo(dateStr) {
  if (!dateStr) return '—';
  const diff = new Date('2026-03-24T16:00:00') - new Date(dateStr);
  const hours = Math.floor(diff / 3600000);
  if (hours < 1) return 'Just now';
  if (hours < 24) return `${hours}h ago`;
  const days = Math.floor(hours / 24);
  return `${days}d ago`;
}

export default function MetaCapiMonitor() {
  const cfg = useKPIConfig();
  const matchRateMin = cfg.capiMatchRateMin;
  const activeEvents = capiEventMapping.filter(e => e.status === 'active');
  const avgMatchRate = activeEvents.length > 0
    ? Math.round(activeEvents.reduce((s, e) => s + e.matchRate, 0) / activeEvents.length)
    : 0;
  const totalEvents24h = capiEventMapping.reduce((s, e) => s + e.eventsLast24h, 0);
  const totalEvents7d = capiEventMapping.reduce((s, e) => s + e.eventsLast7d, 0);
  const hasErrors = capiEventMapping.some(e => e.error);

  return (
    <ModuleCard title="Meta CAPI Monitor">
      {/* Summary KPIs */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-5">
        <div className="bg-[#0F172A] rounded-lg p-3">
          <div className="text-[11px] text-slate-500 uppercase tracking-[0.06em] mb-1">Active Events</div>
          <div className="text-xl font-semibold text-emerald-500 tabular-nums">{activeEvents.length}/{capiEventMapping.length}</div>
        </div>
        <div className="bg-[#0F172A] rounded-lg p-3">
          <div className="text-[11px] text-slate-500 uppercase tracking-[0.06em] mb-1">Avg Match Rate</div>
          <div className={`text-xl font-semibold tabular-nums ${avgMatchRate >= matchRateMin ? 'text-emerald-500' : 'text-amber-500'}`}>{avgMatchRate}%</div>
        </div>
        <div className="bg-[#0F172A] rounded-lg p-3">
          <div className="text-[11px] text-slate-500 uppercase tracking-[0.06em] mb-1">Events (24h)</div>
          <div className="text-xl font-semibold text-white tabular-nums">{totalEvents24h}</div>
        </div>
        <div className={`rounded-lg p-3 ${hasErrors ? 'bg-amber-500/5 border border-amber-500/15' : 'bg-[#0F172A]'}`}>
          <div className="text-[11px] text-slate-500 uppercase tracking-[0.06em] mb-1">Health</div>
          <div className={`text-xl font-semibold ${hasErrors ? 'text-amber-500' : 'text-emerald-500'}`}>
            {hasErrors ? 'Issues' : 'Healthy'}
          </div>
        </div>
      </div>

      {/* Event Mapping Table */}
      <div className="space-y-2">
        {capiEventMapping.map(event => {
          const style = STATUS_STYLES[event.status] || STATUS_STYLES.inactive;
          return (
            <div key={event.pipelineStage} className={`bg-[#0F172A] rounded-lg p-3 border ${style.border}`}>
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-2">
                  <span className={`w-2 h-2 rounded-full ${style.dot}`} />
                  <span className="text-[13px] font-semibold text-white">{event.pipelineStage}</span>
                  <span className="text-[11px] text-slate-500">→</span>
                  <span className={`text-[13px] font-mono ${event.metaEvent ? 'text-blue-400' : 'text-slate-500'}`}>
                    {event.metaEvent || 'Not configured'}
                  </span>
                </div>
                <span className={`text-[11px] px-2 py-0.5 rounded-full font-medium border ${style.bg} ${style.border} ${style.text}`}>
                  {style.label}
                </span>
              </div>

              <div className="text-[11px] text-slate-500 mb-2">{event.description}</div>

              <div className="flex items-center gap-4 text-[11px]">
                {event.matchRate !== null && (
                  <span className={`tabular-nums ${event.matchRate >= matchRateMin ? 'text-emerald-500' : 'text-amber-500'}`}>
                    Match: {event.matchRate}%
                  </span>
                )}
                <span className="text-slate-500">
                  Last fired: {timeAgo(event.lastFired)}
                </span>
                <span className="text-slate-500 tabular-nums">
                  24h: {event.eventsLast24h} &middot; 7d: {event.eventsLast7d}
                </span>
              </div>

              {event.error && (
                <div className="mt-2 text-[11px] text-amber-500 bg-amber-500/5 rounded px-2.5 py-1.5 border border-amber-500/15">
                  {event.error}
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Integration Info */}
      <div className="mt-4 pt-3 border-t border-[#1E293B]">
        <div className="flex items-center justify-between">
          <span className="text-[11px] text-slate-500">Integration maintained by Davis &middot; Custom CRM → Meta Conversion API</span>
          <span className="text-[11px] text-slate-500 tabular-nums">Total events (7d): {totalEvents7d}</span>
        </div>
      </div>
    </ModuleCard>
  );
}
