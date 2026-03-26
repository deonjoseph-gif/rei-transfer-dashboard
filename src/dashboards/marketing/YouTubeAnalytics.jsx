import ModuleCard from '../../components/ModuleCard';
import { formatCurrencyFull, formatCurrency } from '../../utils/formatters';
import { youtubeCampaigns, metaCampaigns, getMonthToDateSpend } from '../../data/marketingData';

export default function YouTubeAnalytics() {
  const ytTotal = youtubeCampaigns.reduce((s, c) => ({
    spend: s.spend + c.spend,
    impressions: s.impressions + c.impressions,
    views: s.views + c.views,
    clicks: s.clicks + c.clicks,
    leads: s.leads + c.leads,
    booked: s.booked + c.booked,
    showed: s.showed + c.showed,
    closed: s.closed + c.closed,
    revenue: s.revenue + c.revenue,
  }), { spend: 0, impressions: 0, views: 0, clicks: 0, leads: 0, booked: 0, showed: 0, closed: 0, revenue: 0 });

  const metaTotal = metaCampaigns.reduce((s, c) => ({
    spend: s.spend + c.spend,
    leads: s.leads + c.leads,
    booked: s.booked + c.booked,
    closed: s.closed + c.closed,
    revenue: s.revenue + c.revenue,
  }), { spend: 0, leads: 0, booked: 0, closed: 0, revenue: 0 });

  const ytCPA = ytTotal.booked > 0 ? Math.round(ytTotal.spend / ytTotal.booked) : 0;
  const metaCPA = metaTotal.booked > 0 ? Math.round(metaTotal.spend / metaTotal.booked) : 0;
  const ytROI = ytTotal.spend > 0 ? Math.round(((ytTotal.revenue - ytTotal.spend) / ytTotal.spend) * 100) : 0;
  const metaROI = metaTotal.spend > 0 ? Math.round(((metaTotal.revenue - metaTotal.spend) / metaTotal.spend) * 100) : 0;
  const avgCPV = ytTotal.views > 0 ? (ytTotal.spend / ytTotal.views).toFixed(3) : '0.000';
  const avgCTR = ytTotal.impressions > 0 ? ((ytTotal.clicks / ytTotal.impressions) * 100).toFixed(2) : '0.00';

  return (
    <ModuleCard title="YouTube Analytics">
      {/* Top KPIs */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-5">
        <div className="bg-[#0F172A] rounded-lg p-3">
          <div className="text-[11px] text-slate-500 uppercase tracking-[0.06em] mb-1">Total Views</div>
          <div className="text-xl font-semibold text-white tabular-nums">{ytTotal.views.toLocaleString()}</div>
          <div className="text-[11px] text-slate-500 tabular-nums">{ytTotal.impressions.toLocaleString()} impressions</div>
        </div>
        <div className="bg-[#0F172A] rounded-lg p-3">
          <div className="text-[11px] text-slate-500 uppercase tracking-[0.06em] mb-1">Avg CPV</div>
          <div className="text-xl font-semibold text-white tabular-nums">${avgCPV}</div>
          <div className="text-[11px] text-slate-500 tabular-nums">CTR: {avgCTR}%</div>
        </div>
        <div className="bg-[#0F172A] rounded-lg p-3">
          <div className="text-[11px] text-slate-500 uppercase tracking-[0.06em] mb-1">YT Leads</div>
          <div className="text-xl font-semibold text-white tabular-nums">{ytTotal.leads}</div>
          <div className="text-[11px] text-slate-500 tabular-nums">{ytTotal.booked} booked, {ytTotal.showed} showed</div>
        </div>
        <div className="bg-[#0F172A] rounded-lg p-3">
          <div className="text-[11px] text-slate-500 uppercase tracking-[0.06em] mb-1">YT Cost/Appt</div>
          <div className={`text-xl font-semibold tabular-nums ${ytCPA <= 200 ? 'text-emerald-500' : ytCPA <= 300 ? 'text-amber-500' : 'text-red-500'}`}>
            {formatCurrencyFull(ytCPA)}
          </div>
          <div className="text-[11px] text-slate-500">Target: $200</div>
        </div>
      </div>

      {/* Campaign Breakdown */}
      <div className="mb-5">
        <h3 className="text-[11px] text-slate-500 uppercase tracking-[0.06em] font-medium mb-3">Campaign Breakdown</h3>
        <div className="space-y-2">
          {youtubeCampaigns.map(c => (
            <div key={c.id} className="bg-[#0F172A] rounded-lg p-3 border border-[#1E293B]">
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-2">
                  <span className={`w-2 h-2 rounded-full ${c.status === 'active' ? 'bg-emerald-500' : 'bg-slate-500'}`} />
                  <span className="text-[12px] font-semibold text-white">{c.name}</span>
                </div>
                <span className="text-[12px] font-semibold text-white tabular-nums">{formatCurrencyFull(c.spend)}</span>
              </div>
              <div className="grid grid-cols-3 md:grid-cols-6 gap-2 text-[12px]">
                <div>
                  <span className="text-slate-500">Impressions</span>
                  <div className="text-slate-300 tabular-nums">{c.impressions.toLocaleString()}</div>
                </div>
                <div>
                  <span className="text-slate-500">Views</span>
                  <div className="text-slate-300 tabular-nums">{c.views.toLocaleString()}</div>
                </div>
                <div>
                  <span className="text-slate-500">VTR</span>
                  <div className="text-slate-300 tabular-nums">{c.vtr}%</div>
                </div>
                <div>
                  <span className="text-slate-500">Leads</span>
                  <div className="text-slate-300 tabular-nums">{c.leads}</div>
                </div>
                <div>
                  <span className="text-slate-500">CPL</span>
                  <div className="text-slate-300 tabular-nums">{formatCurrencyFull(c.cpl)}</div>
                </div>
                <div>
                  <span className="text-slate-500">Revenue</span>
                  <div className="text-emerald-500 tabular-nums">{c.revenue > 0 ? formatCurrencyFull(c.revenue) : '—'}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* YouTube vs Meta Comparison */}
      <div className="border-t border-[#1E293B] pt-4">
        <h3 className="text-[11px] text-slate-500 uppercase tracking-[0.06em] font-medium mb-3">YouTube vs Meta ROI</h3>
        <div className="grid grid-cols-2 gap-3">
          <div className="bg-red-500/5 border border-red-500/15 rounded-lg p-3 text-center">
            <div className="text-[11px] text-slate-500 mb-1">YouTube ROI</div>
            <div className={`text-2xl font-semibold tabular-nums ${ytROI > 0 ? 'text-emerald-500' : 'text-red-500'}`}>{ytROI}%</div>
            <div className="text-[11px] text-slate-500 tabular-nums">CPA: {formatCurrencyFull(ytCPA)}</div>
          </div>
          <div className="bg-blue-500/5 border border-blue-500/15 rounded-lg p-3 text-center">
            <div className="text-[11px] text-slate-500 mb-1">Meta ROI</div>
            <div className={`text-2xl font-semibold tabular-nums ${metaROI > 0 ? 'text-emerald-500' : 'text-red-500'}`}>{metaROI}%</div>
            <div className="text-[11px] text-slate-500 tabular-nums">CPA: {formatCurrencyFull(metaCPA)}</div>
          </div>
        </div>
      </div>
    </ModuleCard>
  );
}
