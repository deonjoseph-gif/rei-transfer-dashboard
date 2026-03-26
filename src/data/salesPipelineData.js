// Sales Pipeline Dashboard — Mock Data & Helpers
// Models ~$80K/month revenue growing toward $100K-$150K target

export const PIPELINE_STAGES = [
  'New Lead', 'Triaged', 'Booked', 'Showed', 'Closed Won', 'Closed Lost',
];

export const reps = [
  { id: 'nick', name: 'Nick', role: 'closer', earningsTarget: { min: 10000, max: 12000 } },
  { id: 'bria', name: 'Bria', role: 'triage-backup' },
  { id: 'founder', name: 'Will', role: 'founder' },
];

// ─── Leads ──────────────────────────────────────────────────────────────
// ~45 leads distributed across stages, 50% referral, 30% paid, 20% recurring
// 10 Closed Won (~$80K), 5 Closed Lost, 6 Showed, 8 Booked, 8 Triaged, 8 New Lead

export const leads = [
  // ── Closed Won (10) — total ~$82K ──
  { id: 'lead-001', name: 'Marcus Johnson', businessName: 'Peak Property Transfers', source: 'referral', referralSourceName: 'Tom Anderson', stage: 'Closed Won', assignedTo: 'nick', triageRep: 'nick', closerRep: 'nick', dealValue: 9500, createdDate: '2026-02-15', stageEnteredDate: '2026-03-08', daysInStage: 16, bookedCallDate: '2026-02-28', showedUp: true, closedDate: '2026-03-08', activityHistory: [{ date: '2026-02-15', action: 'Lead created via referral from Tom Anderson', by: 'system' }, { date: '2026-02-16', action: 'Triaged — qualified', by: 'nick' }, { date: '2026-02-28', action: 'Discovery call booked', by: 'nick' }, { date: '2026-02-28', action: 'Showed up to call', by: 'nick' }, { date: '2026-03-08', action: 'Closed Won — signed contract', by: 'nick' }] },
  { id: 'lead-002', name: 'Sarah Kim', businessName: 'Horizon REI Solutions', source: 'paid_facebook', referralSourceName: null, stage: 'Closed Won', assignedTo: 'nick', triageRep: 'nick', closerRep: 'nick', dealValue: 7800, createdDate: '2026-02-18', stageEnteredDate: '2026-03-12', daysInStage: 12, bookedCallDate: '2026-03-02', showedUp: true, closedDate: '2026-03-12', activityHistory: [{ date: '2026-02-18', action: 'Lead from Facebook ad', by: 'system' }, { date: '2026-02-19', action: 'Triaged — qualified', by: 'nick' }, { date: '2026-03-02', action: 'Call booked', by: 'nick' }, { date: '2026-03-02', action: 'Showed up', by: 'nick' }, { date: '2026-03-12', action: 'Closed Won', by: 'nick' }] },
  { id: 'lead-003', name: 'David Chen', businessName: 'Summit Transfer Group', source: 'referral', referralSourceName: 'Lisa Chen', stage: 'Closed Won', assignedTo: 'nick', triageRep: 'bria', closerRep: 'nick', dealValue: 8200, createdDate: '2026-02-10', stageEnteredDate: '2026-03-05', daysInStage: 19, bookedCallDate: '2026-02-25', showedUp: true, closedDate: '2026-03-05', activityHistory: [{ date: '2026-02-10', action: 'Lead created via referral from Lisa Chen', by: 'system' }, { date: '2026-02-11', action: 'Triaged — qualified', by: 'bria' }, { date: '2026-02-25', action: 'Call booked', by: 'nick' }, { date: '2026-02-25', action: 'Showed up', by: 'nick' }, { date: '2026-03-05', action: 'Closed Won', by: 'nick' }] },
  { id: 'lead-004', name: 'Rachel Torres', businessName: 'Apex Property Solutions', source: 'referral', referralSourceName: 'Tom Anderson', stage: 'Closed Won', assignedTo: 'nick', triageRep: 'nick', closerRep: 'nick', dealValue: 11200, createdDate: '2026-02-05', stageEnteredDate: '2026-03-01', daysInStage: 23, bookedCallDate: '2026-02-20', showedUp: true, closedDate: '2026-03-01', activityHistory: [{ date: '2026-02-05', action: 'Lead via referral from Tom Anderson', by: 'system' }, { date: '2026-02-06', action: 'Triaged — high value', by: 'nick' }, { date: '2026-02-20', action: 'Call booked', by: 'nick' }, { date: '2026-02-20', action: 'Showed up', by: 'nick' }, { date: '2026-03-01', action: 'Closed Won — premium package', by: 'nick' }] },
  { id: 'lead-005', name: 'James Wright', businessName: 'Liberty Transfer Co', source: 'paid_google', referralSourceName: null, stage: 'Closed Won', assignedTo: 'nick', triageRep: 'nick', closerRep: 'nick', dealValue: 6500, createdDate: '2026-02-22', stageEnteredDate: '2026-03-15', daysInStage: 9, bookedCallDate: '2026-03-06', showedUp: true, closedDate: '2026-03-15', activityHistory: [{ date: '2026-02-22', action: 'Lead from Google ad', by: 'system' }, { date: '2026-02-23', action: 'Triaged — qualified', by: 'nick' }, { date: '2026-03-06', action: 'Call booked', by: 'nick' }, { date: '2026-03-06', action: 'Showed up', by: 'nick' }, { date: '2026-03-15', action: 'Closed Won', by: 'nick' }] },
  { id: 'lead-006', name: 'Amanda Rivera', businessName: 'Coastal REI Transfers', source: 'referral', referralSourceName: 'Mike Patterson', stage: 'Closed Won', assignedTo: 'nick', triageRep: 'bria', closerRep: 'nick', dealValue: 8800, createdDate: '2026-02-12', stageEnteredDate: '2026-03-10', daysInStage: 14, bookedCallDate: '2026-03-01', showedUp: true, closedDate: '2026-03-10', activityHistory: [{ date: '2026-02-12', action: 'Referral from Mike Patterson', by: 'system' }, { date: '2026-02-13', action: 'Triaged — qualified', by: 'bria' }, { date: '2026-03-01', action: 'Call booked', by: 'nick' }, { date: '2026-03-01', action: 'Showed up', by: 'nick' }, { date: '2026-03-10', action: 'Closed Won', by: 'nick' }] },
  { id: 'lead-007', name: 'Kevin Park', businessName: 'Redwood Property Group', source: 'recurring', referralSourceName: null, stage: 'Closed Won', assignedTo: 'nick', triageRep: 'nick', closerRep: 'nick', dealValue: 7200, createdDate: '2026-02-08', stageEnteredDate: '2026-03-03', daysInStage: 21, bookedCallDate: '2026-02-22', showedUp: true, closedDate: '2026-03-03', activityHistory: [{ date: '2026-02-08', action: 'Recurring client — expansion deal', by: 'system' }, { date: '2026-02-09', action: 'Triaged', by: 'nick' }, { date: '2026-02-22', action: 'Call booked', by: 'nick' }, { date: '2026-02-22', action: 'Showed up', by: 'nick' }, { date: '2026-03-03', action: 'Closed Won — upsell', by: 'nick' }] },
  { id: 'lead-008', name: 'Michelle Foster', businessName: 'Pinnacle Transfers LLC', source: 'referral', referralSourceName: 'Lisa Chen', stage: 'Closed Won', assignedTo: 'nick', triageRep: 'nick', closerRep: 'nick', dealValue: 9100, createdDate: '2026-02-20', stageEnteredDate: '2026-03-18', daysInStage: 6, bookedCallDate: '2026-03-10', showedUp: true, closedDate: '2026-03-18', activityHistory: [{ date: '2026-02-20', action: 'Referral from Lisa Chen', by: 'system' }, { date: '2026-02-21', action: 'Triaged — qualified', by: 'nick' }, { date: '2026-03-10', action: 'Call booked', by: 'nick' }, { date: '2026-03-10', action: 'Showed up', by: 'nick' }, { date: '2026-03-18', action: 'Closed Won', by: 'nick' }] },
  { id: 'lead-009', name: 'Brian Lopez', businessName: 'Evergreen REI Services', source: 'recurring', referralSourceName: null, stage: 'Closed Won', assignedTo: 'nick', triageRep: 'nick', closerRep: 'nick', dealValue: 6800, createdDate: '2026-02-25', stageEnteredDate: '2026-03-20', daysInStage: 4, bookedCallDate: '2026-03-12', showedUp: true, closedDate: '2026-03-20', activityHistory: [{ date: '2026-02-25', action: 'Recurring client upsell opportunity', by: 'system' }, { date: '2026-02-26', action: 'Triaged', by: 'nick' }, { date: '2026-03-12', action: 'Call booked', by: 'nick' }, { date: '2026-03-12', action: 'Showed up', by: 'nick' }, { date: '2026-03-20', action: 'Closed Won', by: 'nick' }] },
  { id: 'lead-010', name: 'Stephanie Hayes', businessName: 'Keystone Transfer Partners', source: 'paid_youtube', referralSourceName: null, stage: 'Closed Won', assignedTo: 'nick', triageRep: 'bria', closerRep: 'founder', dealValue: 7300, createdDate: '2026-02-14', stageEnteredDate: '2026-03-06', daysInStage: 18, bookedCallDate: '2026-02-27', showedUp: true, closedDate: '2026-03-06', activityHistory: [{ date: '2026-02-14', action: 'Lead from YouTube ad', by: 'system' }, { date: '2026-02-15', action: 'Triaged — qualified', by: 'bria' }, { date: '2026-02-27', action: 'Call booked', by: 'nick' }, { date: '2026-02-27', action: 'Showed up', by: 'nick' }, { date: '2026-03-06', action: 'Closed Won — founder assisted close', by: 'founder' }] },

  // ── Closed Lost (5) ──
  { id: 'lead-011', name: 'Robert Green', businessName: 'Valor Property Group', source: 'paid_facebook', referralSourceName: null, stage: 'Closed Lost', assignedTo: 'nick', triageRep: 'nick', closerRep: 'nick', dealValue: 5500, createdDate: '2026-02-17', stageEnteredDate: '2026-03-09', daysInStage: 15, bookedCallDate: '2026-03-01', showedUp: true, closedDate: '2026-03-09', activityHistory: [{ date: '2026-02-17', action: 'Lead from Facebook ad', by: 'system' }, { date: '2026-02-18', action: 'Triaged — qualified', by: 'nick' }, { date: '2026-03-01', action: 'Call booked', by: 'nick' }, { date: '2026-03-01', action: 'Showed up', by: 'nick' }, { date: '2026-03-09', action: 'Closed Lost — budget issues', by: 'nick' }] },
  { id: 'lead-012', name: 'Jennifer Walsh', businessName: 'Frontier Transfers', source: 'referral', referralSourceName: 'Dave Morrison', stage: 'Closed Lost', assignedTo: 'nick', triageRep: 'nick', closerRep: 'nick', dealValue: 6200, createdDate: '2026-02-19', stageEnteredDate: '2026-03-14', daysInStage: 10, bookedCallDate: '2026-03-05', showedUp: true, closedDate: '2026-03-14', activityHistory: [{ date: '2026-02-19', action: 'Referral from Dave Morrison', by: 'system' }, { date: '2026-02-20', action: 'Triaged', by: 'nick' }, { date: '2026-03-05', action: 'Call booked', by: 'nick' }, { date: '2026-03-05', action: 'Showed up', by: 'nick' }, { date: '2026-03-14', action: 'Closed Lost — went with competitor', by: 'nick' }] },
  { id: 'lead-013', name: 'Chris Nakamura', businessName: 'Pacific REI Group', source: 'paid_google', referralSourceName: null, stage: 'Closed Lost', assignedTo: 'nick', triageRep: 'bria', closerRep: 'nick', dealValue: 4800, createdDate: '2026-03-01', stageEnteredDate: '2026-03-19', daysInStage: 5, bookedCallDate: '2026-03-10', showedUp: true, closedDate: '2026-03-19', activityHistory: [{ date: '2026-03-01', action: 'Lead from Google ad', by: 'system' }, { date: '2026-03-02', action: 'Triaged', by: 'bria' }, { date: '2026-03-10', action: 'Call booked', by: 'nick' }, { date: '2026-03-10', action: 'Showed up', by: 'nick' }, { date: '2026-03-19', action: 'Closed Lost — timing not right', by: 'nick' }] },
  { id: 'lead-014', name: 'Laura Bennett', businessName: 'Cascade Transfer Services', source: 'recurring', referralSourceName: null, stage: 'Closed Lost', assignedTo: 'nick', triageRep: 'nick', closerRep: 'nick', dealValue: 5100, createdDate: '2026-03-03', stageEnteredDate: '2026-03-21', daysInStage: 3, bookedCallDate: '2026-03-14', showedUp: true, closedDate: '2026-03-21', activityHistory: [{ date: '2026-03-03', action: 'Recurring client expansion inquiry', by: 'system' }, { date: '2026-03-04', action: 'Triaged', by: 'nick' }, { date: '2026-03-14', action: 'Call booked', by: 'nick' }, { date: '2026-03-14', action: 'Showed up', by: 'nick' }, { date: '2026-03-21', action: 'Closed Lost — decided to stay current plan', by: 'nick' }] },
  { id: 'lead-015', name: 'Tyler Brooks', businessName: 'Granite Property Transfers', source: 'paid_facebook', referralSourceName: null, stage: 'Closed Lost', assignedTo: 'nick', triageRep: 'nick', closerRep: 'nick', dealValue: 7000, createdDate: '2026-02-24', stageEnteredDate: '2026-03-17', daysInStage: 7, bookedCallDate: '2026-03-08', showedUp: false, closedDate: '2026-03-17', activityHistory: [{ date: '2026-02-24', action: 'Lead from Facebook ad', by: 'system' }, { date: '2026-02-25', action: 'Triaged', by: 'nick' }, { date: '2026-03-08', action: 'Call booked', by: 'nick' }, { date: '2026-03-08', action: 'No-show', by: 'system' }, { date: '2026-03-17', action: 'Closed Lost — unresponsive after no-show', by: 'nick' }] },

  // ── Showed (6) — currently in showed stage, waiting for close ──
  { id: 'lead-016', name: 'Daniel Ortiz', businessName: 'Trailblazer REI', source: 'referral', referralSourceName: 'Tom Anderson', stage: 'Showed', assignedTo: 'nick', triageRep: 'nick', closerRep: 'nick', dealValue: 8500, createdDate: '2026-03-05', stageEnteredDate: '2026-03-19', daysInStage: 5, bookedCallDate: '2026-03-19', showedUp: true, closedDate: null, activityHistory: [{ date: '2026-03-05', action: 'Referral from Tom Anderson', by: 'system' }, { date: '2026-03-06', action: 'Triaged — qualified', by: 'nick' }, { date: '2026-03-19', action: 'Call booked and showed up', by: 'nick' }] },
  { id: 'lead-017', name: 'Megan Carter', businessName: 'Bridgeport Transfers', source: 'paid_google', referralSourceName: null, stage: 'Showed', assignedTo: 'nick', triageRep: 'bria', closerRep: 'nick', dealValue: 6800, createdDate: '2026-03-07', stageEnteredDate: '2026-03-20', daysInStage: 4, bookedCallDate: '2026-03-20', showedUp: true, closedDate: null, activityHistory: [{ date: '2026-03-07', action: 'Lead from Google ad', by: 'system' }, { date: '2026-03-08', action: 'Triaged', by: 'bria' }, { date: '2026-03-20', action: 'Showed up to call', by: 'nick' }] },
  { id: 'lead-018', name: 'Eric Simmons', businessName: 'Atlas Transfer Partners', source: 'referral', referralSourceName: 'Sandra Wells', stage: 'Showed', assignedTo: 'nick', triageRep: 'nick', closerRep: 'nick', dealValue: 9200, createdDate: '2026-03-04', stageEnteredDate: '2026-03-18', daysInStage: 6, bookedCallDate: '2026-03-18', showedUp: true, closedDate: null, activityHistory: [{ date: '2026-03-04', action: 'Referral from Sandra Wells', by: 'system' }, { date: '2026-03-05', action: 'Triaged — high value lead', by: 'nick' }, { date: '2026-03-18', action: 'Showed up to call', by: 'nick' }] },
  { id: 'lead-019', name: 'Nicole Pham', businessName: 'Crestview REI Services', source: 'paid_facebook', referralSourceName: null, stage: 'Showed', assignedTo: 'nick', triageRep: 'nick', closerRep: 'nick', dealValue: 5900, createdDate: '2026-03-10', stageEnteredDate: '2026-03-22', daysInStage: 2, bookedCallDate: '2026-03-22', showedUp: true, closedDate: null, activityHistory: [{ date: '2026-03-10', action: 'Lead from Facebook ad', by: 'system' }, { date: '2026-03-11', action: 'Triaged', by: 'nick' }, { date: '2026-03-22', action: 'Showed up to call', by: 'nick' }] },
  { id: 'lead-020', name: 'Jason Lee', businessName: 'Meridian Property Transfers', source: 'referral', referralSourceName: 'Mike Patterson', stage: 'Showed', assignedTo: 'nick', triageRep: 'nick', closerRep: 'nick', dealValue: 7600, createdDate: '2026-03-08', stageEnteredDate: '2026-03-21', daysInStage: 3, bookedCallDate: '2026-03-21', showedUp: true, closedDate: null, activityHistory: [{ date: '2026-03-08', action: 'Referral from Mike Patterson', by: 'system' }, { date: '2026-03-09', action: 'Triaged', by: 'nick' }, { date: '2026-03-21', action: 'Showed up', by: 'nick' }] },
  { id: 'lead-021', name: 'Alicia Ramirez', businessName: 'Vanguard Transfer Co', source: 'recurring', referralSourceName: null, stage: 'Showed', assignedTo: 'nick', triageRep: 'nick', closerRep: 'nick', dealValue: 6100, createdDate: '2026-03-06', stageEnteredDate: '2026-03-20', daysInStage: 4, bookedCallDate: '2026-03-20', showedUp: true, closedDate: null, activityHistory: [{ date: '2026-03-06', action: 'Recurring client — new market expansion', by: 'system' }, { date: '2026-03-07', action: 'Triaged', by: 'nick' }, { date: '2026-03-20', action: 'Showed up', by: 'nick' }] },

  // ── Booked (8) — mix of will-show and no-shows to hit ~33% show rate ──
  { id: 'lead-022', name: 'William Chang', businessName: 'Northstar REI Group', source: 'referral', referralSourceName: 'Sandra Wells', stage: 'Booked', assignedTo: 'nick', triageRep: 'nick', closerRep: 'nick', dealValue: 7400, createdDate: '2026-03-12', stageEnteredDate: '2026-03-18', daysInStage: 6, bookedCallDate: '2026-03-25', showedUp: null, closedDate: null, activityHistory: [{ date: '2026-03-12', action: 'Referral from Sandra Wells', by: 'system' }, { date: '2026-03-13', action: 'Triaged — qualified', by: 'nick' }, { date: '2026-03-18', action: 'Call booked for 3/25', by: 'nick' }] },
  { id: 'lead-023', name: 'Priya Sharma', businessName: 'Elevation Property Services', source: 'paid_facebook', referralSourceName: null, stage: 'Booked', assignedTo: 'nick', triageRep: 'bria', closerRep: 'nick', dealValue: 5800, createdDate: '2026-03-14', stageEnteredDate: '2026-03-19', daysInStage: 5, bookedCallDate: '2026-03-26', showedUp: null, closedDate: null, activityHistory: [{ date: '2026-03-14', action: 'Lead from Facebook ad', by: 'system' }, { date: '2026-03-15', action: 'Triaged', by: 'bria' }, { date: '2026-03-19', action: 'Call booked for 3/26', by: 'nick' }] },
  { id: 'lead-024', name: 'Andre Williams', businessName: 'Ironclad Transfers', source: 'paid_google', referralSourceName: null, stage: 'Booked', assignedTo: 'nick', triageRep: 'nick', closerRep: 'nick', dealValue: 6300, createdDate: '2026-03-13', stageEnteredDate: '2026-03-20', daysInStage: 4, bookedCallDate: '2026-03-27', showedUp: null, closedDate: null, activityHistory: [{ date: '2026-03-13', action: 'Lead from Google ad', by: 'system' }, { date: '2026-03-14', action: 'Triaged', by: 'nick' }, { date: '2026-03-20', action: 'Call booked for 3/27', by: 'nick' }] },
  { id: 'lead-025', name: 'Heather Morrison', businessName: 'Sapphire REI Solutions', source: 'referral', referralSourceName: 'Dave Morrison', stage: 'Booked', assignedTo: 'nick', triageRep: 'nick', closerRep: 'nick', dealValue: 8100, createdDate: '2026-03-11', stageEnteredDate: '2026-03-17', daysInStage: 7, bookedCallDate: '2026-03-25', showedUp: null, closedDate: null, activityHistory: [{ date: '2026-03-11', action: 'Referral from Dave Morrison', by: 'system' }, { date: '2026-03-12', action: 'Triaged — qualified', by: 'nick' }, { date: '2026-03-17', action: 'Call booked for 3/25', by: 'nick' }] },
  { id: 'lead-026', name: 'Carlos Mendez', businessName: 'Falcon Transfer Group', source: 'paid_youtube', referralSourceName: null, stage: 'Booked', assignedTo: 'nick', triageRep: 'nick', closerRep: 'nick', dealValue: 5500, createdDate: '2026-03-15', stageEnteredDate: '2026-03-21', daysInStage: 3, bookedCallDate: '2026-03-28', showedUp: null, closedDate: null, activityHistory: [{ date: '2026-03-15', action: 'Lead from YouTube ad', by: 'system' }, { date: '2026-03-16', action: 'Triaged', by: 'nick' }, { date: '2026-03-21', action: 'Call booked for 3/28', by: 'nick' }] },
  { id: 'lead-027', name: 'Tanya Reeves', businessName: 'Sterling Property Transfers', source: 'referral', referralSourceName: 'Rachel Kim', stage: 'Booked', assignedTo: 'nick', triageRep: 'bria', closerRep: 'nick', dealValue: 7900, createdDate: '2026-03-10', stageEnteredDate: '2026-03-16', daysInStage: 8, bookedCallDate: '2026-03-26', showedUp: null, closedDate: null, activityHistory: [{ date: '2026-03-10', action: 'Referral from Rachel Kim', by: 'system' }, { date: '2026-03-11', action: 'Triaged', by: 'bria' }, { date: '2026-03-16', action: 'Call booked for 3/26', by: 'nick' }] },
  { id: 'lead-028', name: 'Ryan O\'Brien', businessName: 'Patriot REI Services', source: 'recurring', referralSourceName: null, stage: 'Booked', assignedTo: 'nick', triageRep: 'nick', closerRep: 'nick', dealValue: 6600, createdDate: '2026-03-16', stageEnteredDate: '2026-03-22', daysInStage: 2, bookedCallDate: '2026-03-29', showedUp: null, closedDate: null, activityHistory: [{ date: '2026-03-16', action: 'Recurring client — new territory', by: 'system' }, { date: '2026-03-17', action: 'Triaged', by: 'nick' }, { date: '2026-03-22', action: 'Call booked for 3/29', by: 'nick' }] },
  { id: 'lead-029', name: 'Diana Kowalski', businessName: 'Zenith Transfer LLC', source: 'paid_facebook', referralSourceName: null, stage: 'Booked', assignedTo: 'nick', triageRep: 'nick', closerRep: 'nick', dealValue: 5200, createdDate: '2026-03-17', stageEnteredDate: '2026-03-23', daysInStage: 1, bookedCallDate: '2026-03-28', showedUp: null, closedDate: null, activityHistory: [{ date: '2026-03-17', action: 'Lead from Facebook ad', by: 'system' }, { date: '2026-03-18', action: 'Triaged', by: 'nick' }, { date: '2026-03-23', action: 'Call booked for 3/28', by: 'nick' }] },

  // ── Triaged (8) ──
  { id: 'lead-030', name: 'Omar Hassan', businessName: 'Eagle Rock Transfers', source: 'referral', referralSourceName: 'Tom Anderson', stage: 'Triaged', assignedTo: 'nick', triageRep: 'nick', closerRep: null, dealValue: 7200, createdDate: '2026-03-18', stageEnteredDate: '2026-03-19', daysInStage: 5, bookedCallDate: null, showedUp: null, closedDate: null, activityHistory: [{ date: '2026-03-18', action: 'Referral from Tom Anderson', by: 'system' }, { date: '2026-03-19', action: 'Triaged — qualified, scheduling call', by: 'nick' }] },
  { id: 'lead-031', name: 'Samantha Blake', businessName: 'Compass Property Solutions', source: 'paid_facebook', referralSourceName: null, stage: 'Triaged', assignedTo: 'nick', triageRep: 'bria', closerRep: null, dealValue: 5600, createdDate: '2026-03-17', stageEnteredDate: '2026-03-18', daysInStage: 6, bookedCallDate: null, showedUp: null, closedDate: null, activityHistory: [{ date: '2026-03-17', action: 'Lead from Facebook ad', by: 'system' }, { date: '2026-03-18', action: 'Triaged — qualified', by: 'bria' }] },
  { id: 'lead-032', name: 'Matt Sullivan', businessName: 'Titan REI Group', source: 'paid_google', referralSourceName: null, stage: 'Triaged', assignedTo: 'nick', triageRep: 'nick', closerRep: null, dealValue: 6400, createdDate: '2026-03-19', stageEnteredDate: '2026-03-20', daysInStage: 4, bookedCallDate: null, showedUp: null, closedDate: null, activityHistory: [{ date: '2026-03-19', action: 'Lead from Google ad', by: 'system' }, { date: '2026-03-20', action: 'Triaged — qualified', by: 'nick' }] },
  { id: 'lead-033', name: 'Lisa Tran', businessName: 'Beacon Transfer Services', source: 'referral', referralSourceName: 'Lisa Chen', stage: 'Triaged', assignedTo: 'nick', triageRep: 'nick', closerRep: null, dealValue: 8300, createdDate: '2026-03-20', stageEnteredDate: '2026-03-21', daysInStage: 3, bookedCallDate: null, showedUp: null, closedDate: null, activityHistory: [{ date: '2026-03-20', action: 'Referral from Lisa Chen', by: 'system' }, { date: '2026-03-21', action: 'Triaged — high value', by: 'nick' }] },
  { id: 'lead-034', name: 'Greg Foster', businessName: 'Pioneer Property Transfers', source: 'paid_youtube', referralSourceName: null, stage: 'Triaged', assignedTo: 'nick', triageRep: 'nick', closerRep: null, dealValue: 5100, createdDate: '2026-03-20', stageEnteredDate: '2026-03-21', daysInStage: 3, bookedCallDate: null, showedUp: null, closedDate: null, activityHistory: [{ date: '2026-03-20', action: 'Lead from YouTube ad', by: 'system' }, { date: '2026-03-21', action: 'Triaged — qualified', by: 'nick' }] },
  { id: 'lead-035', name: 'Angela Watts', businessName: 'Heritage REI Solutions', source: 'referral', referralSourceName: 'Mike Patterson', stage: 'Triaged', assignedTo: 'nick', triageRep: 'bria', closerRep: null, dealValue: 7500, createdDate: '2026-03-21', stageEnteredDate: '2026-03-22', daysInStage: 2, bookedCallDate: null, showedUp: null, closedDate: null, activityHistory: [{ date: '2026-03-21', action: 'Referral from Mike Patterson', by: 'system' }, { date: '2026-03-22', action: 'Triaged — qualified', by: 'bria' }] },
  { id: 'lead-036', name: 'Derek Johnson', businessName: 'Landmark Transfers Inc', source: 'recurring', referralSourceName: null, stage: 'Triaged', assignedTo: 'nick', triageRep: 'nick', closerRep: null, dealValue: 6000, createdDate: '2026-03-22', stageEnteredDate: '2026-03-23', daysInStage: 1, bookedCallDate: null, showedUp: null, closedDate: null, activityHistory: [{ date: '2026-03-22', action: 'Recurring client new deal', by: 'system' }, { date: '2026-03-23', action: 'Triaged', by: 'nick' }] },
  { id: 'lead-037', name: 'Vanessa Cruz', businessName: 'Summit View Property Group', source: 'paid_facebook', referralSourceName: null, stage: 'Triaged', assignedTo: 'nick', triageRep: 'nick', closerRep: null, dealValue: 5300, createdDate: '2026-03-22', stageEnteredDate: '2026-03-23', daysInStage: 1, bookedCallDate: null, showedUp: null, closedDate: null, activityHistory: [{ date: '2026-03-22', action: 'Lead from Facebook ad', by: 'system' }, { date: '2026-03-23', action: 'Triaged — qualified', by: 'nick' }] },

  // ── New Lead (8) — just came in, not triaged yet ──
  { id: 'lead-038', name: 'Tony Russo', businessName: 'Empire Transfer Solutions', source: 'referral', referralSourceName: 'Rachel Kim', stage: 'New Lead', assignedTo: 'nick', triageRep: null, closerRep: null, dealValue: 6800, createdDate: '2026-03-23', stageEnteredDate: '2026-03-23', daysInStage: 1, bookedCallDate: null, showedUp: null, closedDate: null, activityHistory: [{ date: '2026-03-23', action: 'Referral from Rachel Kim', by: 'system' }] },
  { id: 'lead-039', name: 'Jasmine Powell', businessName: 'Oakridge REI Services', source: 'paid_google', referralSourceName: null, stage: 'New Lead', assignedTo: 'nick', triageRep: null, closerRep: null, dealValue: 5400, createdDate: '2026-03-23', stageEnteredDate: '2026-03-23', daysInStage: 1, bookedCallDate: null, showedUp: null, closedDate: null, activityHistory: [{ date: '2026-03-23', action: 'Lead from Google ad', by: 'system' }] },
  { id: 'lead-040', name: 'Nathan Cole', businessName: 'Prestige Property Transfers', source: 'referral', referralSourceName: 'Sandra Wells', stage: 'New Lead', assignedTo: 'nick', triageRep: null, closerRep: null, dealValue: 8700, createdDate: '2026-03-23', stageEnteredDate: '2026-03-23', daysInStage: 1, bookedCallDate: null, showedUp: null, closedDate: null, activityHistory: [{ date: '2026-03-23', action: 'Referral from Sandra Wells', by: 'system' }] },
  { id: 'lead-041', name: 'Kelly Nguyen', businessName: 'Pacific Crest Transfers', source: 'paid_facebook', referralSourceName: null, stage: 'New Lead', assignedTo: 'nick', triageRep: null, closerRep: null, dealValue: 4900, createdDate: '2026-03-24', stageEnteredDate: '2026-03-24', daysInStage: 0, bookedCallDate: null, showedUp: null, closedDate: null, activityHistory: [{ date: '2026-03-24', action: 'Lead from Facebook ad', by: 'system' }] },
  { id: 'lead-042', name: 'Marcus Reed', businessName: 'Titan Property Group', source: 'recurring', referralSourceName: null, stage: 'New Lead', assignedTo: 'nick', triageRep: null, closerRep: null, dealValue: 6200, createdDate: '2026-03-24', stageEnteredDate: '2026-03-24', daysInStage: 0, bookedCallDate: null, showedUp: null, closedDate: null, activityHistory: [{ date: '2026-03-24', action: 'Recurring client new inquiry', by: 'system' }] },
  { id: 'lead-043', name: 'Sophia Martinez', businessName: 'Golden State REI', source: 'referral', referralSourceName: 'Tom Anderson', stage: 'New Lead', assignedTo: 'nick', triageRep: null, closerRep: null, dealValue: 7100, createdDate: '2026-03-24', stageEnteredDate: '2026-03-24', daysInStage: 0, bookedCallDate: null, showedUp: null, closedDate: null, activityHistory: [{ date: '2026-03-24', action: 'Referral from Tom Anderson', by: 'system' }] },
  { id: 'lead-044', name: 'Ian Cooper', businessName: 'Ridgeline Transfer Partners', source: 'paid_youtube', referralSourceName: null, stage: 'New Lead', assignedTo: 'nick', triageRep: null, closerRep: null, dealValue: 5600, createdDate: '2026-03-24', stageEnteredDate: '2026-03-24', daysInStage: 0, bookedCallDate: null, showedUp: null, closedDate: null, activityHistory: [{ date: '2026-03-24', action: 'Lead from YouTube ad', by: 'system' }] },
  { id: 'lead-045', name: 'Brittany Hall', businessName: 'Cornerstone REI Services', source: 'paid_facebook', referralSourceName: null, stage: 'New Lead', assignedTo: 'nick', triageRep: null, closerRep: null, dealValue: 5800, createdDate: '2026-03-24', stageEnteredDate: '2026-03-24', daysInStage: 0, bookedCallDate: null, showedUp: null, closedDate: null, activityHistory: [{ date: '2026-03-24', action: 'Lead from Facebook ad', by: 'system' }] },
];

