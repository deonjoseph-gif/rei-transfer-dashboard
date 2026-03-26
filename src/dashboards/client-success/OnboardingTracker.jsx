import { useState } from 'react';
import ModuleCard from '../../components/ModuleCard';
import { getOnboardingClients, getAvgOnboardingDays } from '../../data/csDataV2';
import { useKPIConfig } from '../../config/kpiConfig';

const STAGES = [
  { key: 'Signed', owner: 'Bria', ownerColor: 'text-purple-400' },
  { key: 'Tech Setup', owner: 'Christian', ownerColor: 'text-blue-400' },
  { key: 'Video Assets', owner: 'Client', ownerColor: 'text-slate-400' },
  { key: 'Ready for Ads', owner: 'Bria', ownerColor: 'text-purple-400' },
];

function formatDate(iso) {
  if (!iso) return '\u2014';
  const d = new Date(iso);
  return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
}

function OnboardingCard({ client, onboardingTarget }) {
  const { onboarding } = client;
  const isOverdue = onboarding.totalDaysInOnboarding > onboardingTarget;

  return (
    <div className={`rounded-lg border p-4 bg-[#111827] ${
      isOverdue ? 'border-l-4 border-red-500 border-r border-t border-b border-[#1E293B]' : 'border border-[#1E293B]'
    }`}>
      <div className="flex items-center justify-between mb-2">
        <div className="flex items-center gap-2 min-w-0">
          {isOverdue && <span className="text-red-500 text-[13px] shrink-0">!</span>}
          <span className="text-[13px] font-semibold text-white truncate">{client.name}</span>
        </div>
        {isOverdue && (
          <span className="text-[10px] font-semibold bg-red-500/8 text-red-500 border border-red-500/15 px-2 py-0.5 rounded ml-2 shrink-0">
            OVERDUE
          </span>
        )}
      </div>

      <div className="text-[11px] text-slate-500 mb-1">
        Signed {formatDate(onboarding.signedDate)}
      </div>

      <div className="text-[11px] text-slate-500 mb-1 tabular-nums">
        {onboarding.daysInCurrentStage} day{onboarding.daysInCurrentStage !== 1 ? 's' : ''} in this stage
      </div>

      <div className={`text-[11px] font-medium mb-2 tabular-nums ${isOverdue ? 'text-red-500' : 'text-slate-300'}`}>
        {onboarding.totalDaysInOnboarding} day{onboarding.totalDaysInOnboarding !== 1 ? 's' : ''} total
      </div>

      <div className="text-[11px] text-slate-500">
        Owner:{' '}
        <span className="text-slate-300 font-medium">{onboarding.stageOwner}</span>
      </div>
    </div>
  );
}

export default function OnboardingTracker() {
  const cfg = useKPIConfig();
  const onboardingTarget = cfg.onboardingTimeDays;
  const clients = getOnboardingClients();
  const avgDays = getAvgOnboardingDays();
  const overdueCount = clients.filter(c => c.onboarding.totalDaysInOnboarding > onboardingTarget).length;
  const [search, setSearch] = useState('');

  const visibleClients = search.trim()
    ? clients.filter(c => c.name.toLowerCase().includes(search.toLowerCase()))
    : clients;

  return (
    <ModuleCard
      title={
        <span className="flex items-center justify-between w-full">
          <span>Onboarding Tracker</span>
        </span>
      }
    >
      {/* Header stats */}
      <div className="flex flex-wrap items-center gap-6 mb-5 pb-4 border-b border-[#1E293B]">
        <div>
          <div className="text-[11px] text-slate-500 uppercase tracking-[0.06em] mb-1">Avg Onboarding Time</div>
          <div className="text-xl font-semibold text-white tabular-nums">{avgDays} <span className="text-[13px] font-normal text-slate-400">days</span></div>
        </div>
        <div>
          <div className="text-[11px] text-slate-500 uppercase tracking-[0.06em] mb-1">Clients in Onboarding</div>
          <div className="text-xl font-semibold text-blue-400 tabular-nums">{clients.length}</div>
        </div>
        {overdueCount > 0 && (
          <div>
            <div className="text-[11px] text-slate-500 uppercase tracking-[0.06em] mb-1">Overdue (&gt;{onboardingTarget} days)</div>
            <div className="text-xl font-semibold text-red-500 tabular-nums">{overdueCount}</div>
          </div>
        )}
        <div className="text-[11px] text-slate-500 ml-auto flex items-center gap-3">
          <div className="relative">
            <svg className="absolute left-2.5 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-slate-500 pointer-events-none" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
            <input
              type="text"
              placeholder="Search clients\u2026"
              value={search}
              onChange={e => setSearch(e.target.value)}
              className="pl-8 pr-3 py-1.5 text-[11px] bg-[#1E293B] text-slate-300 border border-[#1E293B] rounded placeholder-slate-500 focus:outline-none focus:border-slate-500 w-40"
            />
          </div>
          <span>Target: ≤ {onboardingTarget} days total onboarding</span>
        </div>
      </div>

      {/* Kanban columns */}
      <div className="overflow-x-auto">
        <div className="flex gap-4 min-w-[700px]">
          {STAGES.map(stage => {
            const stageClients = visibleClients.filter(
              c => c.onboarding.currentStage === stage.key,
            );

            return (
              <div key={stage.key} className="flex-1 min-w-[160px]">
                {/* Column header */}
                <div className="bg-[#0F172A] rounded-t-lg px-3 pt-3 pb-2 border border-[#1E293B] border-b-0">
                  <div className="text-[11px] font-semibold text-white mb-0.5">{stage.key}</div>
                  <div className={`text-[10px] ${stage.ownerColor}`}>
                    {stage.owner === 'Client' ? 'Waiting on client' : `Owner: ${stage.owner}`}
                  </div>
                  <div className="text-[10px] text-slate-500 mt-1 tabular-nums">
                    {stageClients.length} client{stageClients.length !== 1 ? 's' : ''}
                  </div>
                </div>

                {/* Column body */}
                <div className="bg-[#0F172A]/50 rounded-b-lg border border-[#1E293B] border-t-0 p-2 min-h-[80px] space-y-2">
                  {stageClients.length === 0 && (
                    <div className="text-[11px] text-slate-600 text-center py-4">Empty</div>
                  )}
                  {stageClients.map(client => (
                    <OnboardingCard key={client.id} client={client} onboardingTarget={onboardingTarget} />
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </ModuleCard>
  );
}
