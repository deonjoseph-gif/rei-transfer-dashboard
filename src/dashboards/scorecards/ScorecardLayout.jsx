import { useState } from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, ReferenceLine } from 'recharts';
import ModuleCard from '../../components/ModuleCard';
import Sparkline from '../../components/Sparkline';
import { SCORE_WEEKS, CURRENT_WEEK } from '../../data/scorecardData';
import { TOOLTIP_STYLE, GRID_STROKE, AXIS_TICK } from '../../utils/formatters';
import { useKPIConfig } from '../../config/kpiConfig';

// ── Status config ─────────────────────────────────────────────────────────────
const STATUS = {
  green: { dot: 'bg-emerald-500', text: 'text-emerald-500', badge: 'bg-emerald-500/8 border-emerald-500/15 text-emerald-500', label: 'On Track' },
  amber: { dot: 'bg-amber-500',   text: 'text-amber-500',   badge: 'bg-amber-500/8 border-amber-500/15 text-amber-500',     label: 'Needs Attention' },
  red:   { dot: 'bg-red-500',     text: 'text-red-500',     badge: 'bg-red-500/8 border-red-500/15 text-red-500',           label: 'Off Target' },
};

const SPARKLINE_COLORS = { green: '#10b981', amber: '#f59e0b', red: '#ef4444' };

// scoreStatus is computed inside the component using cfg thresholds

const ACTIVITY_COLORS = {
  deal: 'bg-emerald-500', ticket: 'bg-blue-500', escalation: 'bg-red-500',
  health: 'bg-purple-500', onboarding: 'bg-amber-500', activity: 'bg-slate-500',
  optimization: 'bg-cyan-500', fix: 'bg-orange-500', booking: 'bg-indigo-500',
  transcript: 'bg-teal-500', audit: 'bg-violet-500', error: 'bg-red-500',
};