// ─── Weekly Metrics (8 weeks) ────────────────────────────────────────────
export const weeklyMetrics = [
  { week: 'W4 Jan', weekStart: '2026-01-26', newLeads: 9, bookedCalls: 3, showed: 1, closedWon: 1, closedLost: 1, adSpend: 2100, costPerQualifiedCall: 340, showUpRate: 25, revenue: 6500 },
  { week: 'W1 Feb', weekStart: '2026-02-02', newLeads: 10, bookedCalls: 4, showed: 1, closedWon: 1, closedLost: 0, adSpend: 2200, costPerQualifiedCall: 330, showUpRate: 25, revenue: 7200 },
  { week: 'W2 Feb', weekStart: '2026-02-09', newLeads: 11, bookedCalls: 4, showed: 2, closedWon: 2, closedLost: 1, adSpend: 2150, costPerQualifiedCall: 318, showUpRate: 33, revenue: 17000 },
  { week: 'W3 Feb', weekStart: '2026-02-16', newLeads: 12, bookedCalls: 5, showed: 2, closedWon: 1, closedLost: 1, adSpend: 2300, costPerQualifiedCall: 310, showUpRate: 29, revenue: 7800 },
  { week: 'W4 Feb', weekStart: '2026-02-23', newLeads: 11, bookedCalls: 5, showed: 2, closedWon: 2, closedLost: 1, adSpend: 2100, costPerQualifiedCall: 300, showUpRate: 33, revenue: 15700 },
  { week: 'W1 Mar', weekStart: '2026-03-02', newLeads: 12, bookedCalls: 5, showed: 2, closedWon: 2, closedLost: 1, adSpend: 2250, costPerQualifiedCall: 306, showUpRate: 33, revenue: 16000 },
  { week: 'W2 Mar', weekStart: '2026-03-09', newLeads: 13, bookedCalls: 5, showed: 2, closedWon: 2, closedLost: 1, adSpend: 2100, costPerQualifiedCall: 295, showUpRate: 33, revenue: 16400 },
  { week: 'W3 Mar', weekStart: '2026-03-16', newLeads: 14, bookedCalls: 6, showed: 2, closedWon: 3, closedLost: 1, adSpend: 2000, costPerQualifiedCall: 286, showUpRate: 35, revenue: 21400 },
];

