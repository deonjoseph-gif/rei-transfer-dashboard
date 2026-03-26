import { useState } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';
import ModuleCard from '../../components/ModuleCard';
import ScorecardLayout from './ScorecardLayout';
import WeeklyReport from './WeeklyReport';
import {
  allScorecards,
  weeklyTrendData,
  getCriticalFlags,
  CURRENT_WEEK,
} from '../../data/scorecardData';
import { TOOLTIP_STYLE, GRID_STROKE, AXIS_TICK } from '../../utils/formatters';

// ── Status config ─────────────────────────────────────────────────────────────
const STATUS = {
  green: { dot: 'bg-emerald-500', text: 'text-emerald-500', badge: 'bg-emerald-500/8 border-emerald-500/15 text-emerald-500', label: 'On Track' },
  amber: { dot: 'bg-amber-500',   text: 'text-amber-500',   badge: 'bg-amber-500/8 border-amber-500/15 text-amber-500',     label: 'Needs Attention' },
  red:   { dot: 'bg-red-500',     text: 'text-red-500',     badge: 'bg-red-500/8 border-red-500/15 text-red-500',           label: 'Off Target' },
};

const MEMBER_COLORS = {
  Nick: '#60a5fa',
  Bria: '#a78bfa',
  Kevin: '#34d399',
  Christian: '#fbbf24',
  Read: '#f87171',
  Davis: '#fb923c',
};

// ── Hub View ──────────────────────────────────────────────────────────────────
function ScorecardHub({ onSelect, onReport, onNavigate }) {
  const criticalFlags = getCriticalFlags();

  return (
    <div className="space-y-5">
      {/* Header */}
      <div className="flex items-start justify-between">
        <div>
          <h1 className="text-[17px] font-semibold text-slate-100">Director Scorecards</h1>
          <p className="text-[12px] text-slate-500 mt-0.5">Week of {CURRENT_WEEK.label}</p>
        </div>
        <div className="flex items-center gap-3">
          {onNavigate && (
            <button
              onClick={() => onNavigate("weekly-reports")}
              className="px-4 py-2 text-[12px] font-medium border border-blue-500/30 text-blue-400 hover:bg-blue-500/10 rounded transition-colors"
            >
              View Full Weekly Report
            </button>
          )}
          <button
            onClick={onReport}
            className="px-4 py-2 text-[12px] font-medium bg-blue-600 hover:bg-blue-700 text-white rounded transition-colors"
          >
            Generate Weekly Report
          </button>
        </div>
      </div>

      {/* Team Overview Strip */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-3">
        {allScorecards.map(sc => {
          const s = STATUS[sc.status];
          const scoreDiff = sc.overallScore - sc.prevWeekScore;

          return (
            <button
              key={sc.id}
              onClick={() => onSelect(sc)}
              className="text-left bg-[#111827] rounded-lg border border-[#1E293B] p-4 hover:border-slate-500 transition-colors group"
            >
              {/* Name + role */}
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-full bg-[#1E293B] flex items-center justify-center flex-shrink-0">
                    <span className="text-[11px] font-bold text-slate-400">{sc.initials}</span>
                  </div>
                  <div>
                    <p className="text-[13px] font-medium text-slate-200 group-hover:text-white transition-colors">{sc.name}</p>
                    <p className="text-[11px] text-slate-600">{sc.role}</p>
                  </div>
                </div>
              </div>

              {/* Score */}
              <div className="flex items-end justify-between mt-3">
                <div>
                  <p className={`text-[28px] font-bold tabular-nums leading-none ${s.text}`}>
                    {sc.overallScore}
                  </p>
                  <div className="flex items-center gap-1 mt-1">
                    <span className={`px-1.5 py-0.5 rounded text-[10px] font-medium border ${s.badge}`}>
                      {s.label}
                    </span>
                    <span className={`text-[10px] ${
                      scoreDiff > 0 ? 'text-emerald-400' : scoreDiff < 0 ? 'text-red-400' : 'text-slate-500'
                    }`}>
                      {scoreDiff > 0 ? '+' : ''}{scoreDiff}
                    </span>
                  </div>
                </div>
              </div>

              {/* One-line summary */}
              <p className="text-[11px] text-slate-500 mt-2 leading-snug line-clamp-2">
                {sc.status === 'green' ? sc.topWin : sc.biggestGap}
              </p>
            </button>
          );
        })}
      </div>

      {/* Weekly Trend Chart */}
      <ModuleCard title="6-Week Performance Trend">
        <ResponsiveContainer width="100%" height={260}>
          <BarChart data={weeklyTrendData} barCategoryGap="15%">
            <CartesianGrid strokeDasharray="3 3" stroke={GRID_STROKE} />
            <XAxis dataKey="week" tick={AXIS_TICK} />
            <YAxis domain={[0, 100]} tick={AXIS_TICK} />
            <Tooltip
              contentStyle={TOOLTIP_STYLE}
              formatter={(value, name) => [`${value}`, name]}
            />
            <Legend
              wrapperStyle={{ fontSize: 11, color: '#94a3b8' }}
              iconType="circle"
              iconSize={6}
            />
            {Object.entries(MEMBER_COLORS).map(([name, color]) => (
              <Bar key={name} dataKey={name} fill={color} radius={[2, 2, 0, 0]} maxBarSize={18} />
            ))}
          </BarChart>
        </ResponsiveContainer>
      </ModuleCard>

      {/* Critical Flags */}
      {criticalFlags.length > 0 && (
        <ModuleCard title="Critical Flags — Needs Immediate Attention">
          <div className="space-y-2">
            {criticalFlags.map((flag, i) => (
              <div key={i} className="flex items-start gap-3 p-3 rounded-lg bg-red-500/5 border border-red-500/15">
                <span className="w-2 h-2 rounded-full bg-red-500 flex-shrink-0 mt-1 animate-pulse" />
                <div className="flex-1">
                  <p className="text-[12px] text-red-400 font-medium">
                    {flag.name} — {flag.kpiName} is {flag.value} vs {flag.target}
                  </p>
                  <p className="text-[11px] text-slate-500 mt-0.5 leading-relaxed">{flag.note}</p>
                </div>
                <button
                  onClick={() => onSelect(allScorecards.find(s => s.name === flag.name))}
                  className="text-[11px] text-blue-400 hover:text-blue-300 flex-shrink-0 transition-colors"
                >
                  View Scorecard
                </button>
              </div>
            ))}
          </div>
        </ModuleCard>
      )}
    </div>
  );
}

// ── Main Entry Point ──────────────────────────────────────────────────────────
export default function ScorecardsPage({ onNavigateToMember, onNavigate }) {
  const [view, setView] = useState('hub');       // 'hub' | 'detail' | 'report'
  const [selectedMember, setSelectedMember] = useState(null);

  function handleSelect(member) {
    setSelectedMember(member);
    setView('detail');
  }

  function handleBack() {
    setView('hub');
    setSelectedMember(null);
  }

  if (view === 'report') {
    return <WeeklyReport onBack={handleBack} />;
  }

  if (view === 'detail' && selectedMember) {
    return <ScorecardLayout data={selectedMember} onBack={handleBack} />;
  }

  return (
    <ScorecardHub
      onSelect={handleSelect}
      onReport={() => setView('report')}
      onNavigate={onNavigate}
    />
  );
}