// ── Main Component ────────────────────────────────────────────────────────────
export default function ScorecardLayout({ data, onBack }) {
  const cfg = useKPIConfig();
  const onTrackThreshold = cfg.scorecardOnTrackThreshold;
  const needsAttentionThreshold = cfg.scorecardNeedsAttentionThreshold;
  const [noteText, setNoteText] = useState('');
  const [notes, setNotes] = useState(data.ceoNotes || []);
  const [activeKpi, setActiveKpi] = useState(null);

  const s = STATUS[data.status];
  const scoreDiff = data.overallScore - data.prevWeekScore;
  const trendArrow = scoreDiff > 0 ? 'up' : scoreDiff < 0 ? 'down' : 'flat';

  function addNote() {
    if (!noteText.trim()) return;
    setNotes(prev => [{
      date: new Date().toISOString().split('T')[0],
      author: 'CEO',
      content: noteText.trim(),
    }, ...prev]);
    setNoteText('');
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

      {/* ── HEADER ────────────────────────────────────────────────────────── */}
      <div className="bg-[#111827] rounded-lg border border-[#1E293B] p-5">
        <div className="flex items-start gap-5">
          {/* Avatar */}
          <div className="w-12 h-12 rounded-full bg-[#1E293B] flex items-center justify-center flex-shrink-0">
            <span className="text-[14px] font-bold text-slate-400">{data.initials}</span>
          </div>

          {/* Name + role */}
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-3 flex-wrap">
              <h1 className="text-[17px] font-semibold text-slate-100">{data.name}</h1>
              <span className="text-[12px] text-slate-500">{data.role}</span>
              <span className={`px-2.5 py-0.5 rounded-full text-[11px] font-medium border ${s.badge}`}>
                {s.label}
              </span>
            </div>

            {/* Ramp progress (Bria only) */}
            {data.rampWeek && (
              <div className="mt-2 flex items-center gap-3">
                <span className="text-[11px] text-slate-500">
                  Ramp Progress: Week {data.rampWeek} of {data.rampTotal}
                </span>
                <div className="flex-1 max-w-[200px] h-1.5 rounded-full bg-[#1E293B] overflow-hidden">
                  <div
                    className="h-full rounded-full bg-blue-500"
                    style={{ width: `${(data.rampWeek / data.rampTotal) * 100}%` }}
                  />
                </div>
                <span className="text-[11px] text-blue-400 font-medium">
                  {Math.round((data.rampWeek / data.rampTotal) * 100)}%
                </span>
              </div>
            )}

            {/* Summary line */}
            <p className="text-[12px] text-slate-400 mt-2 leading-relaxed max-w-3xl">{data.summary}</p>
          </div>

          {/* Score */}
          <div className="text-right flex-shrink-0">
            <p className={`text-[36px] font-bold leading-none tabular-nums ${s.text}`}>
              {data.overallScore}
            </p>
            <div className="flex items-center justify-end gap-1.5 mt-1">
              {trendArrow === 'up' && (
                <svg className="w-3 h-3 text-emerald-500" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M5.293 9.707a1 1 0 010-1.414l4-4a1 1 0 011.414 0l4 4a1 1 0 01-1.414 1.414L10 6.414l-3.293 3.293a1 1 0 01-1.414 0z" clipRule="evenodd" />
                </svg>
              )}
              {trendArrow === 'down' && (
                <svg className="w-3 h-3 text-red-500" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M14.707 10.293a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 111.414-1.414L10 13.586l3.293-3.293a1 1 0 011.414 0z" clipRule="evenodd" />
                </svg>
              )}
              {trendArrow === 'flat' && <span className="text-slate-500 text-[11px]">—</span>}
              <span className={`text-[11px] font-medium ${
                scoreDiff > 0 ? 'text-emerald-400' : scoreDiff < 0 ? 'text-red-400' : 'text-slate-500'
              }`}>
                {scoreDiff > 0 ? '+' : ''}{scoreDiff} vs last week
              </span>
            </div>
            <p className="text-[11px] text-slate-600 mt-0.5">Week of {CURRENT_WEEK.label}</p>
          </div>
        </div>

        {data.rampWeek && (
          <div className="mt-3 px-3 py-2 rounded border border-blue-500/15 bg-blue-500/5">
            <p className="text-[11px] text-blue-400">
              Bria is currently ramping. Targets reflect her ramp trajectory, not full independence yet. Expected to be fully independent by end of Q2.
            </p>
          </div>
        )}
      </div>

      {/* ── KPI GRID ──────────────────────────────────────────────────────── */}
      <ModuleCard title="KPI Performance">
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-3">
          {data.kpis.map((kpi, i) => {
            const ks = STATUS[kpi.status];
            const isActive = activeKpi === i;
            return (
              <button
                key={kpi.name}
                onClick={() => setActiveKpi(isActive ? null : i)}
                className={`text-left p-4 rounded-lg border transition-colors ${
                  isActive
                    ? 'bg-[#0F172A] border-blue-500/30'
                    : 'bg-[#0F172A] border-[#1E293B] hover:border-slate-600'
                }`}
              >
                <div className="flex items-start justify-between gap-2">
                  <div className="flex-1 min-w-0">
                    <p className="text-[10px] text-slate-600 uppercase tracking-[0.06em] mb-1">
                      {kpi.name}
                      <span className="text-slate-700 ml-1">({kpi.weight}%)</span>
                    </p>
                    <p className={`text-[22px] font-semibold tabular-nums leading-none ${ks.text}`}>
                      {kpi.displayValue}
                    </p>
                    <p className="text-[11px] text-slate-500 mt-1">Target: {kpi.target}</p>
                  </div>
                  <div className="flex flex-col items-end gap-1">
                    <span className={`px-1.5 py-0.5 rounded text-[10px] font-medium border ${ks.badge}`}>
                      {ks.label}
                    </span>
                    <Sparkline
                      data={kpi.trend}
                      width={56}
                      height={18}
                      color={SPARKLINE_COLORS[kpi.status]}
                    />
                  </div>
                </div>
                {isActive && (
                  <p className="text-[11px] text-slate-400 mt-3 pt-3 border-t border-[#1E293B] leading-relaxed">
                    {kpi.note}
                  </p>
                )}
                {/* CRM Automation checklist (Christian only) */}
                {isActive && kpi.automations && (
                  <div className="mt-2 space-y-1">
                    {kpi.automations.map(a => (
                      <div key={a.name} className="flex items-center gap-2">
                        <span className={`w-1.5 h-1.5 rounded-full flex-shrink-0 ${
                          a.status === 'healthy' ? 'bg-emerald-500' : 'bg-red-500'
                        }`} />
                        <span className="text-[11px] text-slate-400">{a.name}</span>
                      </div>
                    ))}
                  </div>
                )}
              </button>
            );
          })}
        </div>
      </ModuleCard>

      {/* ── ACTIVITY FEED + HISTORICAL PERFORMANCE ────────────────────── */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        {/* Activity Feed */}
        <ModuleCard title="Weekly Activity Feed">
          <div className="space-y-0">
            {data.activityFeed.map((item, i) => (
              <div
                key={i}
                className={`flex items-start gap-3 py-2.5 ${
                  i < data.activityFeed.length - 1 ? 'border-b border-[#1E293B]/50' : ''
                }`}
              >
                <span className={`w-1.5 h-1.5 rounded-full flex-shrink-0 mt-1.5 ${
                  ACTIVITY_COLORS[item.type] || 'bg-slate-500'
                }`} />
                <div className="flex-1 min-w-0">
                  <p className="text-[12px] text-slate-300 leading-relaxed">{item.action}</p>
                </div>
                <span className="text-[10px] text-slate-600 flex-shrink-0 whitespace-nowrap">
                  {new Date(item.date + 'T00:00:00').toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
                </span>
              </div>
            ))}
          </div>
        </ModuleCard>

        {/* Historical Performance */}
        <ModuleCard title="6-Week Score Trend">
          <ResponsiveContainer width="100%" height={200}>
            <LineChart data={SCORE_WEEKS.map((week, i) => ({
              week,
              score: data.weeklyScores[i],
            }))}>
              <CartesianGrid strokeDasharray="3 3" stroke={GRID_STROKE} />
              <XAxis dataKey="week" tick={AXIS_TICK} />
              <YAxis domain={[0, 100]} tick={AXIS_TICK} />
              <Tooltip contentStyle={TOOLTIP_STYLE} />
              <ReferenceLine y={onTrackThreshold} stroke="#22c55e" strokeDasharray="3 3" strokeOpacity={0.4} />
              <ReferenceLine y={needsAttentionThreshold} stroke="#f59e0b" strokeDasharray="3 3" strokeOpacity={0.4} />
              <Line
                type="monotone"
                dataKey="score"
                stroke={SPARKLINE_COLORS[data.status]}
                strokeWidth={2}
                dot={{ fill: SPARKLINE_COLORS[data.status], r: 3 }}
              />
            </LineChart>
          </ResponsiveContainer>
          <div className="flex items-center gap-4 mt-3 pt-3 border-t border-[#1E293B]">
            <div className="flex items-center gap-1.5">
              <span className="w-6 h-px bg-emerald-500/40" style={{ borderTop: '1px dashed #22c55e' }} />
              <span className="text-[10px] text-slate-600">{onTrackThreshold}+ On Track</span>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="w-6 h-px bg-amber-500/40" style={{ borderTop: '1px dashed #f59e0b' }} />
              <span className="text-[10px] text-slate-600">{needsAttentionThreshold}+ Needs Attention</span>
            </div>
          </div>
        </ModuleCard>
      </div>

      {/* ── CEO NOTES ─────────────────────────────────────────────────── */}
      <ModuleCard title="CEO Notes">
        {/* Input */}
        <div className="flex gap-3 mb-4 pb-4 border-b border-[#1E293B]">
          <textarea
            value={noteText}
            onChange={e => setNoteText(e.target.value)}
            placeholder={`Add a weekly note for ${data.name}...`}
            rows={2}
            className="flex-1 text-[12px] bg-[#0F172A] text-slate-200 border border-[#1E293B] rounded px-3 py-2 focus:outline-none focus:border-slate-500 placeholder-slate-600 resize-none"
          />
          <button
            onClick={addNote}
            className="px-4 py-2 text-[12px] font-medium bg-blue-600 hover:bg-blue-700 text-white rounded transition-colors self-end"
          >
            Add Note
          </button>
        </div>

        {/* Notes list */}
        <div className="space-y-3">
          {notes.map((note, i) => (
            <div key={i} className="p-3 rounded-lg bg-[#0F172A] border border-[#1E293B]">
              <div className="flex items-center gap-2 mb-1.5">
                <span className="text-[11px] font-medium text-slate-300">{note.author}</span>
                <span className="text-[11px] text-slate-600">
                  {new Date(note.date + (note.date.includes('T') ? '' : 'T00:00:00')).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                </span>
              </div>
              <p className="text-[12px] text-slate-400 leading-relaxed">{note.content}</p>
            </div>
          ))}
        </div>
      </ModuleCard>
    </div>
  );
}
