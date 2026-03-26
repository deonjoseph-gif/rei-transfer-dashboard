import { useState, Component } from 'react';
import DashboardHeader from '../../components/DashboardHeader';
import AccountHealthBoard from './AccountHealthBoard';
import OnboardingTracker from './OnboardingTracker';
import ChurnRiskEngine from './ChurnRiskEngine';
import ResolutionQueue from './ResolutionQueue';
import TeamActivityFeed from './TeamActivityFeed';
import ResponseTimeTracker from './ResponseTimeTracker';
import ServiceExpansionTracker from './ServiceExpansionTracker';

class ErrorBoundary extends Component {
  state = { hasError: false, error: null };
  static getDerivedStateFromError(error) { return { hasError: true, error }; }
  render() {
    if (this.state.hasError) {
      return (
        <div className="rounded-lg border border-red-500/20 bg-red-500/5 p-4 text-[13px] text-red-400">
          Component error: {this.state.error?.message || 'Unknown error'}
        </div>
      );
    }
    return this.props.children;
  }
}

function CrispIntegrationBadge() {
  return (
    <div className="flex items-center gap-2 px-3 py-2 rounded-lg border border-amber-500/20 bg-amber-500/5 w-fit">
      <span className="w-2 h-2 rounded-full bg-amber-500 animate-pulse shrink-0" />
      <span className="text-[11px] text-amber-500 font-medium">Crisp / A2P Integration: Pending Verification</span>
      <span className="text-[11px] text-slate-600 hidden sm:block">— turns green when live data flows for response times &amp; ticket ingestion</span>
    </div>
  );
}

const TABS = [
  { id: 'health',    label: 'Client Health' },
  { id: 'expansion', label: 'Service Expansion' },
];

export default function ClientSuccessDashboard({ onNavigate }) {
  const [activeTab, setActiveTab] = useState('health');

  return (
    <div className="min-h-screen bg-[#0F172A] text-white">
      <div className="max-w-[1600px] mx-auto px-6 py-6 space-y-6">
        <DashboardHeader
          title="REI Transfer"
          lastUpdated={new Date().toISOString()}
        />
        <CrispIntegrationBadge />

        {/* Tab bar */}
        <div className="flex items-center gap-1 border-b border-[#1E293B] pb-0">
          {TABS.map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`px-4 py-2.5 text-[13px] font-medium transition-colors relative ${
                activeTab === tab.id
                  ? 'text-slate-100'
                  : 'text-slate-500 hover:text-slate-300'
              }`}
            >
              {tab.label}
              {activeTab === tab.id && (
                <span className="absolute bottom-0 left-2 right-2 h-[2px] bg-blue-500 rounded-t-full" />
              )}
            </button>
          ))}
        </div>

        {activeTab === 'health' && (
          <>
            <AccountHealthBoard />
            <OnboardingTracker />
            <ChurnRiskEngine />
            <ResponseTimeTracker />
            <div className="flex flex-col lg:flex-row gap-6">
              <div className="flex-1 lg:w-2/3">
                <ErrorBoundary><ResolutionQueue /></ErrorBoundary>
              </div>
              <div className="lg:w-1/3">
                <TeamActivityFeed />
              </div>
            </div>
          </>
        )}

        {activeTab === 'expansion' && (
          <ServiceExpansionTracker
            onNavigateToPage={onNavigate ? () => onNavigate('service-expansion') : undefined}
          />
        )}
      </div>
    </div>
  );
}
