import { useState } from 'react';
import ModuleCard from '../../components/ModuleCard';
import { activityFeed } from '../../data/csDataV2';

const ACTION_TYPE_STYLES = {
  client_contacted: 'bg-blue-500/8 text-blue-400 border-blue-500/15',
  issue_resolved: 'bg-emerald-500/8 text-emerald-500 border-emerald-500/15',
  status_changed: 'bg-amber-500/8 text-amber-500 border-amber-500/15',
  onboarding_moved: 'bg-purple-500/8 text-purple-400 border-purple-500/15',
};

const ACTION_LABELS = {
  client_contacted: 'Contacted',
  issue_resolved: 'Resolved',
  status_changed: 'Status Change',
  onboarding_moved: 'Onboarding',
};

const ACTOR_COLORS = {
  Bria: 'text-purple-400',
  Nick: 'text-blue-400',
  Christian: 'text-teal-400',
};

function ActionIcon({ icon }) {
  const iconClass = "text-[13px]";
  if (icon === 'phone') return <span className={iconClass}>P</span>;
  if (icon === 'check') return <span className={iconClass}>C</span>;
  if (icon === 'alert') return <span className={iconClass}>A</span>;
  if (icon === 'arrow') return <span className={iconClass}>R</span>;
  return <span className={iconClass}>*</span>;
}

function formatTime(isoTimestamp) {
  const d = new Date(isoTimestamp);
  return d.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' });
}

function relativeTime(isoTimestamp) {
  const now = new Date('2026-03-24T17:00:00Z');
  const d = new Date(isoTimestamp);
  const diffMs = now - d;
  const diffMin = Math.round(diffMs / 60000);
  if (diffMin < 60) return `${diffMin}m ago`;
  const diffHr = Math.round(diffMin / 60);
  if (diffHr < 24) return `${diffHr}h ago`;
  return formatTime(isoTimestamp);
}

function isToday(isoTimestamp) {
  return isoTimestamp.startsWith('2026-03-24');
}

function isYesterday(isoTimestamp) {
  return isoTimestamp.startsWith('2026-03-23');
}

export default function TeamActivityFeed() {
  const [showAll, setShowAll] = useState(false);
  const [search, setSearch] = useState('');

  const sorted = [...activityFeed].sort(
    (a, b) => new Date(b.timestamp) - new Date(a.timestamp),
  );

  const filtered = search.trim()
    ? sorted.filter(a => {
        const q = search.toLowerCase();
        return a.clientName.toLowerCase().includes(q) || a.actor.toLowerCase().includes(q);
      })
    : sorted;

  const displayLimit = showAll ? filtered.length : 25;
  const displayed = filtered.slice(0, displayLimit);

  const todayItems = displayed.filter(a => isToday(a.timestamp));
  const yesterdayItems = displayed.filter(a => isYesterday(a.timestamp));

  function FeedItem({ item }) {
    const actorColor = ACTOR_COLORS[item.actor] || 'text-slate-300';
    const tagStyle = ACTION_TYPE_STYLES[item.actionType] || 'bg-[#1E293B] text-slate-300 border-[#1E293B]';
    const label = ACTION_LABELS[item.actionType] || item.actionType;
    const showRelative = isToday(item.timestamp);

    return (
      <div className="flex gap-3 py-2.5 border-b border-[#1E293B]/50 last:border-0">
        <div className="w-7 flex items-start justify-center pt-0.5 shrink-0 text-slate-500">
          <ActionIcon icon={item.icon} actionType={item.actionType} />
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-center justify-between gap-2 mb-0.5">
            <div className="flex items-center gap-1.5 min-w-0">
              <span className={`text-[11px] font-semibold ${actorColor}`}>{item.actor}</span>
              <span className="text-slate-500 text-[11px]">\u2192</span>
              <span className="text-[11px] font-medium text-white truncate">{item.clientName}</span>
            </div>
            <span className="text-[10px] text-slate-500 shrink-0 tabular-nums">
              {showRelative ? relativeTime(item.timestamp) : formatTime(item.timestamp)}
            </span>
          </div>
          <p className="text-[11px] text-slate-400 leading-relaxed">{item.detail}</p>
          <span className={`inline-block mt-1 text-[10px] px-2 py-0.5 rounded-full border font-medium ${tagStyle}`}>
            {label}
          </span>
        </div>
      </div>
    );
  }

  return (
    <ModuleCard title="Team Activity Feed">
      {/* Search */}
      <div className="flex items-center gap-3 mb-4">
        <div className="relative flex-1 max-w-xs">
          <svg className="absolute left-2.5 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-slate-500 pointer-events-none" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
          <input
            type="text"
            placeholder="Search by client or team member\u2026"
            value={search}
            onChange={e => { setSearch(e.target.value); setShowAll(false); }}
            className="pl-8 pr-3 py-1.5 text-[11px] bg-[#1E293B] text-slate-300 border border-[#1E293B] rounded placeholder-slate-500 focus:outline-none focus:border-slate-500 w-full"
          />
        </div>
        {search.trim() && (
          <span className="text-[11px] text-slate-500">{filtered.length} result{filtered.length !== 1 ? 's' : ''}</span>
        )}
      </div>

      <div className="max-h-[600px] overflow-y-auto pr-1">
        {/* Today */}
        {todayItems.length > 0 && (
          <div className="mb-1">
            <div className="text-[11px] text-slate-500 uppercase tracking-[0.06em] font-medium mb-2 sticky top-0 bg-[#111827] py-1">
              Today
            </div>
            {todayItems.map(item => (
              <FeedItem key={item.id} item={item} />
            ))}
          </div>
        )}

        {/* Yesterday */}
        {yesterdayItems.length > 0 && (
          <div className="mt-4">
            <div className="text-[11px] text-slate-500 uppercase tracking-[0.06em] font-medium mb-2 sticky top-0 bg-[#111827] py-1">
              Yesterday
            </div>
            {yesterdayItems.map(item => (
              <FeedItem key={item.id} item={item} />
            ))}
          </div>
        )}

        {!showAll && filtered.length > 25 && (
          <button
            onClick={() => setShowAll(true)}
            className="w-full text-[11px] text-slate-400 hover:text-white mt-3 py-2 text-center transition-colors"
          >
            Show more ({filtered.length - 25} remaining)
          </button>
        )}
      </div>
    </ModuleCard>
  );
}