// ─── Monthly Revenue ─────────────────────────────────────────────────────
export const monthlyRevenue = [
  { month: 'Jan', total: 71200, referral: 35600, paid: 21360, recurring: 14240, unattributed: 17800, closedDeals: 8 },
  { month: 'Feb', total: 76800, referral: 38400, paid: 23040, recurring: 15360, unattributed: 16500, closedDeals: 9 },
  { month: 'Mar', total: 82400, referral: 41200, paid: 24720, recurring: 16480, unattributed: 18900, closedDeals: 10 },
];

// ─── Referral Log ────────────────────────────────────────────────────────
export const referralLog = [
  { id: 'ref-001', sourceName: 'Tom Anderson', clientName: 'Marcus Johnson', dealValue: 9500, date: '2026-02-15', status: 'closed_won' },
  { id: 'ref-002', sourceName: 'Lisa Chen', clientName: 'David Chen', dealValue: 8200, date: '2026-02-10', status: 'closed_won' },
  { id: 'ref-003', sourceName: 'Tom Anderson', clientName: 'Rachel Torres', dealValue: 11200, date: '2026-02-05', status: 'closed_won' },
  { id: 'ref-004', sourceName: 'Mike Patterson', clientName: 'Amanda Rivera', dealValue: 8800, date: '2026-02-12', status: 'closed_won' },
  { id: 'ref-005', sourceName: 'Lisa Chen', clientName: 'Michelle Foster', dealValue: 9100, date: '2026-02-20', status: 'closed_won' },
  { id: 'ref-006', sourceName: 'Dave Morrison', clientName: 'Jennifer Walsh', dealValue: 6200, date: '2026-02-19', status: 'closed_lost' },
  { id: 'ref-007', sourceName: 'Tom Anderson', clientName: 'Daniel Ortiz', dealValue: 8500, date: '2026-03-05', status: 'pending' },
  { id: 'ref-008', sourceName: 'Sandra Wells', clientName: 'Eric Simmons', dealValue: 9200, date: '2026-03-04', status: 'pending' },
  { id: 'ref-009', sourceName: 'Mike Patterson', clientName: 'Jason Lee', dealValue: 7600, date: '2026-03-08', status: 'pending' },
  { id: 'ref-010', sourceName: 'Sandra Wells', clientName: 'William Chang', dealValue: 7400, date: '2026-03-12', status: 'pending' },
  { id: 'ref-011', sourceName: 'Dave Morrison', clientName: 'Heather Morrison', dealValue: 8100, date: '2026-03-11', status: 'pending' },
  { id: 'ref-012', sourceName: 'Rachel Kim', clientName: 'Tanya Reeves', dealValue: 7900, date: '2026-03-10', status: 'pending' },
  { id: 'ref-013', sourceName: 'Tom Anderson', clientName: 'Omar Hassan', dealValue: 7200, date: '2026-03-18', status: 'pending' },
  { id: 'ref-014', sourceName: 'Lisa Chen', clientName: 'Lisa Tran', dealValue: 8300, date: '2026-03-20', status: 'pending' },
  { id: 'ref-015', sourceName: 'Mike Patterson', clientName: 'Angela Watts', dealValue: 7500, date: '2026-03-21', status: 'pending' },
  { id: 'ref-016', sourceName: 'Rachel Kim', clientName: 'Tony Russo', dealValue: 6800, date: '2026-03-23', status: 'pending' },
  { id: 'ref-017', sourceName: 'Sandra Wells', clientName: 'Nathan Cole', dealValue: 8700, date: '2026-03-23', status: 'pending' },
  { id: 'ref-018', sourceName: 'Tom Anderson', clientName: 'Sophia Martinez', dealValue: 7100, date: '2026-03-24', status: 'pending' },
];

