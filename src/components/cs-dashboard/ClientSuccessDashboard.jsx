import DashboardHeader from "../DashboardHeader";
import AccountHealthBoard from "./AccountHealthBoard";
import OnboardingPipeline from "./OnboardingPipeline";
import ResponseTimeTracker from "./ResponseTimeTracker";
import ChurnRisk from "./ChurnRisk";
import TicketOverview from "./TicketOverview";

export default function ClientSuccessDashboard() {
  return (
    <>
      <DashboardHeader
        lastUpdated="2026-03-24T08:00:00Z"
        subtitle="Client Success Dashboard"
      />
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        <TicketOverview />
        <AccountHealthBoard />
        <OnboardingPipeline />
        <ResponseTimeTracker />
        <ChurnRisk />
      </div>
    </>
  );
}
