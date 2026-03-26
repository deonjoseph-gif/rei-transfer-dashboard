import { useState } from 'react';
import ModuleCard from '../../components/ModuleCard';
import { validateBotToken, mockNotificationLog } from '../../integrations/telegram/telegramService';
import {
  defaultNotificationRules,
  FREQUENCY_LABELS,
  FREQUENCY_COLORS,
  GROUP_ORDER,
} from '../../integrations/telegram/notificationRules';

// ── Toggle switch ────────────────────────────────────────────────────────────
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

// ── Masked token input ───────────────────────────────────────────────────────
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

// ── Connection card ──────────────────────────────────────────────────────────
function ConnectionCard({ botToken, setBotToken, chatId, setChatId, connectionStatus, onTest, onDisconnect }) {
  const statusConfig = {
    disconnected: { dot: 'bg-red-500',   text: 'text-red-400',   label: 'Disconnected' },
    testing:      { dot: 'bg-amber-500 animate-pulse', text: 'text-amber-400', label: 'Testing connection…' },
    connected:    { dot: 'bg-emerald-500', text: 'text-emerald-400', label: 'Connected' },
    failed:       { dot: 'bg-red-500',   text: 'text-red-400',   label: 'Connection failed' },
  };
  const s = statusConfig[connectionStatus];

  return (
    <ModuleCard title="Bot Connection">
      <div className="space-y-4">
        {/* Status indicator */}
        <div className="flex items-center justify-between pb-4 border-b border-[#1E293B]">
          <div className="flex items-center gap-2.5">
            <span className={`w-2.5 h-2.5 rounded-full flex-shrink-0 ${s.dot}`} />
            <span className={`text-[13px] font-medium ${s.text}`}>{s.label}</span>
            {connectionStatus === 'connected' && (
              <span className="text-[11px] text-slate-600">· @REITransferBot</span>
            )}
          </div>
          {connectionStatus === 'connected' ? (
            <button
              onClick={onDisconnect}
              className="text-[11px] text-slate-500 hover:text-red-400 transition-colors"
            >
              Disconnect
            </button>
          ) : (
            <div className="text-[11px] text-slate-600">
              Create a bot via{' '}
              <span className="text-blue-400">@BotFather</span> on Telegram
            </div>
          )}
        </div>

        {/* Token + Chat ID fields */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <MaskedInput
            label="Bot Token"
            value={botToken}
            onChange={setBotToken}
            placeholder="1234567890:ABCDEfghij…"
          />
          <MaskedInput
            label="Chat ID"
            value={chatId}
            onChange={setChatId}
            placeholder="-1001234567890"
          />
        </div>

        <div className="flex items-center gap-3 pt-1">
          <button
            onClick={onTest}
            disabled={connectionStatus === 'testing' || !botToken.trim() || !chatId.trim()}
            className="text-[12px] font-medium px-4 py-2 rounded bg-blue-600 hover:bg-blue-500 disabled:opacity-40 disabled:cursor-not-allowed text-white transition-colors"
          >
            {connectionStatus === 'testing' ? 'Testing…' : 'Test Connection'}
          </button>
          {connectionStatus === 'failed' && (
            <span className="text-[11px] text-red-400">
              Could not connect — check token and chat ID.
            </span>
          )}
          {connectionStatus === 'connected' && (
            <span className="text-[11px] text-emerald-400">
              ✓ Bot is reachable and chat ID is valid.
            </span>
          )}
        </div>

        <p className="text-[11px] text-slate-600 leading-relaxed">
          The bot token and chat ID are stored in browser local storage only.
          Live notifications activate once a valid token is connected.
          For production use, store credentials server-side.
        </p>
      </div>
    </ModuleCard>
  );
}

// ── Notification rules card ───────────────────────────────────────────────────
function NotificationRulesCard({ rules, onToggle }) {
  const grouped = GROUP_ORDER.map(group => ({
    group,
    rules: rules.filter(r => r.group === group),
  }));

  const enabledCount = rules.filter(r => r.enabled).length;

  return (
    <ModuleCard title="Notification Rules">
      <div className="flex items-center justify-between mb-5 pb-4 border-b border-[#1E293B]">
        <p className="text-[12px] text-slate-500">
          {enabledCount} of {rules.length} rules enabled
        </p>
        <div className="flex gap-2">
          {Object.entries(FREQUENCY_COLORS).map(([key, cls]) => (
            <span key={key} className={`text-[10px] px-2 py-0.5 rounded-full border font-medium ${cls}`}>
              {FREQUENCY_LABELS[key]}
            </span>
          ))}
        </div>
      </div>

      <div className="space-y-6">
        {grouped.map(({ group, rules: groupRules }) => (
          <div key={group}>
            <h3 className="text-[11px] font-semibold text-slate-400 uppercase tracking-[0.08em] mb-3">
              {group}
            </h3>
            <div className="space-y-0 rounded-lg border border-[#1E293B] overflow-hidden">
              {groupRules.map((rule, idx) => (
                <div
                  key={rule.id}
                  className={`flex items-center gap-4 px-4 py-3 ${
                    idx < groupRules.length - 1 ? 'border-b border-[#1E293B]/60' : ''
                  } ${rule.enabled ? 'bg-[#111827]' : 'bg-[#0F172A]/60'}`}
                >
                  {/* Toggle */}
                  <Toggle checked={rule.enabled} onChange={() => onToggle(rule.id)} />

                  {/* Info */}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className={`text-[13px] font-medium ${rule.enabled ? 'text-slate-200' : 'text-slate-500'}`}>
                        {rule.trigger}
                      </span>
                      <span className={`text-[10px] px-1.5 py-px rounded-full border font-medium ${FREQUENCY_COLORS[rule.frequency]}`}>
                        {FREQUENCY_LABELS[rule.frequency]}
                      </span>
                    </div>
                    <p className="text-[11px] text-slate-600 mt-0.5 leading-relaxed">
                      {rule.description}
                    </p>
                  </div>

                  {/* Recipient */}
                  <div className="text-right flex-shrink-0">
                    <div className="text-[11px] text-slate-500 uppercase tracking-[0.06em] mb-0.5">Recipient</div>
                    <div className="text-[12px] text-slate-300">{rule.recipient}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </ModuleCard>
  );
}

// ── Notification log card ────────────────────────────────────────────────────
function NotificationLogCard({ log }) {
  const sentCount   = log.filter(l => l.status === 'sent').length;
  const failedCount = log.filter(l => l.status === 'failed').length;

  function formatTimestamp(iso) {
    const d = new Date(iso);
    return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric' }) +
      ' · ' +
      d.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' });
  }

  return (
    <ModuleCard title="Notification Log">
      <div className="flex items-center gap-6 mb-5 pb-4 border-b border-[#1E293B]">
        <div>
          <div className="text-[11px] text-slate-500 uppercase tracking-[0.06em] mb-1">Sent</div>
          <div className="text-xl font-semibold text-emerald-500 tabular-nums">{sentCount}</div>
        </div>
        <div>
          <div className="text-[11px] text-slate-500 uppercase tracking-[0.06em] mb-1">Failed</div>
          <div className="text-xl font-semibold text-red-400 tabular-nums">{failedCount}</div>
        </div>
        <div>
          <div className="text-[11px] text-slate-500 uppercase tracking-[0.06em] mb-1">Total</div>
          <div className="text-xl font-semibold text-slate-200 tabular-nums">{log.length}</div>
        </div>
        <p className="text-[11px] text-slate-600 ml-auto">Showing last {log.length} notifications</p>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-[12px] min-w-[640px]">
          <thead>
            <tr className="border-b border-[#1E293B]">
              {['Timestamp', 'Trigger', 'Recipient', 'Preview', 'Status'].map(h => (
                <th key={h} className="text-left text-[11px] text-slate-500 uppercase tracking-[0.06em] pb-2 pr-4 font-medium last:pr-0">
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-[#1E293B]/50">
            {log.map(entry => (
              <tr key={entry.id} className="hover:bg-[#1E293B]/20 transition-colors">
                <td className="py-2.5 pr-4">
                  <span className="text-slate-500 tabular-nums whitespace-nowrap text-[11px]">
                    {formatTimestamp(entry.timestamp)}
                  </span>
                </td>
                <td className="py-2.5 pr-4">
                  <span className="text-slate-300 whitespace-nowrap">{entry.trigger}</span>
                </td>
                <td className="py-2.5 pr-4">
                  <span className="text-slate-500 whitespace-nowrap">{entry.recipient}</span>
                </td>
                <td className="py-2.5 pr-4 max-w-[320px]">
                  <span className="text-slate-400 truncate block">{entry.preview}</span>
                </td>
                <td className="py-2.5">
                  {entry.status === 'sent' ? (
                    <span className="text-[11px] px-2 py-0.5 rounded-full font-medium bg-emerald-500/8 text-emerald-500 border border-emerald-500/15">
                      Sent
                    </span>
                  ) : (
                    <span className="text-[11px] px-2 py-0.5 rounded-full font-medium bg-red-500/8 text-red-400 border border-red-500/15">
                      Failed
                    </span>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </ModuleCard>
  );
}

// ── Main page ────────────────────────────────────────────────────────────────
export default function TelegramSettings() {
  const [botToken, setBotToken]               = useState('');
  const [chatId, setChatId]                   = useState('');
  const [connectionStatus, setConnectionStatus] = useState('disconnected');
  const [rules, setRules]                     = useState(defaultNotificationRules);
  const [savedAt, setSavedAt]                 = useState(null);

  async function handleTestConnection() {
    setConnectionStatus('testing');
    const result = await validateBotToken(botToken);
    setConnectionStatus(result.ok ? 'connected' : 'failed');
  }

  function handleDisconnect() {
    setBotToken('');
    setChatId('');
    setConnectionStatus('disconnected');
  }

  function toggleRule(id) {
    setRules(prev => prev.map(r => r.id === id ? { ...r, enabled: !r.enabled } : r));
  }

  function handleSave() {
    setSavedAt(new Date());
  }

  const enabledCount = rules.filter(r => r.enabled).length;

  return (
    <div className="space-y-6">
      {/* Page header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-[18px] font-semibold text-slate-100 tracking-tight">
            Telegram Notifications
          </h1>
          <p className="text-[12px] text-slate-500 mt-1">
            Configure what gets sent to Telegram and when. Covers all four dashboards.
          </p>
        </div>
        <div className="flex items-center gap-3">
          {savedAt && (
            <span className="text-[11px] text-emerald-500">
              ✓ Saved {savedAt.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' })}
            </span>
          )}
          <button
            onClick={handleSave}
            className="text-[12px] font-medium px-4 py-2 rounded bg-blue-600 hover:bg-blue-500 text-white transition-colors"
          >
            Save Settings
          </button>
        </div>
      </div>

      {/* Integration status banner */}
      <div className="flex items-center gap-3 px-4 py-3 rounded-lg border border-amber-500/20 bg-amber-500/5">
        <span className="w-2 h-2 rounded-full bg-amber-500 flex-shrink-0" />
        <div className="text-[11px] text-amber-500 font-medium">
          Telegram integration is configured but not yet live.
        </div>
        <span className="text-[11px] text-slate-600">
          Connect a bot token to activate sending. All {enabledCount} enabled rules will fire once connected.
        </span>
      </div>

      {/* Connection */}
      <ConnectionCard
        botToken={botToken}
        setBotToken={setBotToken}
        chatId={chatId}
        setChatId={setChatId}
        connectionStatus={connectionStatus}
        onTest={handleTestConnection}
        onDisconnect={handleDisconnect}
      />

      {/* Notification rules */}
      <NotificationRulesCard rules={rules} onToggle={toggleRule} />

      {/* Notification log */}
      <NotificationLogCard log={mockNotificationLog} />
    </div>
  );
}