// ─── Referral Sources Leaderboard ────────────────────────────────────────
export const referralSources = [
  { name: 'Tom Anderson', totalDeals: 6, totalValue: 53500, thisMonthValue: 22800 },
  { name: 'Lisa Chen', totalDeals: 4, totalValue: 33800, thisMonthValue: 8300 },
  { name: 'Mike Patterson', totalDeals: 4, totalValue: 31400, thisMonthValue: 15100 },
  { name: 'Sandra Wells', totalDeals: 3, totalValue: 25300, thisMonthValue: 16100 },
  { name: 'Dave Morrison', totalDeals: 2, totalValue: 14300, thisMonthValue: 8100 },
  { name: 'Rachel Kim', totalDeals: 2, totalValue: 14700, thisMonthValue: 6800 },
];

// ─── Helper Functions ────────────────────────────────────────────────────

export function getLeadsByStage(stage) {
  return leads.filter(l => l.stage === stage);
}

export function getStageCounts() {
  return PIPELINE_STAGES.map(stage => {
    const stageLeads = getLeadsByStage(stage);
    return {
      stage,
      count: stageLeads.length,
      totalValue: stageLeads.reduce((sum, l) => sum + l.dealValue, 0),
    };
  });
}

export function getConversionRates() {
  const counts = {};
  PIPELINE_STAGES.forEach(s => { counts[s] = getLeadsByStage(s).length; });

  // For conversion, we look at cumulative flow: how many made it past each stage
  const totalLeads = leads.length;
  const pastTriage = leads.filter(l => !['New Lead'].includes(l.stage)).length;
  const pastBooked = leads.filter(l => !['New Lead', 'Triaged'].includes(l.stage)).length;
  const pastShowed = leads.filter(l => ['Showed', 'Closed Won', 'Closed Lost'].includes(l.stage)).length;
  const showedUp = leads.filter(l => l.showedUp === true).length;
  const closedWon = leads.filter(l => l.stage === 'Closed Won').length;
  const closedTotal = leads.filter(l => l.stage === 'Closed Won' || l.stage === 'Closed Lost').length;

  return [
    { from: 'New Lead', to: 'Triaged', rate: totalLeads > 0 ? Math.round((pastTriage / totalLeads) * 100) : 0 },
    { from: 'Triaged', to: 'Booked', rate: pastTriage > 0 ? Math.round((pastBooked / pastTriage) * 100) : 0 },
    { from: 'Booked', to: 'Showed', rate: pastBooked > 0 ? Math.round((showedUp / pastBooked) * 100) : 0 },
    { from: 'Showed', to: 'Closed Won', rate: showedUp > 0 ? Math.round((closedWon / showedUp) * 100) : 0 },
  ];
}

