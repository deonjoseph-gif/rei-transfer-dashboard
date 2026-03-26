import { useState } from 'react';
import ModuleCard from '../../components/ModuleCard';
import { leads, PIPELINE_STAGES, getStageCounts, getConversionRates } from '../../data/salesPipelineData';
import { formatCurrency } from '../../utils/formatters';

const SOURCE_COLORS = {
  referral: { bg: 'bg-blue-500/8', text: 'text-blue-400', border: 'border-blue-500/15', label: 'Referral' },
  paid_facebook: { bg: 'bg-purple-500/8', text: 'text-purple-400', border: 'border-purple-500/15', label: 'Facebook' },
  paid_google: { bg: 'bg-amber-500/8', text: 'text-amber-400', border: 'border-amber-500/15', label: 'Google' },
  paid_youtube: { bg: 'bg-red-500/8', text: 'text-red-400', border: 'border-red-500/15', label: 'YouTube' },
  recurring: { bg: 'bg-emerald-500/8', text: 'text-emerald-400', border: 'border-emerald-500/15', label: 'Recurring' },
};

const STAGE_COLORS = {
  'New Lead': 'border-l-slate-400',
  'Triaged': 'border-l-blue-400',
  'Booked': 'border-l-amber-400',
  'Showed': 'border-l-purple-400',
  'Closed Won': 'border-l-emerald-400',
  'Closed Lost': 'border-l-red-400',
};

function formatDate(iso) {
  if (!iso) return '—';
  const d = new Date(iso);
  return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
}

function LeadCard({ lead, onClick }) {
  const source = SOURCE_COLORS[lead.source] || SOURCE_COLORS.referral;
  return (
    <div
      onClick={() => onClick(lead)}
      className={`rounded-lg border border-[#1E293B] border-l-4 ${STAGE_COLORS[lead.stage]} bg-[#111827] p-3 cursor-pointer hover:border-slate-500 transition-colors`}
    >
      <div className="flex items-center justify-between mb-1.5">
        <span className="text-[12px] font-semibold text-white truncate">{lead.businessName}</span>
      </div>
      <div className="flex items-center gap-2 mb-1.5">
        <span className={`text-[10px] px-1.5 py-0.5 rounded border ${source.bg} ${source.border} ${source.text}`}>
          {source.label}
        </span>
        <span className="text-[10px] text-slate-500">{lead.assignedTo}</span>
      </div>
      <div className="flex items-center justify-between">
        <span className="text-[12px] text-emerald-500 font-medium tabular-nums">{formatCurrency(lead.dealValue)}</span>
        <span className={`text-[10px] tabular-nums ${lead.daysInStage > 7 ? 'text-amber-500' : 'text-slate-500'}`}>
          {lead.daysInStage}d in stage
        </span>
      </div>
    </div>
  );
}

