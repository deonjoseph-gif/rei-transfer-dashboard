// ─── Telegram Bot API Integration ────────────────────────────────────────────
// Placeholder service — live sending activates when a valid bot token is
// configured in the Telegram settings panel.
//
// API reference: https://core.telegram.org/bots/api#sendmessage

const TELEGRAM_API_BASE = 'https://api.telegram.org/bot';

/**
 * Send a message to a Telegram chat.
 * @param {string} botToken - The Telegram bot token from BotFather
 * @param {string} chatId   - The target chat ID or @username
 * @param {string} text     - HTML-formatted message text
 * @param {object} options  - Additional Telegram API options
 */
export async function sendMessage(botToken, chatId, text, options = {}) {
  if (!botToken || !chatId) {
    console.warn('[Telegram] sendMessage skipped — bot token or chat ID not configured.');
    return { ok: false, reason: 'not_configured' };
  }

  // ── Activate this block when bot token is connected ──────────────────────
  // const url = `${TELEGRAM_API_BASE}${botToken}/sendMessage`;
  // try {
  //   const response = await fetch(url, {
  //     method: 'POST',
  //     headers: { 'Content-Type': 'application/json' },
  //     body: JSON.stringify({
  //       chat_id: chatId,
  //       text,
  //       parse_mode: 'HTML',
  //       disable_web_page_preview: true,
  //       ...options,
  //     }),
  //   });
  //   const data = await response.json();
  //   if (!data.ok) console.error('[Telegram] API error:', data);
  //   return data;
  // } catch (err) {
  //   console.error('[Telegram] Network error:', err);
  //   return { ok: false, reason: 'network_error' };
  // }
  // ─────────────────────────────────────────────────────────────────────────

  console.log('[Telegram] sendMessage (placeholder — token not yet connected):', { chatId, text });
  return { ok: true, placeholder: true };
}

/**
 * Validate a bot token by calling getMe.
 * Returns { ok, botName } on success, { ok: false } on failure.
 */
export async function validateBotToken(botToken) {
  if (!botToken) return { ok: false };

  // ── Activate this block when testing a real token ─────────────────────────
  // try {
  //   const response = await fetch(`${TELEGRAM_API_BASE}${botToken}/getMe`);
  //   const data = await response.json();
  //   if (data.ok) return { ok: true, botName: data.result.first_name };
  //   return { ok: false };
  // } catch {
  //   return { ok: false };
  // }
  // ─────────────────────────────────────────────────────────────────────────

  // Simulate a successful validation after a short delay (placeholder)
  await new Promise(resolve => setTimeout(resolve, 1200));
  return { ok: true, botName: 'REITransferBot' };
}

// ─── Notification Formatters ─────────────────────────────────────────────────
// Each formatter returns an HTML string ready for Telegram's parse_mode: HTML.

export function formatClientRedAlert({ name, sevenDayLeadAvg, assignedTo, lifecycleMonth }) {
  return [
    `<b>[ALERT] Client Dropped to Red</b>`,
    ``,
    `<b>Client:</b> ${name}`,
    `<b>7-day avg leads:</b> ${sevenDayLeadAvg.toFixed(1)} (Red threshold)`,
    `<b>Assigned:</b> ${assignedTo}`,
    `<b>Lifecycle:</b> Month ${lifecycleMonth}`,
    ``,
    `<i>Action required — review lead performance and contact client.</i>`,
  ].join('\n');
}

export function formatFounderEscalationAlert({ clientName, issueType, severity, assignedTo }) {
  return [
    `<b>[ESCALATION] Founder Required</b>`,
    ``,
    `<b>Client:</b> ${clientName}`,
    `<b>Issue:</b> ${issueType}`,
    `<b>Severity:</b> ${severity.toUpperCase()}`,
    `<b>Routed from:</b> ${assignedTo}`,
    ``,
    `<i>This requires your direct involvement. Target: 0 escalations.</i>`,
  ].join('\n');
}

export function formatDealClosedAlert({ clientName, value, source, closedBy }) {
  return [
    `<b>[CLOSED] New Deal</b>`,
    ``,
    `<b>Client:</b> ${clientName}`,
    `<b>Value:</b> $${value.toLocaleString()}/mo`,
    `<b>Source:</b> ${source}`,
    `<b>Closed by:</b> ${closedBy}`,
  ].join('\n');
}

