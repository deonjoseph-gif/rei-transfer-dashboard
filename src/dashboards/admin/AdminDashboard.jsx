import { useState } from 'react';
import ModuleCard from '../../components/ModuleCard';
import {
  taskAuditData,
  bookingsData,
  transcriptionFeed,
  teamAvailability,
} from '../../data/adminData';

// ─── Task Audit Panel ─────────────────────────────────────────────────────────
function TaskAuditPanel() {
  const [filter, setFilter] = useState('all');

  const STATUS_CONFIG = {
    open:        { label: 'Open',        color: 'bg-amber-500/10 text-amber-400 border-amber-500/20' },
    in_progress: { label: 'In Progress', color: 'bg-blue-500/10 text-blue-400 border-blue-500/20' },
    complete:    { label: 'Complete',    color: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20' },
  };

  const PRIORITY_CONFIG = {
    high:   { dot: 'bg-red-500',    label: 'High' },
    medium: { dot: 'bg-amber-500',  label: 'Med' },
    low:    { dot: 'bg-slate-500',  label: 'Low' },
  };

  const MODULE_COLORS = {
    'Admin':            'text-amber-400',
    'Client Success':   'text-blue-400',
    'Client Onboarding':'text-purple-400',
    'Sales Pipeline':   'text-emerald-400',
    'Marketing':        'text-rose-400',
    'Operations':       'text-slate-400',
  };

  const filters = ['all', 'open', 'in_progress', 'complete'];
  const filtered = filter === 'all'
    ? taskAuditData
    : taskAuditData.filter(t => t.status === filter);

  const openCount = taskAuditData.filter(t => t.status === 'open').length;
  const inProgressCount = taskAuditData.filter(t => t.status === 'in_progress').length;
  const overdueCount = taskAuditData.filter(t => {
    if (t.status === 'complete') return false;
    return new Date(t.dueDate) < new Date('2026-03-25');
  }).length;

  function formatDate(d) {
    const date = new Date(d + 'T00:00:00');
    return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
  }

  const isOverdue = (task) => task.status !== 'complete' && new Date(task.dueDate) < new Date('2026-03-25');

  return (
    <ModuleCard title="Task Audit">
      {/* Summary row */}
      <div className="flex items-center gap-6 mb-4 pb-4 border-b border-[#1E293B]">
        <div>
          <p className="text-[22px] font-semibold text-slate-100 leading-none">{openCount}</p>
          <p className="text-[11px] text-slate-500 mt-0.5">Open</p>
        </div>
        <div>
          <p className="text-[22px] font-semibold text-blue-400 leading-none">{inProgressCount}</p>
          <p className="text-[11px] text-slate-500 mt-0.5">In Progress</p>
        </div>
        <div>
          <p className={`text-[22px] font-semibold leading-none ${overdueCount > 0 ? 'text-red-400' : 'text-slate-400'}`}>
            {overdueCount}
          </p>
          <p className="text-[11px] text-slate-500 mt-0.5">Overdue</p>
        </div>
        <div className="ml-auto flex gap-1">
          {filters.map(f => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`px-2.5 py-1 text-[11px] rounded transition-colors capitalize ${
                filter === f
                  ? 'bg-blue-600 text-white'
                  : 'text-slate-500 hover:text-slate-300 border border-[#1E293B] hover:border-slate-600'
              }`}
            >
              {f === 'in_progress' ? 'In Progress' : f.charAt(0).toUpperCase() + f.slice(1)}
            </button>
          ))}
        </div>
      </div>

      {/* Task list */}
      <div className="space-y-0">
        {filtered.map((task, i) => {
          const sc = STATUS_CONFIG[task.status];
          const pc = PRIORITY_CONFIG[task.priority];
          const mc = MODULE_COLORS[task.module] || 'text-slate-400';
          const overdue = isOverdue(task);

          return (
            <div
              key={task.id}
              className={`flex items-center gap-4 py-2.5 ${
                i < filtered.length - 1 ? 'border-b border-[#1E293B]/60' : ''
              }`}
            >
              {/* Priority dot */}
              <span className={`w-1.5 h-1.5 rounded-full flex-shrink-0 ${pc.dot}`} title={pc.label} />

              {/* Task ID */}
              <span className="text-[11px] text-slate-600 font-mono w-[62px] flex-shrink-0">{task.id}</span>

              {/* Title */}
              <span className={`text-[12px] flex-1 min-w-0 truncate ${
                task.status === 'complete' ? 'text-slate-600 line-through' : 'text-slate-200'
              }`}>
                {task.title}
              </span>

              {/* Module */}
              <span className={`text-[11px] flex-shrink-0 ${mc}`}>{task.module}</span>

              {/* Due date */}
              <span className={`text-[11px] flex-shrink-0 ${overdue ? 'text-red-400 font-medium' : 'text-slate-500'}`}>
                {overdue ? 'Overdue' : formatDate(task.dueDate)}
              </span>

              {/* Status badge */}
              <span className={`text-[10px] font-medium px-2 py-0.5 rounded border flex-shrink-0 ${sc.color}`}>
                {sc.label}
              </span>

              {/* Source */}
              <span className="text-[10px] text-slate-600 flex-shrink-0">{task.source}</span>
            </div>
          );
        })}
      </div>
    </ModuleCard>
  );
}

