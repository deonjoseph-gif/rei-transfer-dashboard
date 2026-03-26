import { useState } from 'react';
import ModuleCard from '../../components/ModuleCard';
import { formatCurrencyFull } from '../../utils/formatters';
import { getChannelPerformance } from '../../data/marketingData';
import { useKPIConfig } from '../../config/kpiConfig';

const SORT_KEYS = [
  { key: 'leads', label: 'Leads' },
  { key: 'cpl', label: 'CPL' },
  { key: 'booked', label: 'Booked' },
  { key: 'cpa', label: 'CPA' },
  { key: 'closed', label: 'Closed' },
  { key: 'costPerDeal', label: 'Cost/Deal' },
  { key: 'revenue', label: 'Revenue' },
  { key: 'roi', label: 'ROI' },
];

function formatMetric(val, prefix = '$') {
  if (val === '∞') return '∞';
  if (val === '—') return '—';
  if (val === '$0') return '$0';
  if (typeof val === 'number') return prefix === '$' ? formatCurrencyFull(val) : val.toLocaleString();
  return val;
}

export default function ChannelPerformanceMatrix() {
  const cfg = useKPIConfig();
  const cpaGreen = cfg.kevinCpaGreenThreshold;
  const cpaAmber = cfg.kevinCpaAmberThreshold;
  const [sortBy, setSortBy] = useState('revenue');
  const [sortDir, setSortDir] = useState('desc');

  const channels = getChannelPerformance();

  const sorted = [...channels].sort((a, b) => {
    const av = typeof a[sortBy] === 'number' ? a[sortBy] : sortBy === 'roi' && a[sortBy] === '∞' ? 99999 : -1;
    const bv = typeof b[sortBy] === 'number' ? b[sortBy] : sortBy === 'roi' && b[sortBy] === '∞' ? 99999 : -1;
    return sortDir === 'desc' ? bv - av : av - bv;
  });

  function handleSort(key) {
    if (sortBy === key) {
      setSortDir(d => d === 'desc' ? 'asc' : 'desc');
    } else {
      setSortBy(key);
      setSortDir('desc');
    }
  }

  const channelColors = {
    'Meta Ads': 'text-blue-400',
    'YouTube Ads': 'text-red-400',
    'Referrals': 'text-purple-400',
    'Organic / WOM': 'text-emerald-400',
    'Recurring': 'text-amber-400',
  };

  return (
    <ModuleCard title="Channel Performance Matrix">
      <div className="overflow-x-auto">
        <table className="zebra-table w-full text-[12px]">
          <thead>
            <tr className="border-b border-[#1E293B]">
              <th className="text-left py-2 px-2 text-[11px] text-slate-500 font-medium uppercase tracking-[0.06em]">Channel</th>
              {SORT_KEYS.map(sk => (
                <th
                  key={sk.key}
                  onClick={() => handleSort(sk.key)}
                  className="text-right py-2 px-2 text-[11px] text-slate-500 font-medium uppercase tracking-[0.06em] cursor-pointer hover:text-slate-300 transition-colors select-none"
                >
                  {sk.label}
                  {sortBy === sk.key && (
                    <span className="ml-1 text-emerald-500">{sortDir === 'desc' ? '↓' : '↑'}</span>
                  )}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {sorted.map(ch => {
              const roiColor = ch.roi === '∞' ? 'text-emerald-500' : ch.roi === '—' ? 'text-slate-500' : ch.roi > 200 ? 'text-emerald-500' : ch.roi > 0 ? 'text-amber-500' : 'text-red-500';
              return (
                <tr key={ch.name} className="border-b border-[#1E293B]/50 hover:bg-[#1E293B]/30 transition-colors">
                  <td className={`py-2.5 px-2 font-semibold ${channelColors[ch.name] || 'text-white'}`}>
                    {ch.name}
                  </td>
                  <td className="text-right py-2.5 px-2 text-white tabular-nums">{ch.leads}</td>
                  <td className="text-right py-2.5 px-2 text-slate-300 tabular-nums">{formatMetric(ch.cpl)}</td>
                  <td className="text-right py-2.5 px-2 text-white tabular-nums">{ch.booked}</td>
                  <td className="text-right py-2.5 px-2 tabular-nums">
                    {typeof ch.cpa === 'number' ? (
                      <span className={ch.cpa <= cpaGreen ? 'text-emerald-500' : ch.cpa <= cpaAmber ? 'text-amber-500' : 'text-red-500'}>
                        {formatCurrencyFull(ch.cpa)}
                      </span>
                    ) : ch.cpa}
                  </td>
                  <td className="text-right py-2.5 px-2 text-white tabular-nums">{ch.closed}</td>
                  <td className="text-right py-2.5 px-2 text-slate-300 tabular-nums">{formatMetric(ch.costPerDeal)}</td>
                  <td className="text-right py-2.5 px-2 text-emerald-500 font-semibold tabular-nums">
                    {ch.revenue > 0 ? formatCurrencyFull(ch.revenue) : '—'}
                  </td>
                  <td className={`text-right py-2.5 px-2 font-semibold tabular-nums ${roiColor}`}>
                    {ch.roi === '∞' ? '∞' : ch.roi === '—' ? '—' : `${ch.roi}%`}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {/* Legend */}
      <div className="mt-4 pt-3 border-t border-[#1E293B] flex flex-wrap gap-3">
        <div className="flex items-center gap-1.5">
          <span className="w-2 h-2 rounded-full bg-emerald-500" />
          <span className="text-[11px] text-slate-500">CPA ≤ ${cpaGreen} (target)</span>
        </div>
        <div className="flex items-center gap-1.5">
          <span className="w-2 h-2 rounded-full bg-amber-500" />
          <span className="text-[11px] text-slate-500">CPA ${cpaGreen}–${cpaAmber}</span>
        </div>
        <div className="flex items-center gap-1.5">
          <span className="w-2 h-2 rounded-full bg-red-500" />
          <span className="text-[11px] text-slate-500">CPA &gt; ${cpaAmber}</span>
        </div>
      </div>
    </ModuleCard>
  );
}
