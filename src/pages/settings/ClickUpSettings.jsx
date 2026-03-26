import { useState } from 'react';
import ModuleCard from '../../components/ModuleCard';
import {
  validateApiToken,
  defaultSyncRules,
  mockWorkspaces,
  mockSpaces,
  mockSyncLog,
  triggerSync,
} from '../../integrations/clickup/clickupService';

// ── Toggle ────────────────────────────────────────────────────────────────────
function Toggle({ checked, onChange }) {
  return (
    <button
      onClick={() => onChange(!checked)}
      className={`relative inline-flex h-5 w-9 flex-shrink-0 items-center rounded-full transition-colors focus:outline-none ${
        checked ? 'bg-blue-600' : 'bg-[#1E293B]'
      }`}
    >
      <span
        className={`inline-block h-3.5 w-3.5 rounded-full bg-white shadow transition-transform ${
          checked ? 'translate-x-[18px]' : 'translate-x-[3px]'
        }`}
      />
    </button>
  );
}

// ── Masked input ──────────────────────────────────────────────────────────────
function MaskedInput({ label, value, onChange, placeholder }) {
  const [show, setShow] = useState(false);
  return (
    <div>
      <label className="block text-[11px] text-slate-500 uppercase tracking-[0.06em] mb-1.5">
        {label}
      </label>
      <div className="relative">
        <input
          type={show ? 'text' : 'password'}
          value={value}
          onChange={e => onChange(e.target.value)}
          placeholder={placeholder}
          className="w-full text-[12px] bg-[#0F172A] text-slate-200 border border-[#1E293B] rounded px-3 py-2 pr-10 focus:outline-none focus:border-slate-500 placeholder-slate-600 font-mono"
        />
        <button
          type="button"
          onClick={() => setShow(s => !s)}
          className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-500 hover:text-slate-300 transition-colors"
        >
          {show ? (
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.88 9.88l-3.29-3.29m7.532 7.532l3.29 3.29M3 3l3.59 3.59m0 0A9.953 9.953 0 0112 5c4.478 0 8.268 2.943 9.543 7a10.025 10.025 0 01-4.132 5.411m0 0L21 21" />
            </svg>
          ) : (
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
              <path strokeLinecap="round" strokeLinejoin="round" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
            </svg>
          )}
        </button>
      </div>
    </div>
  );
}

// ── Select ────────────────────────────────────────────────────────────────────
function SelectField({ label, value, onChange, options, disabled }) {
  return (
    <div>
      <label className="block text-[11px] text-slate-500 uppercase tracking-[0.06em] mb-1.5">
        {label}
      </label>
      <select
        value={value}
        onChange={e => onChange(e.target.value)}
        disabled={disabled}
        className="w-full text-[12px] bg-[#0F172A] text-slate-200 border border-[#1E293B] rounded px-3 py-2 focus:outline-none focus:border-slate-500 disabled:opacity-40 disabled:cursor-not-allowed appearance-none"
      >
        <option value="">— Select —</option>
        {options.map(o => (
          <option key={o.id} value={o.id}>{o.name}</option>
        ))}
      </select>
    </div>
  );
}

// ── Connection Card ───────────────────────────────────────────────────────────
function ConnectionCard({ apiToken, setApiToken, workspaceId, setWorkspaceId, spaceId, setSpaceId, connectionStatus, onTest, onDisconnect }) {
  const statusConfig = {
    disconnected: { dot: 'bg-slate-500',            text: 'text-slate-400',   label: 'Not connected' },
    testing:      { dot: 'bg-amber-500 animate-pulse', text: 'text-amber-400', label: 'Validating token…' },
    connected:    { dot: 'bg-emerald-500',           text: 'text-emerald-400', label: 'Connected' },
    failed:       { dot: 'bg-red-500',               text: 'text-red-400',     label: 'Validation failed' },
  };
  const s = statusConfig[connectionStatus];
  const isConnected = connectionStatus === 'connected';

  return (
    <ModuleCard title="API Connection">
      <div className="space-y-4">
        {/* Status indicator */}
        <div className="flex items-center justify-between pb-4 border-b border-[#1E293B]">
          <div className="flex items-center gap-2">
            <span className={`w-2 h-2 rounded-full flex-shrink-0 ${s.dot}`} />
            <span className={`text-[12px] font-medium ${s.text}`}>{s.label}</span>
            {isConnected && (
              <span className="text-[11px] text-slate-600 ml-1">— REI Transfer workspace</span>
            )}
          </div>
          {isConnected && (
            <button
              onClick={onDisconnect}
              className="text-[11px] text-slate-500 hover:text-red-400 transition-colors"
            >
              Disconnect
            </button>
          )}
        </div>

        {/* API key */}
        <MaskedInput
          label="API Token"
          value={apiToken}
          onChange={setApiToken}
          placeholder="pk_••••••••••••••••••••••••••••••••"
        />

        {/* Workspace + Space */}
        <div className="grid grid-cols-2 gap-3">
          <SelectField
            label="Workspace"
            value={workspaceId}
            onChange={setWorkspaceId}
            options={mockWorkspaces}
            disabled={!isConnected}
          />
          <SelectField
            label="Space"
            value={spaceId}
            onChange={setSpaceId}
            options={mockSpaces}
            disabled={!isConnected || !workspaceId}
          />
        </div>

        {/* Actions */}
        <div className="flex items-center gap-3 pt-1">
          <button
            onClick={onTest}
            disabled={!apiToken || connectionStatus === 'testing'}
            className="px-4 py-2 text-[12px] font-medium bg-blue-600 hover:bg-blue-700 text-white rounded transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
          >
            {connectionStatus === 'testing' ? 'Validating…' : 'Validate Token'}
          </button>
          {connectionStatus === 'failed' && (
            <span className="text-[11px] text-red-400">
              Token not recognized — check your ClickUp API token.
            </span>
          )}
        </div>

        {/* Note */}
        <p className="text-[11px] text-slate-600 pt-1 border-t border-[#1E293B]">
          Generate a personal API token in ClickUp under Settings &rarr; Apps &rarr; API.
          Token is stored in local state only — not persisted to any server.
        </p>
      </div>
    </ModuleCard>
  );
}