export function getTodaySnapshot() {
  const today = '2026-03-24';
  const weekStart = '2026-03-17';

  const newLeadsToday = leads.filter(l => l.createdDate === today).length;
  const bookedCallsToday = leads.filter(l => l.bookedCallDate === today).length;
  const closedThisWeek = leads.filter(l => l.stage === 'Closed Won' && l.closedDate >= weekStart).length;
  const revenueThisMonth = leads
    .filter(l => l.stage === 'Closed Won' && l.closedDate && l.closedDate.startsWith('2026-03'))
    .reduce((sum, l) => sum + l.dealValue, 0);

  return { newLeadsToday, bookedCallsToday, closedThisWeek, revenueThisMonth };
}

export function getNickEarningsPace() {
  // Nick's commission is roughly 12% of closed revenue
  const nickClosedThisMonth = leads
    .filter(l => l.stage === 'Closed Won' && l.closerRep === 'nick' && l.closedDate && l.closedDate.startsWith('2026-03'))
    .reduce((sum, l) => sum + l.dealValue, 0);
  const commissionRate = 0.12;
  const earned = Math.round(nickClosedThisMonth * commissionRate);
  // Project: we're 24 days into a 31-day month
  const dayOfMonth = 24;
  const daysInMonth = 31;
  const projected = Math.round((earned / dayOfMonth) * daysInMonth);
  return { earned, projected, target: { min: 10000, max: 12000 } };
}

