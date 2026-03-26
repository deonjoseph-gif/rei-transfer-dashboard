import DashboardHeader from '../../components/DashboardHeader';
import SpendCommandCenter from './SpendCommandCenter';
import ChannelPerformanceMatrix from './ChannelPerformanceMatrix';
import MetaCapiMonitor from './MetaCapiMonitor';
import YouTubeAnalytics from './YouTubeAnalytics';
import ReferralIntelligence from './ReferralIntelligence';
import AttributionGapReport from './AttributionGapReport';
import WeeklyOptimizationSummary from './WeeklyOptimizationSummary';

export default function MarketingDashboard() {
  return (
    <>
      <DashboardHeader lastUpdated="2026-03-24T16:00:00" />

      <div className="space-y-5">
        {/* Row 1: Spend Command Center full width */}
        <SpendCommandCenter />

        {/* Row 2: Channel Performance Matrix full width */}
        <ChannelPerformanceMatrix />

        {/* Row 3: Meta CAPI + YouTube side by side */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
          <MetaCapiMonitor />
          <YouTubeAnalytics />
        </div>

        {/* Row 4: Referral Intelligence + Attribution Gap side by side */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
          <ReferralIntelligence />
          <AttributionGapReport />
        </div>

        {/* Row 5: Weekly Optimization Summary full width */}
        <WeeklyOptimizationSummary />
      </div>
    </>
  );
}