// ── Sync Rules Card ───────────────────────────────────────────────────────────
function SyncRulesCard({ rules, setRules, isConnected, onSyncNow }) {
  const MODULE_COLORS = {
    'Client Success':   'bg-blue-500/8 text-blue-400 border-blue-500/15',
    'Sales Pipeline':   'bg-emerald-500/8 text-emerald-400 border-emerald-500/15',
    'Client Onboarding': 'bg-purple-500/8 text-purple-400 border-purple-500/15',
    'Admin':            'bg-amber-500/8 text-amber-400 border-amber-500/15',
    'Marketing':        'bg-rose-500/8 text-rose-400 border-rose-500/15',
  };

  function formatLastSynced(ts) {
    if (!ts) return 'Never';
    const d = new Date(ts);
    return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric' }) +
      ' at ' + d.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' });
  }

  function toggleRule(id) {
    setRules(prev => prev.map(r => r.id === id ? { ...r, enabled: !r.enabled } : r));
  }

  return (
    <ModuleCard title="Sync Rules">
      <div className="space-y-1">
        {/* Header */}
        <div className="grid grid-cols-[1fr_1fr_1fr_auto_auto] gap-4 px-3 pb-2 border-b border-[#1E293B]">
          <span className="text-[10px] text-slate-600 uppercase tracking-[0.06em]">Team Member</span>
          <span className="text-[10px] text-slate-600 uppercase tracking-[0.06em]">Dashboard Module</span>
          <span className="text-[10px] text-slate-600 uppercase tracking-[0.06em]">ClickUp List</span>
          <span className="text-[10px] text-slate-600 uppercase tracking-[0.06em]">Last Synced</span>
          <span className="text-[10px] text-slate-600 uppercase tracking-[0.06em]">Active</span>
        </div>

        {rules.map(rule => {
          const badgeClass = MODULE_COLORS[rule.dashboardModule] || 'bg-slate-500/8 text-slate-400 border-slate-500/15';
          return (
            <div
              key={rule.id}
              className={`grid grid-cols-[1fr_1fr_1fr_auto_auto] gap-4 items-center px-3 py-3 rounded transition-colors ${
                rule.enabled ? 'hover:bg-[#0F172A]' : 'opacity-50'
              }`}
            >
              {/* Member */}
              <div>
                <p className="text-[13px] text-slate-200 font-medium">{rule.member}</p>
                <p className="text-[11px] text-slate-500">{rule.role}</p>
              </div>

              {/* Module */}
              <span className={`inline-flex items-center text-[10px] font-medium px-2 py-0.5 rounded border w-fit ${badgeClass}`}>
                {rule.dashboardModule}
              </span>

              {/* ClickUp List */}
              <span className="text-[12px] text-slate-400 font-mono">{rule.clickupList}</span>

              {/* Last synced */}
              <span className="text-[11px] text-slate-500 whitespace-nowrap">
                {formatLastSynced(rule.lastSynced)}
              </span>

              {/* Toggle */}
              <div className="flex items-center gap-2">
                <Toggle checked={rule.enabled} onChange={() => toggleRule(rule.id)} />
                {rule.enabled && isConnected && (
                  <button
                    onClick={() => onSyncNow(rule.id)}
                    className="text-[10px] text-slate-600 hover:text-blue-400 transition-colors ml-1"
                    title="Sync now"
                  >
                    Sync
                  </button>
                )}
              </div>
            </div>
          );
        })}
      </div>

      <div className="mt-4 pt-4 border-t border-[#1E293B]">
        <p className="text-[11px] text-slate-600">
          Sync runs automatically every morning at 7:58am. Task data is read-only — changes must be made in ClickUp directly.
          Meeting transcriptions are ingested via Zoom &rarr; ClickUp automation (requires Zapier or native integration).
        </p>
      </div>
    </ModuleCard>
  );
}