// ─── Bookings & Calendar ──────────────────────────────────────────────────────
function BookingsCalendar() {
  const TYPE_CONFIG = {
    interview: { label: 'Interview',   color: 'bg-purple-500/10 text-purple-400 border-purple-500/20' },
    internal:  { label: 'Internal',    color: 'bg-blue-500/10 text-blue-400 border-blue-500/20' },
    client:    { label: 'Client Call', color: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20' },
  };

  const STATUS_CONFIG = {
    confirmed: { dot: 'bg-emerald-500', label: 'Confirmed' },
    tentative: { dot: 'bg-amber-500',   label: 'Tentative' },
  };

  // Group by date
  const grouped = bookingsData.reduce((acc, b) => {
    if (!acc[b.date]) acc[b.date] = [];
    acc[b.date].push(b);
    return acc;
  }, {});

  function formatDateHeader(d) {
    const date = new Date(d + 'T00:00:00');
    const isToday = d === '2026-03-25';
    const label = date.toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' });
    return isToday ? `Today — ${label}` : label;
  }

  return (
    <ModuleCard title="Bookings & Calendar">
      <div className="space-y-5">
        {Object.entries(grouped).map(([date, events]) => (
          <div key={date}>
            <p className={`text-[11px] font-semibold uppercase tracking-[0.08em] mb-2 ${
              date === '2026-03-25' ? 'text-blue-400' : 'text-slate-500'
            }`}>
              {formatDateHeader(date)}
            </p>
            <div className="space-y-2">
              {events.map(event => {
                const tc = TYPE_CONFIG[event.type];
                const sc = STATUS_CONFIG[event.status];
                return (
                  <div
                    key={event.id}
                    className="flex items-center gap-4 p-3 rounded-lg bg-[#0F172A] border border-[#1E293B]"
                  >
                    {/* Time */}
                    <div className="flex-shrink-0 text-right w-[44px]">
                      <p className="text-[12px] font-medium text-slate-300">{event.time}</p>
                      <p className="text-[10px] text-slate-600">{event.duration}m</p>
                    </div>

                    {/* Divider */}
                    <div className="w-px h-8 bg-[#1E293B] flex-shrink-0" />

                    {/* Event info */}
                    <div className="flex-1 min-w-0">
                      <p className="text-[12px] text-slate-200 font-medium truncate">{event.title}</p>
                      <p className="text-[11px] text-slate-500 mt-0.5">
                        {event.attendees.join(', ')} &middot; {event.location}
                      </p>
                    </div>

                    {/* Type badge */}
                    <span className={`text-[10px] font-medium px-2 py-0.5 rounded border flex-shrink-0 ${tc.color}`}>
                      {tc.label}
                    </span>

                    {/* Status */}
                    <div className="flex items-center gap-1.5 flex-shrink-0">
                      <span className={`w-1.5 h-1.5 rounded-full ${sc.dot}`} />
                      <span className="text-[11px] text-slate-500">{sc.label}</span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        ))}
      </div>
    </ModuleCard>
  );
}

// ─── Meeting Transcription Feed ───────────────────────────────────────────────
function TranscriptionFeed() {
  const [expanded, setExpanded] = useState(null);

  function formatDate(d) {
    const date = new Date(d + 'T00:00:00');
    return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
  }

  return (
    <ModuleCard title="Meeting Transcription Feed">
      <div className="space-y-3">
        {transcriptionFeed.map(meeting => {
          const isExpanded = expanded === meeting.id;
          const isPending = meeting.status === 'pending_review';

          return (
            <div
              key={meeting.id}
              className="border border-[#1E293B] rounded-lg overflow-hidden"
            >
              {/* Header row */}
              <button
                className="w-full flex items-center gap-4 px-4 py-3 hover:bg-[#0F172A] transition-colors text-left"
                onClick={() => setExpanded(isExpanded ? null : meeting.id)}
              >
                {/* Status dot */}
                <span className={`w-1.5 h-1.5 rounded-full flex-shrink-0 ${
                  isPending ? 'bg-amber-500 animate-pulse' : 'bg-emerald-500'
                }`} />

                {/* Date */}
                <span className="text-[11px] text-slate-500 flex-shrink-0 w-[56px]">{formatDate(meeting.date)}</span>

                {/* Title */}
                <span className="text-[12px] text-slate-200 font-medium flex-1 min-w-0 truncate">{meeting.title}</span>

                {/* Duration */}
                <span className="text-[11px] text-slate-500 flex-shrink-0">{meeting.duration}</span>

                {/* Attendees count */}
                <span className="text-[11px] text-slate-600 flex-shrink-0">
                  {meeting.attendees.length} attendees
                </span>

                {/* Expand indicator */}
                <svg
                  className={`w-3.5 h-3.5 text-slate-500 flex-shrink-0 transition-transform ${isExpanded ? 'rotate-180' : ''}`}
                  fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}
                >
                  <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                </svg>
              </button>

              {/* Expanded content */}
              {isExpanded && (
                <div className="px-4 pb-4 space-y-4 border-t border-[#1E293B]">
                  {/* Metadata */}
                  <div className="flex items-center gap-4 pt-3">
                    <span className="text-[11px] text-slate-500">
                      Attendees: {meeting.attendees.join(', ')}
                    </span>
                    <span className="text-[11px] text-slate-600">&middot;</span>
                    <span className="text-[11px] text-slate-500">{meeting.source}</span>
                  </div>

                  {/* Summary */}
                  {isPending ? (
                    <div className="flex items-center gap-2 py-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-amber-500 animate-pulse" />
                      <p className="text-[12px] text-amber-400">Transcript processing — available shortly.</p>
                    </div>
                  ) : (
                    <div>
                      <p className="text-[11px] text-slate-500 uppercase tracking-[0.06em] mb-1.5">Summary</p>
                      <p className="text-[12px] text-slate-300 leading-relaxed">{meeting.summary}</p>
                    </div>
                  )}

                  {/* Action items */}
                  {meeting.actionItems.length > 0 && (
                    <div>
                      <p className="text-[11px] text-slate-500 uppercase tracking-[0.06em] mb-2">Action Items</p>
                      <div className="space-y-1.5">
                        {meeting.actionItems.map((item, i) => (
                          <div key={i} className="flex items-start gap-3">
                            <span className="w-1 h-1 rounded-full bg-slate-500 flex-shrink-0 mt-1.5" />
                            <span className="text-[12px] text-slate-300 flex-1">
                              <span className="text-blue-400">{item.owner}</span> — {item.task}
                            </span>
                            <span className="text-[11px] text-slate-500 flex-shrink-0">
                              Due {new Date(item.due + 'T00:00:00').toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              )}
            </div>
          );
        })}
      </div>

      <p className="text-[11px] text-slate-600 mt-4 pt-4 border-t border-[#1E293B]">
        Transcripts ingested via Zoom + ClickUp automation. Action items are auto-extracted and reflected in the Task Audit panel.
        Requires Zapier or native ClickUp-Zoom integration to be active.
      </p>
    </ModuleCard>
  );
}

// ─── Team Availability ────────────────────────────────────────────────────────
function TeamAvailabilityGrid() {
  const STATUS_CONFIG = {
    available:  { dot: 'bg-emerald-500', label: 'Available' },
    in_meeting: { dot: 'bg-amber-500 animate-pulse', label: 'In Meeting' },
    offline:    { dot: 'bg-slate-600',  label: 'Offline' },
  };

  function capacityColor(pct) {
    if (pct >= 90) return 'bg-red-500';
    if (pct >= 75) return 'bg-amber-500';
    return 'bg-emerald-500';
  }

  return (
    <ModuleCard title="Team Availability">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
        {teamAvailability.map(member => {
          const sc = STATUS_CONFIG[member.status];
          return (
            <div
              key={member.id}
              className="p-4 rounded-lg bg-[#0F172A] border border-[#1E293B] space-y-3"
            >
              {/* Name + status */}
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-[13px] font-medium text-slate-200">{member.name}</p>
                  <p className="text-[11px] text-slate-500">{member.role}</p>
                </div>
                <div className="flex items-center gap-1.5">
                  <span className={`w-2 h-2 rounded-full flex-shrink-0 ${sc.dot}`} />
                  <span className="text-[11px] text-slate-400">{sc.label}</span>
                </div>
              </div>

              {/* Current task */}
              <p className="text-[11px] text-slate-400 truncate">
                {member.currentTask}
              </p>

              {/* Capacity bar */}
              <div>
                <div className="flex items-center justify-between mb-1">
                  <span className="text-[10px] text-slate-600 uppercase tracking-[0.06em]">Capacity</span>
                  <span className={`text-[11px] font-medium ${member.capacity >= 90 ? 'text-red-400' : 'text-slate-400'}`}>
                    {member.capacity}%
                  </span>
                </div>
                <div className="h-1.5 rounded-full bg-[#1E293B] overflow-hidden">
                  <div
                    className={`h-full rounded-full transition-all ${capacityColor(member.capacity)}`}
                    style={{ width: `${member.capacity}%` }}
                  />
                </div>
              </div>

              {/* Tasks */}
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <span className="text-[11px] text-slate-500">
                    <span className="text-slate-300 font-medium">{member.tasksOpen}</span> open
                  </span>
                  {member.tasksOverdue > 0 && (
                    <span className="text-[11px] text-red-400">
                      {member.tasksOverdue} overdue
                    </span>
                  )}
                </div>
                {member.nextBlock && (
                  <span className="text-[11px] text-slate-500">
                    Free at {member.nextBlock}
                  </span>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </ModuleCard>
  );
}

// ─── Admin Dashboard ──────────────────────────────────────────────────────────
export default function AdminDashboard() {
  return (
    <div className="space-y-5">
      {/* Page header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-[15px] font-semibold text-slate-200">Admin</h1>
          <p className="text-[12px] text-slate-500 mt-0.5">Read's operations view — tasks, calendar, transcriptions, and team status.</p>
        </div>
        <div className="flex items-center gap-2 text-[11px] text-slate-500">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
          ClickUp synced today at 7:58am
        </div>
      </div>

      {/* Top row: availability + task audit */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        <TeamAvailabilityGrid />
        <TaskAuditPanel />
      </div>

      {/* Bottom row: calendar + transcriptions */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        <BookingsCalendar />
        <TranscriptionFeed />
      </div>
    </div>
  );
}
