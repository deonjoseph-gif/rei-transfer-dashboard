import { useState } from "react";
import DashboardNav from "./components/DashboardNav";
import CEODashboard from "./dashboards/ceo/CEODashboard";
import ClientSuccessDashboard from "./dashboards/client-success/ClientSuccessDashboard";
import SalesPipelineDashboard from "./dashboards/sales-pipeline/SalesPipelineDashboard";
import MarketingDashboard from "./dashboards/marketing/MarketingDashboard";
import AdminDashboard from "./dashboards/admin/AdminDashboard";
import ScorecardsPage from "./dashboards/scorecards/index";
import TelegramSettings from "./pages/settings/TelegramSettings";
import ClickUpSettings from "./pages/settings/ClickUpSettings";
import KPIConfig from "./pages/settings/KPIConfig";
import SystemHealth from "./pages/system-health/SystemHealth";
import { integrations } from "./data/systemHealthData";
import { allScorecards } from "./data/scorecardData";
import { ceoDashboardData } from "./data/ceoDashboardData";
import { KPIConfigProvider } from "./config/kpiConfig";
import CEOOnboardingTracker from "./pages/ceo/CEOOnboardingTracker";
import WeeklyReport from "./pages/reports/WeeklyReport";
import ReferralPartnerPortal from "./pages/growth/ReferralPartnerPortal";
import ServiceExpansionPage from "./pages/growth/ServiceExpansionPage";

const systemDown = integrations.some(i => i.status === "down");
const anyRedScorecard = allScorecards.some(sc => sc.status === "red");
const ceoHireComplete = ceoDashboardData.ceoHire.completedCount >= ceoDashboardData.ceoHire.totalCount;

function App() {
  const [activeDashboard, setActiveDashboard] = useState("ceo");
  const [clickupConnected, setClickupConnected] = useState(false);

  return (
    <KPIConfigProvider>
    <div className="min-h-screen bg-slate-900 p-6">
      <div className="max-w-[1400px] mx-auto">
        <DashboardNav
          activeDashboard={activeDashboard}
          onSwitch={setActiveDashboard}
          clickupConnected={clickupConnected}
          systemDown={systemDown}
          anyRedScorecard={anyRedScorecard}
          ceoHireComplete={ceoHireComplete}
        />

        {/* ── Existing routes ─────────────────────────────────────────── */}
        {activeDashboard === "ceo"           && <CEODashboard onNavigate={setActiveDashboard} />}
        {activeDashboard === "sales"         && <SalesPipelineDashboard />}
        {activeDashboard === "cs"            && <ClientSuccessDashboard onNavigate={setActiveDashboard} />}
        {activeDashboard === "marketing"     && <MarketingDashboard />}
        {activeDashboard === "admin"         && <AdminDashboard />}
        {activeDashboard === "scorecards"    && <ScorecardsPage onNavigate={setActiveDashboard} />}
        {activeDashboard === "system-health" && <SystemHealth />}
        {activeDashboard === "telegram"      && <TelegramSettings />}
        {activeDashboard === "clickup"       && (
          <ClickUpSettings onConnectionChange={setClickupConnected} />
        )}
        {activeDashboard === "kpi-config"    && <KPIConfig />}
        {activeDashboard === "ceo-onboarding" && <CEOOnboardingTracker onBack={() => setActiveDashboard("ceo")} />}
        {activeDashboard === "weekly-reports" && <WeeklyReport onBack={() => setActiveDashboard("ceo")} />}
        {activeDashboard === "referrals"     && <ReferralPartnerPortal onBack={() => setActiveDashboard("ceo")} />}
        {activeDashboard === "service-expansion" && (
          <ServiceExpansionPage
            onBack={() => setActiveDashboard("ceo")}
            onNavigateToCS={() => setActiveDashboard("cs")}
          />
        )}
      </div>
    </div>
    </KPIConfigProvider>
  );
}

export default App;
