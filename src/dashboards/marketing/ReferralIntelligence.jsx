import ModuleCard from '../../components/ModuleCard';
import { formatCurrency, formatCurrencyFull, TOOLTIP_STYLE, GRID_STROKE, AXIS_TICK } from '../../utils/formatters';
import { getReferralIntelligence } from '../../data/marketingData';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts';

const RANK_STYLES = ['border-l-amber-400', 'border-l-slate-300', 'border-l-amber-700'];

export default function ReferralIntelligence() {
  const data = getReferralIntelligence();

  const revChartData = data.referralRevByMonth.map(m => ({
    name: m.month,
    referral: m.referralRevenue,
    total: m.totalRevenue,
  }));

  return (
    <ModuleCard title="Referral Intelligence">
      {/* Top KPIs */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-5">
        <div className="bg-purple-500/5 border border-purple-500/15 rounded-lg p-3">
          <div className="text-[11px] text-slate-500 uppercase tracking-[0.06em] mb-1">Referral Revenue</div>
          <div className="text-xl font-semibold text-purple-400 tabular-nums">{formatCurrencyFull(data.totalReferralRevenue)}</div>
          <div className="text-[11px] text-slate-500">$0 acquisition cost</div>
        </div>
        <div className="bg-[#0F172A] rounded-lg p-3">
          <div className="text-[11px] text-slate-500 uppercase tracking-[0.06em] mb-1">Avg Referral Deal</div>
          <div className="text-xl font-semibold text-white tabular-nums">{formatCurrencyFull(data.referralAvgDeal)}</div>
          <div className="text-[11px] text-emerald-500 tabular-nums">+{formatCurrencyFull(data.referralAvgDeal - data.paidAvgDeal)} vs paid</div>
        </div>
        <div className="bg-[#0F172A] rounded-lg p-3">
          <div className="text-[11px] text-slate-500 uppercase tracking-[0.06em] mb-1">Avg Paid Deal</div>
          <div className="text-xl font-semibold text-white tabular-nums">{formatCurrencyFull(data.paidAvgDeal)}</div>
          <div className="text-[11px] text-slate-500 tabular-nums">After ${data.costPerPaidAcquisition} CPA</div>
        </div>
        <div className="bg-emerald-500/5 border border-emerald-500/15 rounded-lg p-3">
          <div className="text-[11px] text-slate-500 uppercase tracking-[0.06em] mb-1">Cost Savings</div>
          <div className="text-xl font-semibold text-emerald-500 tabular-nums">{formatCurrencyFull(data.costPerPaidAcquisition)}</div>
          <div className="text-[11px] text-slate-500">saved per referral vs paid</div>
        </div>
      </div>

      {/* Referral Revenue Trend */}
      <div className="mb-5">
        <h3 className="text-[11px] text-slate-500 uppercase tracking-[0.06em] font-medium mb-3">Referral Revenue Trend</h3>
        <div className="h-40">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={revChartData}>
              <CartesianGrid strokeDasharray="3 3" stroke={GRID_STROKE} />
              <XAxis dataKey="name" tick={AXIS_TICK} />
              <YAxis tick={AXIS_TICK} tickFormatter={v => `$${(v / 1000).toFixed(0)}K`} />
              <Tooltip
                contentStyle={TOOLTIP_STYLE}
                formatter={(value) => [`$${value.toLocaleString()}`, '']}
              />
              <Bar dataKey="referral" fill="#a855f7" name="Referral" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
        <div className="flex justify-center gap-4 mt-2">
          {data.referralRevByMonth.map(m => (
            <span key={m.month} className="text-[11px] text-slate-500 tabular-nums">{m.month}: {m.pct}% of revenue</span>
          ))}
        </div>
      </div>

      {/* Top Referral Sources */}
      <div className="border-t border-[#1E293B] pt-4 mb-5">
        <h3 className="text-[11px] text-slate-500 uppercase tracking-[0.06em] font-medium mb-3">Top Sources by Revenue</h3>
        <div className="space-y-2">
          {data.topSources.map((src, i) => (
            <div
              key={src.name}
              className={`flex items-center justify-between p-2.5 rounded-lg bg-[#0F172A] border border-[#1E293B] ${i < 3 ? `border-l-4 ${RANK_STYLES[i]}` : ''}`}
            >
              <div className="flex items-center gap-3">
                <span className={`text-[11px] font-semibold w-5 text-center tabular-nums ${i === 0 ? 'text-amber-400' : i === 1 ? 'text-slate-300' : i === 2 ? 'text-amber-700' : 'text-slate-500'}`}>
                  #{i + 1}
                </span>
                <div>
                  <div className="text-[12px] font-semibold text-white">{src.name}</div>
                  <div className="text-[11px] text-slate-500 tabular-nums">{src.totalDeals} deals</div>
                </div>
              </div>
              <div className="text-right">
                <div className="text-[12px] font-semibold text-purple-400 tabular-nums">{formatCurrency(src.totalValue)}</div>
                <div className="text-[11px] text-slate-500 tabular-nums">{formatCurrency(src.thisMonthValue)} this mo</div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Referral vs Paid Cost Comparison */}
      <div className="border-t border-[#1E293B] pt-4">
        <h3 className="text-[11px] text-slate-500 uppercase tracking-[0.06em] font-medium mb-3">Acquisition Cost Comparison</h3>
        <div className="grid grid-cols-2 gap-3">
          <div className="bg-purple-500/5 border border-purple-500/15 rounded-lg p-4 text-center">
            <div className="text-[32px] font-semibold text-purple-400 tabular-nums">$0</div>
            <div className="text-[11px] text-slate-500 mt-1">Referral CPA</div>
            <div className="text-[11px] text-slate-500 mt-0.5 tabular-nums">Avg deal: {formatCurrencyFull(data.referralAvgDeal)}</div>
          </div>
          <div className="bg-blue-500/5 border border-blue-500/15 rounded-lg p-4 text-center">
            <div className="text-[32px] font-semibold text-blue-400 tabular-nums">${data.costPerPaidAcquisition}</div>
            <div className="text-[11px] text-slate-500 mt-1">Paid CPA</div>
            <div className="text-[11px] text-slate-500 mt-0.5 tabular-nums">Avg deal: {formatCurrencyFull(data.paidAvgDeal)}</div>
          </div>
        </div>
      </div>
    </ModuleCard>
  );
}
