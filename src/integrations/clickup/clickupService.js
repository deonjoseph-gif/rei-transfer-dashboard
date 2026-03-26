// ─── ClickUp API Integration ─────────────────────────────────────────────────
// Placeholder service — live sync activates when a valid API token is
// configured in the ClickUp settings panel.
//
// API reference: https://clickup.com/api/

const CLICKUP_API_BASE = 'https://api.clickup.com/api/v2';

/**
 * Validate an API token by calling getAuthorizedUser.
 * Returns { ok, userName, userId } on success, { ok: false } on failure.
 */
export async function validateApiToken(apiToken) {
  if (!apiToken) return { ok: false };

  // ── Activate this block when testing a real token ─────────────────────────
  // try {
  //   const response = await fetch(`${CLICKUP_API_BASE}/user`, {
  //     headers: { Authorization: apiToken },
  //   });
  //   const data = await response.json();
  //   if (data.user) return { ok: true, userName: data.user.username, userId: data.user.id };
  //   return { ok: false };
  // } catch {
  //   return { ok: false };
  // }
  // ─────────────────────────────────────────────────────────────────────────

  await new Promise(resolve => setTimeout(resolve, 1400));
  return { ok: true, userName: 'will.yu@reitransfer.com' };
}

/**
 * Fetch workspaces (teams) for the authenticated user.
 */
export async function getWorkspaces(apiToken) {
  if (!apiToken) return [];

  // ── Activate when live ────────────────────────────────────────────────────
  // try {
  //   const response = await fetch(`${CLICKUP_API_BASE}/team`, {
  //     headers: { Authorization: apiToken },
  //   });
  //   const data = await response.json();
  //   return data.teams || [];
  // } catch {
  //   return [];
  // }
  // ─────────────────────────────────────────────────────────────────────────

  return mockWorkspaces;
}

/**
 * Fetch spaces for a given workspace ID.
 */
export async function getSpaces(apiToken, workspaceId) {
  if (!apiToken || !workspaceId) return [];

  // ── Activate when live ────────────────────────────────────────────────────
  // try {
  //   const response = await fetch(`${CLICKUP_API_BASE}/team/${workspaceId}/space`, {
  //     headers: { Authorization: apiToken },
  //   });
  //   const data = await response.json();
  //   return data.spaces || [];
  // } catch {
  //   return [];
  // }
  // ─────────────────────────────────────────────────────────────────────────

  return mockSpaces;
}

/**
 * Trigger a manual sync for a given sync rule.
 * Returns { ok, synced, errors } summary.
 */
export async function triggerSync(apiToken, ruleId) {
  if (!apiToken) return { ok: false, reason: 'not_configured' };

  // ── Activate when live ────────────────────────────────────────────────────
  // Real implementation would fetch tasks from the mapped ClickUp list
  // and push them into the relevant dashboard module's data store.
  // ─────────────────────────────────────────────────────────────────────────

  await new Promise(resolve => setTimeout(resolve, 900));
  console.log('[ClickUp] triggerSync (placeholder):', { ruleId });
  return { ok: true, synced: Math.floor(Math.random() * 12) + 3, errors: 0 };
}

// ─── Mock Data ────────────────────────────────────────────────────────────────

export const mockWorkspaces = [
  { id: 'ws-001', name: 'REI Transfer' },
];

export const mockSpaces = [
  { id: 'sp-001', name: 'Operations' },
  { id: 'sp-002', name: 'Sales' },
  { id: 'sp-003', name: 'Client Success' },
  { id: 'sp-004', name: 'Marketing' },
  { id: 'sp-005', name: 'Admin' },
];

// Default sync rules — maps team members to dashboard modules and ClickUp lists
export const defaultSyncRules = [
  {
    id: 'sync-bria',
    member: 'Bria',
    role: 'Client Success Manager',
    dashboardModule: 'Client Success',
    clickupList: 'CS Tasks',
    listId: null,
    enabled: true,
    lastSynced: '2026-03-25T07:58:02Z',
  },
  {
    id: 'sync-nick',
    member: 'Nick',
    role: 'Sales Manager',
    dashboardModule: 'Sales Pipeline',
    clickupList: 'Sales Tasks',
    listId: null,
    enabled: true,
    lastSynced: '2026-03-25T07:58:02Z',
  },
  {
    id: 'sync-christian',
    member: 'Christian',
    role: 'Onboarding Specialist',
    dashboardModule: 'Client Onboarding',
    clickupList: 'Onboarding Checklist',
    listId: null,
    enabled: true,
    lastSynced: '2026-03-25T07:58:02Z',
  },
  {
    id: 'sync-read',
    member: 'Read',
    role: 'Operations / Admin',
    dashboardModule: 'Admin',
    clickupList: 'Ops & Admin',
    listId: null,
    enabled: true,
    lastSynced: '2026-03-25T07:58:02Z',
  },
  {
    id: 'sync-kevin',
    member: 'Kevin',
    role: 'Media Buyer',
    dashboardModule: 'Marketing',
    clickupList: 'Marketing Campaigns',
    listId: null,
    enabled: false,
    lastSynced: null,
  },
];

export const mockSyncLog = [
  {
    id: 'sl-001',
    timestamp: '2026-03-25T07:58:02Z',
    member: 'Bria',
    module: 'Client Success',
    taskssynced: 9,
    status: 'success',
  },
  {
    id: 'sl-002',
    timestamp: '2026-03-25T07:58:02Z',
    member: 'Nick',
    module: 'Sales Pipeline',
    taskssynced: 7,
    status: 'success',
  },
  {
    id: 'sl-003',
    timestamp: '2026-03-25T07:58:02Z',
    member: 'Christian',
    module: 'Client Onboarding',
    taskssynced: 5,
    status: 'success',
  },
  {
    id: 'sl-004',
    timestamp: '2026-03-25T07:58:02Z',
    member: 'Read',
    module: 'Admin',
    taskssynced: 11,
    status: 'success',
  },
  {
    id: 'sl-005',
    timestamp: '2026-03-24T07:58:01Z',
    member: 'Bria',
    module: 'Client Success',
    taskssynced: 8,
    status: 'success',
  },
  {
    id: 'sl-006',
    timestamp: '2026-03-24T07:58:01Z',
    member: 'Nick',
    module: 'Sales Pipeline',
    taskssynced: 0,
    status: 'failed',
  },
  {
    id: 'sl-007',
    timestamp: '2026-03-23T07:58:00Z',
    member: 'Christian',
    module: 'Client Onboarding',
    taskssynced: 4,
    status: 'success',
  },
];
