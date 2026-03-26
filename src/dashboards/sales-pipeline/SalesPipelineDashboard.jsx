import DashboardHeader from '../../components/DashboardHeader';
import DailySnapshot from './DailySnapshot';
import PipelineBoard from './PipelineBoard';
import AppointmentEconomics from './AppointmentEconomics';
import RevenueTracker from './RevenueTracker';
import RepPerformance from './RepPerformance';
import ReferralAttributionLog from './ReferralAttributionLog';

export default function SalesPipelineDashboard() {
  return (
    <div className="min-h-screen bg-[#0F172A] text-white">
      <div className="max-w-[1600px] mx-auto px-6 py-6 space-y-6">
        <DashboardHeader
          lastUpdated={new Date().toISOString()}
        />
        <DailySnapshot />
        <PipelineBoard />
        <div className="flex flex-col lg:flex-row gap-6">
          <div className="flex-1 lg:w-2/3">
            <AppointmentEconomics />
          </div>
          <div className="lg:w-1/3">
            <RevenueTracker />
          </div>
        </div>
        <div className="flex flex-col lg:flex-row gap-6">
          <div className="flex-1 lg:w-1/2">
            <RepPerformance />
          </div>
          <div className="flex-1 lg:w-1/2">
            <ReferralAttributionLog />
          </div>
        </div>
      </div>
    </div>
  );
}