function DetailPanel({ lead, onClose }) {
  if (!lead) return null;
  const source = SOURCE_COLORS[lead.source] || SOURCE_COLORS.referral;

  return (
    <>
      <div className="fixed inset-0 bg-black/50 z-40" onClick={onClose} />
      <div className="fixed top-0 right-0 h-full w-[480px] bg-[#111827] border-l border-[#1E293B] z-50 overflow-y-auto shadow-2xl">
        {/* Header */}
        <div className="flex items-center justify-between p-5 border-b border-[#1E293B] sticky top-0 bg-[#111827]">
          <div>
            <h3 className="text-[15px] font-semibold text-white">{lead.businessName}</h3>
            <span className="text-[11px] text-slate-500">{lead.name}</span>
          </div>
          <button onClick={onClose} className="text-slate-500 hover:text-white transition-colors text-xl font-semibold">
            ×
          </button>
        </div>

        <div className="p-5 space-y-6">
          {/* Deal info */}
          <div className="bg-[#0F172A] rounded-lg p-4">
            <div className="text-[32px] font-semibold text-emerald-500 tabular-nums mb-1">{formatCurrency(lead.dealValue)}</div>
            <div className="text-[11px] text-slate-500 uppercase tracking-[0.06em]">Deal Value</div>
          </div>

          {/* Details */}
          <div>
            <h4 className="text-[11px] text-slate-500 uppercase tracking-[0.06em] font-medium mb-3">Lead Details</h4>
            <div className="space-y-2 text-[13px]">
              <div className="flex justify-between">
                <span className="text-slate-500">Stage</span>
                <span className="text-white font-medium">{lead.stage}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Source</span>
                <span className={`${source.text} font-medium`}>
                  {source.label}
                  {lead.referralSourceName && ` — ${lead.referralSourceName}`}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Assigned Rep</span>
                <span className="text-white capitalize">{lead.assignedTo}</span>
              </div>
              {lead.triageRep && (
                <div className="flex justify-between">
                  <span className="text-slate-500">Triaged By</span>
                  <span className="text-white capitalize">{lead.triageRep}</span>
                </div>
              )}
              {lead.closerRep && (
                <div className="flex justify-between">
                  <span className="text-slate-500">Closer</span>
                  <span className="text-white capitalize">{lead.closerRep}</span>
                </div>
              )}
              <div className="flex justify-between">
                <span className="text-slate-500">Days in Stage</span>
                <span className={`font-medium tabular-nums ${lead.daysInStage > 7 ? 'text-amber-500' : 'text-white'}`}>
                  {lead.daysInStage} days
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Created</span>
                <span className="text-white">{formatDate(lead.createdDate)}</span>
              </div>
              {lead.bookedCallDate && (
                <div className="flex justify-between">
                  <span className="text-slate-500">Call Date</span>
                  <span className="text-white">{formatDate(lead.bookedCallDate)}</span>
                </div>
              )}
              {lead.showedUp !== null && (
                <div className="flex justify-between">
                  <span className="text-slate-500">Showed Up</span>
                  <span className={lead.showedUp ? 'text-emerald-500' : 'text-red-500'}>
                    {lead.showedUp ? 'Yes' : 'No'}
                  </span>
                </div>
              )}
            </div>
          </div>

          {/* Activity history */}
          <div>
            <h4 className="text-[11px] text-slate-500 uppercase tracking-[0.06em] font-medium mb-3">Activity History</h4>
            <div className="space-y-3">
              {lead.activityHistory.map((activity, i) => (
                <div key={i} className="flex gap-3">
                  <div className="flex flex-col items-center">
                    <div className="w-2 h-2 rounded-full bg-slate-600 mt-1.5 shrink-0" />
                    {i < lead.activityHistory.length - 1 && (
                      <div className="w-px flex-1 bg-[#1E293B] mt-1" />
                    )}
                  </div>
                  <div className="pb-3">
                    <div className="text-[13px] text-slate-300">{activity.action}</div>
                    <div className="text-[11px] text-slate-500 mt-0.5">
                      {formatDate(activity.date)} · <span className="capitalize">{activity.by}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default function PipelineBoard() {
  const [selectedLead, setSelectedLead] = useState(null);
  const [stageFilter, setStageFilter] = useState('All');
  const [search, setSearch] = useState('');

  const stageCounts = getStageCounts();
  const conversionRates = getConversionRates();

  const conversionMap = {};
  conversionRates.forEach(c => { conversionMap[c.from] = c.rate; });

  let filteredLeads = stageFilter === 'All' ? leads : leads.filter(l => l.stage === stageFilter);
  if (search.trim()) {
    const q = search.toLowerCase();
    filteredLeads = filteredLeads.filter(l =>
      l.businessName.toLowerCase().includes(q) ||
      l.name.toLowerCase().includes(q) ||
      (l.referralSourceName && l.referralSourceName.toLowerCase().includes(q))
    );
  }

  return (
    <>
      <ModuleCard title="Pipeline Board">
        {/* Filter + Search */}
        <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
          <div className="flex flex-wrap gap-2">
            {['All', ...PIPELINE_STAGES].map(s => (
              <button
                key={s}
                onClick={() => setStageFilter(s)}
                className={`text-[11px] px-3 py-1.5 rounded-full font-medium transition-colors ${
                  stageFilter === s
                    ? 'bg-white/10 text-white border border-white/20'
                    : 'bg-[#111827] text-slate-400 border border-[#1E293B] hover:border-slate-500'
                }`}
              >
                {s}
              </button>
            ))}
          </div>
          <div className="relative">
            <svg className="absolute left-2.5 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-slate-500 pointer-events-none" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
            <input
              type="text"
              placeholder="Search leads…"
              value={search}
              onChange={e => setSearch(e.target.value)}
              className="pl-8 pr-3 py-1.5 text-[11px] bg-[#111827] text-slate-300 border border-[#1E293B] rounded placeholder-slate-600 focus:outline-none focus:border-slate-500 w-44"
            />
          </div>
        </div>
        {search.trim() && (
          <p className="text-[11px] text-slate-500 mb-3">
            {filteredLeads.length} result{filteredLeads.length !== 1 ? 's' : ''} for "{search}"
          </p>
        )}

        {/* Kanban columns */}
        <div className="overflow-x-auto">
          <div className="flex gap-3 min-w-[1000px]">
            {PIPELINE_STAGES.map((stage, idx) => {
              const stageLeads = filteredLeads.filter(l => l.stage === stage);
              const stageInfo = stageCounts.find(s => s.stage === stage);
              const convRate = conversionMap[stage];

              return (
                <div key={stage} className="flex items-start gap-0">
                  <div className="flex-1 min-w-[155px]">
                    {/* Column header */}
                    <div className="bg-[#0F172A] rounded-t-lg px-3 pt-3 pb-2 border border-[#1E293B] border-b-0">
                      <div className="text-[12px] font-semibold text-white mb-0.5">{stage}</div>
                      <div className="flex items-center gap-2">
                        <span className="text-[10px] text-slate-500 tabular-nums">{stageInfo.count} leads</span>
                        <span className="text-[10px] text-emerald-500 font-medium tabular-nums">{formatCurrency(stageInfo.totalValue)}</span>
                      </div>
                    </div>

                    {/* Column body */}
                    <div className="bg-[#0F172A]/50 rounded-b-lg border border-[#1E293B] border-t-0 p-2 min-h-[120px] max-h-[400px] overflow-y-auto space-y-2">
                      {stageLeads.length === 0 && (
                        <div className="text-[11px] text-slate-600 text-center py-4">No leads</div>
                      )}
                      {stageLeads.map(lead => (
                        <LeadCard key={lead.id} lead={lead} onClick={setSelectedLead} />
                      ))}
                    </div>
                  </div>

                  {/* Conversion arrow between columns */}
                  {idx < PIPELINE_STAGES.length - 1 && convRate !== undefined && (
                    <div className="flex flex-col items-center justify-start pt-8 px-1 shrink-0">
                      <span className="text-[10px] text-slate-500">→</span>
                      {convRate !== undefined && idx < 4 && (
                        <span className={`text-[10px] font-semibold tabular-nums ${convRate >= 50 ? 'text-emerald-500' : convRate >= 30 ? 'text-amber-500' : 'text-red-500'}`}>
                          {convRate}%
                        </span>
                      )}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </ModuleCard>

      <DetailPanel lead={selectedLead} onClose={() => setSelectedLead(null)} />
    </>
  );
}