export function getRepStats(repId) {
  const repLeads = leads.filter(l => l.assignedTo === repId || l.closerRep === repId || l.triageRep === repId);
  const closedWon = leads.filter(l => l.stage === 'Closed Won' && l.closerRep === repId);
  const bookedByRep = leads.filter(l => l.bookedCallDate && (l.assignedTo === repId || l.closerRep === repId));
  const showedByRep = leads.filter(l => l.showedUp === true && (l.assignedTo === repId || l.closerRep === repId));
  const revenue = closedWon.reduce((sum, l) => sum + l.dealValue, 0);

  return {
    totalCalls: bookedByRep.length,
    showRate: bookedByRep.length > 0 ? Math.round((showedByRep.length / bookedByRep.length) * 100) : 0,
    dealsClosed: closedWon.length,
    revenueClosed: revenue,
  };
}

export function getBriaTriageStats() {
  const briaTriaged = leads.filter(l => l.triageRep === 'bria');
  const briaTriagedAndBooked = briaTriaged.filter(l =>
    ['Booked', 'Showed', 'Closed Won', 'Closed Lost'].includes(l.stage)
  );
  return {
    totalTriaged: briaTriaged.length,
    bookedFromTriage: briaTriagedAndBooked.length,
    conversionRate: briaTriaged.length > 0 ? Math.round((briaTriagedAndBooked.length / briaTriaged.length) * 100) : 0,
  };
}