export function formatFounderAssistedCloseAlert({ clientName, closedBy }) {
  return [
    `<b>[NOTE] Founder-Assisted Close Logged</b>`,
    ``,
    `<b>Client:</b> ${clientName}`,
    `<b>Assisted by:</b> Will Yu (founder)`,
    `<b>Closed by:</b> ${closedBy}`,
    ``,
    `<i>Reminder: ejection target is 0 founder-assisted closes per month.</i>`,
  ].join('\n');
}

export function formatCEOHireChecklistAlert({ itemLabel, completedCount, totalCount }) {
  const pct = Math.round((completedCount / totalCount) * 100);
  return [
    `<b>[CHECKLIST] CEO Hire Updated</b>`,
    ``,
    `<b>Completed:</b> ${itemLabel}`,
    `<b>Progress:</b> ${completedCount}/${totalCount} items (${pct}%)`,
    ``,
    pct === 100 ? `All checklist items complete — ready to extend offer.` : ``,
  ].join('\n');
}

export function formatDailyDigest({
  revenueMTD, targetLow, targetHigh,
  newLeadsYesterday, bookedCallsToday,
  clientsOnboarding, overdueOnboarding,
  openIssues, founderEscalations,
  costPerAppt, costPerApptTarget,
}) {
  const revPct = Math.round((revenueMTD / targetLow) * 100);
  const cpaFlag = costPerAppt <= costPerApptTarget ? 'On target' : 'Over target';

  return [
    `<b>Daily Digest — REI Transfer</b>`,
    `<i>${new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' })}</i>`,
    ``,
    `<b>Revenue MTD:</b> $${(revenueMTD / 1000).toFixed(1)}K (${revPct}% of $${targetLow / 1000}K–$${targetHigh / 1000}K target)`,
    `<b>New leads yesterday:</b> ${newLeadsYesterday}`,
    `<b>Booked calls today:</b> ${bookedCallsToday}`,
    ``,
    `<b>Onboarding:</b> ${clientsOnboarding} clients${overdueOnboarding > 0 ? ` · ${overdueOnboarding} overdue` : ''}`,
    `<b>Open issues:</b> ${openIssues} total · ${founderEscalations} require founder`,
    `<b>Cost/Appt (7d):</b> $${costPerAppt} vs $${costPerApptTarget} target — ${cpaFlag}`,
  ].join('\n');
}

export function formatWeeklySummary({
  q2Current, q2Target, q2Projected,
  revenueLastWeek, revenuePriorWeek,
  churnRiskCount, attributionGapPct,
  teamPulse, topReferralSource,
}) {
  const q2Pct = Math.round((q2Projected / q2Target) * 100);
  const weekDelta = revenueLastWeek - revenuePriorWeek;
  const weekDeltaSign = weekDelta >= 0 ? '+' : '';

  return [
    `<b>Weekly Summary — REI Transfer</b>`,
    `<i>Week of ${new Date().toLocaleDateString('en-US', { month: 'long', day: 'numeric' })}</i>`,
    ``,
    `<b>Q2 Progress:</b> Projecting $${(q2Projected / 1000).toFixed(0)}K vs $${(q2Target / 1000).toFixed(0)}K target (${q2Pct}%)`,
    `<b>Revenue last week:</b> $${(revenueLastWeek / 1000).toFixed(1)}K (${weekDeltaSign}$${(Math.abs(weekDelta) / 1000).toFixed(1)}K vs prior week)`,
    ``,
    `<b>Churn risk accounts:</b> ${churnRiskCount}`,
    `<b>Attribution gap:</b> ${attributionGapPct}% untracked (target &lt;10%)`,
    ``,
    `<b>Team Pulse:</b>`,
    ...teamPulse.map(m => `  • ${m.name} (${m.role}): ${m.status === 'green' ? 'On track' : m.status === 'yellow' ? 'Watch' : 'Behind'} — ${m.kpiSummary}`),
    ``,
    `<b>Top referral source:</b> ${topReferralSource}`,
  ].join('\n');
}

