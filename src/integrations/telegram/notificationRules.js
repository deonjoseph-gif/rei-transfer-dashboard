// Default notification rules — all toggleable from the Telegram settings panel.
// enabled: true means the rule is on by default.

export const defaultNotificationRules = [
  // ── CEO Alerts (immediate) ────────────────────────────────────────────────
  {
    id: 'ceo-client-red',
    group: 'CEO Alerts',
    frequency: 'immediate',
    trigger: 'Client goes Red',
    description: "Any client's 7-day lead average drops to Red status",
    recipient: 'Will Yu',
    enabled: true,
  },
  {
    id: 'ceo-founder-escalation',
    group: 'CEO Alerts',
    frequency: 'immediate',
    trigger: 'Founder escalation created',
    description: 'An open issue is routed to Will for direct involvement',
    recipient: 'Will Yu',
    enabled: true,
  },
  {
    id: 'ceo-deal-closed',
    group: 'CEO Alerts',
    frequency: 'immediate',
    trigger: 'Deal closed',
    description: 'A new client deal is closed — includes name, value, and source',
    recipient: 'Will Yu',
    enabled: true,
  },
  {
    id: 'ceo-founder-assisted-close',
    group: 'CEO Alerts',
    frequency: 'immediate',
    trigger: 'Founder-assisted close logged',
    description: 'Will was involved in closing a deal — reminder that ejection target is 0',
    recipient: 'Will Yu',
    enabled: true,
  },
  {
    id: 'ceo-hire-checklist',
    group: 'CEO Alerts',
    frequency: 'immediate',
    trigger: 'CEO hire checklist item completed',
    description: 'A step in the CEO hire checklist is marked complete',
    recipient: 'Will Yu',
    enabled: true,
  },

  // ── Daily Digest (8am every morning) ─────────────────────────────────────
  {
    id: 'daily-revenue-mtd',
    group: 'Daily Digest',
    frequency: 'daily',
    trigger: 'Revenue MTD vs target',
    description: 'Current month revenue vs $100K–$150K monthly target',
    recipient: 'Will Yu',
    enabled: true,
  },
  {
    id: 'daily-new-leads',
    group: 'Daily Digest',
    frequency: 'daily',
    trigger: 'New leads yesterday',
    description: 'Total new leads generated across all active campaigns yesterday',
    recipient: 'Will Yu',
    enabled: true,
  },
  {
    id: 'daily-booked-calls',
    group: 'Daily Digest',
    frequency: 'daily',
    trigger: 'Booked calls today',
    description: "Number of sales calls scheduled for today's calendar",
    recipient: 'Will Yu',
    enabled: true,
  },
  {
    id: 'daily-onboarding',
    group: 'Daily Digest',
    frequency: 'daily',
    trigger: 'Clients in onboarding + overdue',
    description: 'How many clients are in onboarding and which are past the 4-day target',
    recipient: 'Will Yu',
    enabled: true,
  },
  {
    id: 'daily-open-issues',
    group: 'Daily Digest',
    frequency: 'daily',
    trigger: 'Open issues requiring attention',
    description: 'Count of open tickets, escalated issues, and critical severity items',
    recipient: 'Will Yu',
    enabled: true,
  },
  {
    id: 'daily-cost-per-appt',
    group: 'Daily Digest',
    frequency: 'daily',
    trigger: 'Cost per appointment (trailing 7 days)',
    description: 'Blended cost per qualified appointment vs <$200 target',
    recipient: 'Will Yu',
    enabled: false,
  },

  // ── Weekly Summary (every Monday) ────────────────────────────────────────
  {
    id: 'weekly-q2-progress',
    group: 'Weekly Summary',
    frequency: 'weekly',
    trigger: 'Q2 progress vs quarterly target',
    description: 'Projected Q2 revenue vs $300K–$450K quarterly goal with pace status',
    recipient: 'Will Yu',
    enabled: true,
  },
  {
    id: 'weekly-revenue-wow',
    group: 'Weekly Summary',
    frequency: 'weekly',
    trigger: 'Revenue last week vs week prior',
    description: 'Week-over-week revenue comparison with dollar delta',
    recipient: 'Will Yu',
    enabled: true,
  },
  {
    id: 'weekly-churn-risk',
    group: 'Weekly Summary',
    frequency: 'weekly',
    trigger: 'Churn risk accounts',
    description: 'List of clients flagged by the churn risk engine this week',
    recipient: 'Will Yu',
    enabled: true,
  },
  {
    id: 'weekly-attribution-gap',
    group: 'Weekly Summary',
    frequency: 'weekly',
    trigger: 'Attribution gap percentage',
    description: 'Percentage of revenue with untracked source vs <10% target',
    recipient: 'Will Yu',
    enabled: false,
  },
  {
    id: 'weekly-team-pulse',
    group: 'Weekly Summary',
    frequency: 'weekly',
    trigger: 'Team pulse summary',
    description: 'Per-team-member KPI status — who is on track and who needs attention',
    recipient: 'Will Yu',
    enabled: true,
  },
  {
    id: 'weekly-top-referral',
    group: 'Weekly Summary',
    frequency: 'weekly',
    trigger: 'Top referral source this week',
    description: 'Highest-performing referral or lead source by deal volume',
    recipient: 'Will Yu',
    enabled: false,
  },
];

export const FREQUENCY_LABELS = {
  immediate: 'Immediate',
  daily:     'Daily · 8am',
  weekly:    'Weekly · Mon',
};

export const FREQUENCY_COLORS = {
  immediate: 'bg-red-500/8 text-red-400 border-red-500/15',
  daily:     'bg-blue-500/8 text-blue-400 border-blue-500/15',
  weekly:    'bg-purple-500/8 text-purple-400 border-purple-500/15',
};

export const GROUP_ORDER = ['CEO Alerts', 'Daily Digest', 'Weekly Summary'];