export function getFounderInvolvement() {
  const founderCloses = leads.filter(l =>
    l.closerRep === 'founder' && (l.stage === 'Closed Won' || l.stage === 'Closed Lost')
  );
  return {
    count: founderCloses.length,
    leads: founderCloses,
  };
}

export function getAttributionBreakdown() {
  const currentMonth = monthlyRevenue[2]; // March
  const attributed = currentMonth.total - currentMonth.unattributed;
  return {
    total: currentMonth.total,
    attributed,
    unattributed: currentMonth.unattributed,
    attributedPct: Math.round((attributed / currentMonth.total) * 100),
    unattributedPct: Math.round((currentMonth.unattributed / currentMonth.total) * 100),
  };
}

export function getSourceBreakdown() {
  const sourceMap = { referral: 0, paid: 0, recurring: 0 };
  leads
    .filter(l => l.stage === 'Closed Won' && l.closedDate && l.closedDate.startsWith('2026-03'))
    .forEach(l => {
      if (l.source === 'referral') sourceMap.referral += l.dealValue;
      else if (l.source.startsWith('paid_')) sourceMap.paid += l.dealValue;
      else sourceMap.recurring += l.dealValue;
    });
  return sourceMap;
}

export function getCurrentMonthAdSpend() {
  // Sum March weekly ad spend
  return weeklyMetrics
    .filter(w => w.weekStart.startsWith('2026-03'))
    .reduce((sum, w) => sum + w.adSpend, 0);
}