// ─── Mock Notification Log ────────────────────────────────────────────────────
export const mockNotificationLog = [
  {
    id: 'log-001',
    timestamp: '2026-03-25T08:00:08Z',
    trigger: 'Daily Digest',
    recipient: 'Will Yu',
    preview: 'Revenue MTD: $85.2K (85% of target). 14 booked calls today. 4 in onboarding...',
    status: 'sent',
  },
  {
    id: 'log-002',
    timestamp: '2026-03-24T14:32:11Z',
    trigger: 'Founder Escalation Created',
    recipient: 'Will Yu',
    preview: '[ESCALATION] Founder Required — Landmark Properties: Leads paused (campaign compliance hold)',
    status: 'sent',
  },
  {
    id: 'log-003',
    timestamp: '2026-03-24T11:18:44Z',
    trigger: 'Client Goes Red',
    recipient: 'Will Yu',
    preview: '[ALERT] Client Dropped to Red — Iris Yamamoto: 7-day avg dropped to 3.1 leads',
    status: 'sent',
  },
  {
    id: 'log-004',
    timestamp: '2026-03-24T08:00:05Z',
    trigger: 'Daily Digest',
    recipient: 'Will Yu',
    preview: 'Revenue MTD: $82.4K (82% of target). 11 booked calls today. 3 in onboarding...',
    status: 'sent',
  },
  {
    id: 'log-005',
    timestamp: '2026-03-23T16:45:22Z',
    trigger: 'Deal Closed',
    recipient: 'Will Yu',
    preview: '[CLOSED] Deal — Jordan Williams: $3,200/mo via Referral. Closed by Nick.',
    status: 'sent',
  },
  {
    id: 'log-006',
    timestamp: '2026-03-23T15:10:03Z',
    trigger: 'Founder-Assisted Close',
    recipient: 'Will Yu',
    preview: '[NOTE] Founder-Assisted Close — Marcus Chen. Ejection target: 0 this month.',
    status: 'failed',
  },
  {
    id: 'log-007',
    timestamp: '2026-03-23T08:00:11Z',
    trigger: 'Daily Digest',
    recipient: 'Will Yu',
    preview: 'Revenue MTD: $79.1K (79% of target). 9 booked calls today. 3 in onboarding...',
    status: 'sent',
  },
  {
    id: 'log-008',
    timestamp: '2026-03-22T10:04:51Z',
    trigger: 'Client Goes Red',
    recipient: 'Will Yu',
    preview: '[ALERT] Client Dropped to Red — Claudia Vega: 7-day avg dropped to 2.4 leads',
    status: 'sent',
  },
  {
    id: 'log-009',
    timestamp: '2026-03-22T08:00:07Z',
    trigger: 'Daily Digest',
    recipient: 'Will Yu',
    preview: 'Revenue MTD: $74.3K (74% of target). 12 booked calls today. 4 in onboarding...',
    status: 'sent',
  },
  {
    id: 'log-010',
    timestamp: '2026-03-21T09:30:18Z',
    trigger: 'CEO Hire Checklist',
    recipient: 'Will Yu',
    preview: '[CHECKLIST] CEO Hire — "Candidates in pipeline" completed. Progress: 2/5 (40%)',
    status: 'sent',
  },
  {
    id: 'log-011',
    timestamp: '2026-03-21T08:00:09Z',
    trigger: 'Daily Digest',
    recipient: 'Will Yu',
    preview: 'Revenue MTD: $68.5K (69% of target). 8 booked calls today. 2 in onboarding...',
    status: 'sent',
  },
  {
    id: 'log-012',
    timestamp: '2026-03-18T08:00:06Z',
    trigger: 'Daily Digest',
    recipient: 'Will Yu',
    preview: 'Revenue MTD: $61.2K (61% of target). 10 booked calls today. 3 in onboarding...',
    status: 'failed',
  },
  {
    id: 'log-013',
    timestamp: '2026-03-17T08:00:12Z',
    trigger: 'Weekly Summary',
    recipient: 'Will Yu',
    preview: 'Weekly Summary — Q2 projecting $310K. Revenue last week: $19.4K (+$2.1K vs prior)...',
    status: 'sent',
  },
  {
    id: 'log-014',
    timestamp: '2026-03-16T13:22:04Z',
    trigger: 'Founder Escalation Created',
    recipient: 'Will Yu',
    preview: '[ESCALATION] Founder Required — BlueLine Investments: Client threatening to churn',
    status: 'sent',
  },
  {
    id: 'log-015',
    timestamp: '2026-03-15T11:05:37Z',
    trigger: 'Deal Closed',
    recipient: 'Will Yu',
    preview: '[CLOSED] Deal — Samantha Reed: $2,900/mo via Paid Ads. Closed by Nick.',
    status: 'sent',
  },
];
