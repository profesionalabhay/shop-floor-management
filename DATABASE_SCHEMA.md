# Database Schema — Shop Floor Master

Local SQLite database: `shopfloor.db` (version 1)
Access layer: `ShopDb` + `ShopRepository` (single access point, permission-enforced, audit-history)

## Core tables

**users** — AppUser master
- id TEXT PK, employee_id TEXT UNIQUE, name TEXT, role TEXT, pin_hash TEXT, active INTEGER, created_at, updated_at, created_by, updated_by, sync_status, version

**machines** — Machine master (29 seeded IDs PS0001…PS0031)
- id TEXT PK, code TEXT UNIQUE, name TEXT, area TEXT, active INTEGER, created_at, updated_at, created_by, updated_by, sync_status, version

**shifts** — Shift master (A, B)
- id TEXT PK, code TEXT UNIQUE, name TEXT, start_time TEXT, end_time TEXT, active INTEGER

**parts** — Part master
- id TEXT PK, code TEXT UNIQUE, name TEXT, active INTEGER

**operations** — Operation master (linked to part)
- id TEXT PK, code TEXT UNIQUE, name TEXT, part_id TEXT FK, active INTEGER

**loss_codes** — 44-code master (exact, authoritative)
- id TEXT PK, code TEXT UNIQUE, category TEXT, description TEXT, active INTEGER

**audit_checklists** — configurable checklist items
- id TEXT PK, audit_type TEXT, question TEXT, active INTEGER, seq INTEGER

**production_logs** — hourly production entries
- id TEXT PK, date TEXT, shift_id TEXT, machine_id TEXT FK, part_id TEXT, operation_id TEXT,
  hour_slot INTEGER, actual_qty INTEGER, reject_qty INTEGER, operator_id TEXT, remarks TEXT,
  entry_ts INTEGER, submission_status TEXT, verified INTEGER, verified_by TEXT, target_qty INTEGER,
  created_at, updated_at, created_by, updated_by, sync_status, version
- Constraint: unique (machine_id, date, shift_id, hour_slot) — prevents duplicate hourly entries

**loss_records** — downtime / speed / startup / quality losses
- id TEXT PK, machine_id TEXT FK, date TEXT, shift_id TEXT, hour_slot INTEGER, loss_category TEXT,
  loss_code_id TEXT FK, description TEXT, operator_id TEXT, remarks TEXT, entry_ts INTEGER,
  verification_status TEXT, linked_production_id TEXT, linked_action_id TEXT,
  start_time INTEGER, end_time INTEGER, duration_min INTEGER, occurrence_count INTEGER,
  action_taken TEXT, expected_production INTEGER, actual_production INTEGER, shortfall INTEGER,
  startup_start INTEGER, startup_end INTEGER, startup_qty INTEGER, part_id TEXT, operation_id TEXT,
  defect_code TEXT, defect_qty INTEGER, rejection_qty INTEGER, rejection_reason TEXT,
  created_at, updated_at, created_by, updated_by, sync_status, version

**setup_audits** — production & quality setup audits
- id TEXT PK, date TEXT, shift_id TEXT, machine_id TEXT FK, audit_type TEXT, auditor TEXT,
  timestamp INTEGER, observation TEXT, production_setup_count INTEGER, quality_setup_count INTEGER,
  created_at, updated_at, created_by, updated_by, sync_status, version

**setup_audit_items** — per-item pass/fail/NA + photo
- id TEXT PK, setup_audit_id TEXT FK, question TEXT, result TEXT (PASS/FAIL/NA), observation TEXT,
  photo_path TEXT, timestamp INTEGER

**rfid_scans** — RFID audit scans
- id TEXT PK, employee_id TEXT, machine_id TEXT FK, shift_id TEXT, scan_ts INTEGER,
  authorized INTEGER, exception TEXT (MISSING/WRONG_OPERATOR/NULL), entry_mode TEXT (RFID/MANUAL/QR)

**adherence_audits** — 8-parameter supervisor checklist
- id TEXT PK, machine_id TEXT FK, date TEXT, shift_id TEXT, hour_slot INTEGER, auditor TEXT,
  timestamp INTEGER, observation TEXT, corrective_action TEXT,
  p1..p8 TEXT (YES/NO/NA), compliance REAL

**corrective_actions** — action tracker
- id TEXT PK, linked_loss_id TEXT, machine_id TEXT FK, date TEXT, shift_id TEXT,
  problem_statement TEXT, root_cause TEXT, immediate_correction TEXT, permanent_action TEXT,
  responsible_person TEXT, target_date TEXT, actual_completion_date TEXT, status TEXT,
  closure_date TEXT, verification INTEGER, closure_remarks TEXT,
  created_at, updated_at, created_by, updated_by, sync_status, version

**history** — modification audit trail
- id TEXT PK, entity TEXT, entity_id TEXT, field TEXT, old_value TEXT, new_value TEXT,
  changed_at INTEGER, changed_by TEXT

**settings** — key/value app configuration
- key TEXT PK, value TEXT

**sync_queue** — pending synchronization operations
- id TEXT PK, table_name TEXT, record_id TEXT, operation TEXT (INSERT/UPDATE/DELETE), payload TEXT,
  attempts INTEGER, last_error TEXT, created_at INTEGER

## Indexes
- production_logs(machine_id, date, shift_id, hour_slot) UNIQUE
- loss_records(machine_id, date, shift_id)
- corrective_actions(status, target_date)
- users(employee_id), machines(code), loss_codes(code)

## Sync state values
online, offline, pending_sync, syncing, sync_failed, synced