// ── Sync Log Card ─────────────────────────────────────────────────────────────
function SyncLogCard({ log }) {
  function formatTs(ts) {
    const d = new Date(ts);
    return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric' }) +
      ' · ' + d.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' });
  }

  return (
    <ModuleCard title="Sync Log">
      <div className="space-y-0">
        {/* Header */}
        <div className="grid grid-cols-[auto_1fr_1fr_auto_auto] gap-4 px-3 pb-2 border-b border-[#1E293B]">
          <span className="text-[10px] text-slate-600 uppercase tracking-[0.06em]">Status</span>
          <span className="text-[10px] text-slate-600 uppercase tracking-[0.06em]">Timestamp</span>
          <span className="text-[10px] text-slate-600 uppercase tracking-[0.06em]">Member → Module</span>
          <span className="text-[10px] text-slate-600 uppercase tracking-[0.06em]">Tasks</span>
          <span></span>
        </div>

        {log.map(entry => (
          <div
            key={entry.id}
            className="grid grid-cols-[auto_1fr_1fr_auto_auto] gap-4 items-center px-3 py-2.5 border-b border-[#1E293B]/50 last:border-0"
          >
            {/* Status dot */}
            <span className={`w-1.5 h-1.5 rounded-full flex-shrink-0 ${
              entry.status === 'success' ? 'bg-emerald-500' : 'bg-red-500'
            }`} />

            {/* Timestamp */}
            <span className="text-[11px] text-slate-500">{formatTs(entry.timestamp)}</span>

            {/* Member → Module */}
            <span className="text-[12px] text-slate-300">
              {entry.member} &rarr; {entry.module}
            </span>

            {/* Tasks synced */}
            <span className={`text-[12px] font-medium tabular-nums ${
              entry.status === 'failed' ? 'text-red-400' : 'text-slate-300'
            }`}>
              {entry.status === 'failed' ? 'Failed' : `${entry.taskssynced} tasks`}
            </span>

            <span />
          </div>
        ))}
      </div>
    </ModuleCard>
  );
}

// ── Main Export ───────────────────────────────────────────────────────────────
export default function ClickUpSettings({ onConnectionChange }) {
  const [apiToken, setApiToken] = useState('');
  const [workspaceId, setWorkspaceId] = useState('ws-001');
  const [spaceId, setSpaceId] = useState('sp-001');
  const [connectionStatus, setConnectionStatus] = useState('disconnected');
  const [rules, setRules] = useState(defaultSyncRules);

  async function handleTest() {
    setConnectionStatus('testing');
    const result = await validateApiToken(apiToken);
    const connected = result.ok;
    setConnectionStatus(connected ? 'connected' : 'failed');
    onConnectionChange?.(connected);
  }

  function handleDisconnect() {
    setConnectionStatus('disconnected');
    setApiToken('');
    onConnectionChange?.(false);
  }

  async function handleSyncNow(ruleId) {
    await triggerSync(apiToken, ruleId);
    setRules(prev => prev.map(r =>
      r.id === ruleId ? { ...r, lastSynced: new Date().toISOString() } : r
    ));
  }

  return (
    <div className="space-y-5">
      {/* Page header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-[15px] font-semibold text-slate-200">ClickUp Integration</h1>
          <p className="text-[12px] text-slate-500 mt-0.5">
            Connect ClickUp to sync tasks and meeting data into each team member's dashboard.
          </p>
        </div>
        <div className="flex items-center gap-2 px-3 py-1.5 rounded border border-[#1E293B] bg-[#111827]">
          <span className={`w-2 h-2 rounded-full flex-shrink-0 ${
            connectionStatus === 'connected' ? 'bg-emerald-500' : 'bg-amber-500'
          }`} />
          <span className="text-[11px] text-slate-400">
            {connectionStatus === 'connected' ? 'Connected' : 'Not connected'}
          </span>
        </div>
      </div>

      {/* Connection card */}
      <ConnectionCard
        apiToken={apiToken}
        setApiToken={setApiToken}
        workspaceId={workspaceId}
        setWorkspaceId={setWorkspaceId}
        spaceId={spaceId}
        setSpaceId={setSpaceId}
        connectionStatus={connectionStatus}
        onTest={handleTest}
        onDisconnect={handleDisconnect}
      />

      {/* Sync rules */}
      <SyncRulesCard
        rules={rules}
        setRules={setRules}
        isConnected={connectionStatus === 'connected'}
        onSyncNow={handleSyncNow}
      />

      {/* Sync log */}
      <SyncLogCard log={mockSyncLog} />
    </div>
  );
}