export function getAppointmentEconomics() {
  const marchWeeks = weeklyMetrics.filter(w => w.weekStart.startsWith('2026-03'));
  const totalAdSpend = marchWeeks.reduce((sum, w) => sum + w.adSpend, 0);
  const totalBooked = marchWeeks.reduce((sum, w) => sum + w.bookedCalls, 0);
  const totalShowed = marchWeeks.reduce((sum, w) => sum + w.showed, 0);
  const totalClosedWon = marchWeeks.reduce((sum, w) => sum + w.closedWon, 0);

  const costPerQualifiedCall = totalBooked > 0 ? Math.round(totalAdSpend / totalBooked) : 0;
  const showUpRate = totalBooked > 0 ? Math.round((totalShowed / totalBooked) * 100) : 0;
  const noShowRate = 100 - showUpRate;
  const costPerClosedDeal = totalClosedWon > 0 ? Math.round(totalAdSpend / totalClosedWon) : 0;

  // Savings calculation: if cost/call was $200 instead of current
  const currentMonthlyCost = totalAdSpend;
  const callsAtTarget = Math.round(currentMonthlyCost / 200);
  const additionalCalls = callsAtTarget - totalBooked;
  const potentialSavings = (costPerQualifiedCall - 200) * totalBooked;

  return {
    costPerQualifiedCall,
    showUpRate,
    noShowRate,
    costPerClosedDeal,
    totalAdSpend,
    totalBooked,
    totalShowed,
    totalClosedWon,
    potentialMonthlySavings: potentialSavings,
    qualifiedCallsThisMonth: totalBooked,
  };
}
