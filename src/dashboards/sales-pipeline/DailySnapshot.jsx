import ModuleCard from '../../components/ModuleCard';
import KpiCard from '../../components/KpiCard';
import { getTodaySnapshot, getNickEarningsPace } from '../../data/salesPipelineData';
import { formatCurrency, formatNumber } from '../../utils/formatters';
import { useKPIConfig } from '../../config/kpiConfig';

export default function DailySnapshot() {
  const cfg = useKPIConfig();
  const snapshot = getTodaySnapshot();
  const earnings = getNickEarningsPace();

  const earningsMin = cfg.nickEarningsMin;
  const earningsMax = cfg.nickEarningsMax;
  const revenueStatus = snapshot.revenueThisMonth >= 80000 ? 'good' : snapshot.revenueThisMonth >= 60000 ? 'warning' : 'bad';
  const earningsStatus = earnings.projected >= earningsMin ? 'good' : earnings.projected >= earningsMin * 0.8 ? 'warning' : 'bad';

  return (
    <ModuleCard title="Daily Snapshot">
      <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
        <KpiCard
          label="New Leads Today"
          value={formatNumber(snapshot.newLeadsToday)}
          subtitle="incoming pipeline"
          status="neutral"
        />
        <KpiCard
          label="Booked Calls Today"
          value={formatNumber(snapshot.bookedCallsToday)}
          subtitle="scheduled"
          status="neutral"
        />
        <KpiCard
          label="Deals Closed This Week"
          value={formatNumber(snapshot.closedThisWeek)}
          subtitle={snapshot.closedThisWeek >= 2 ? 'on track' : 'needs attention'}
          status={snapshot.closedThisWeek >= 2 ? 'good' : snapshot.closedThisWeek >= 1 ? 'warning' : 'bad'}
        />
        <KpiCard
          label="Revenue This Month"
          value={formatCurrency(snapshot.revenueThisMonth)}
          subtitle="vs $100K target"
          status={revenueStatus}
        />
        <KpiCard
          label="Nick's Earnings Pace"
          value={formatCurrency(earnings.projected)}
          subtitle={`${formatCurrency(earnings.earned)} earned · $${(earningsMin / 1000).toFixed(0)}K-$${(earningsMax / 1000).toFixed(0)}K target`}
          status={earningsStatus}
        />
      </div>
    </ModuleCard>
  );
}
