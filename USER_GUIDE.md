# User Guide — Shop Floor Pro (Hourly Shop Floor Monitoring)

## Sign in
1. Enter your Employee ID and PIN.
2. Tap Sign In. Your role determines which modules you can see and use.
3. First time? An Administrator must create your user account in Administration > Employee Master.

## Home Dashboard
- Shows current date, plant, area, shift, and live metrics from actual records.
- Cards: active machines, machines logged, actual production, rejection qty, loss minutes, open/overdue actions.
- Quick actions launch each module.
- Bottom bar shows online/offline and pending-sync status.

## Hourly Production Logbook (Operator)
1. Select machine, part, operation, hour slot.
2. Enter actual quantity and rejection quantity (rejection cannot exceed actual).
3. Save — entry is stored locally even offline.
4. Duplicate entries for the same machine/shift/hour are blocked.
5. Supervisor can verify submitted entries.

## Loss Recording
1. Choose category (Downtime / Speed / Startup / Quality) and loss code.
2. Description auto-fills from the loss code master.
3. Downtime: enter start/end time; duration calculates automatically. Negative or overlapping intervals are rejected.
4. Speed/Startup/Quality: quantity-based fields, no downtime duration required.
5. Multiple losses per hour supported.

## Setup Audit
1. Production Setup Audit: tool condition, material, machine readiness, safety, first-piece readiness.
2. Quality Setup Audit: drawing, parameters, first-piece inspection, critical dimensions, approvals.
3. Each item: Pass / Fail / N/A, observation, optional photo, auditor, timestamp.
4. Production Setup Count and Quality Setup Count generate automatically.

## RFID Audit
1. Scan employee RFID and machine RFID (requires compatible reader — not bundled).
2. Manual employee ID and QR fallbacks work without hardware.
3. Exceptions shown: missing scan, wrong operator.

## Adherence Audit (Supervisor)
1. Answer 8 parameters: Yes / No / N/A.
2. Compliance = (Yes / applicable) × 100. N/A excluded.
3. Record auditor, observation, corrective action.

## Corrective Action Tracker
1. Create action: problem, root cause, correction, permanent action, owner, target date.
2. Update progress; statuses: Open / In Progress / Pending Verification / Closed / Overdue.
3. Only a supervisor/manager may verify closure. Operator "action taken" does not auto-close.

## Repeat Issues
- Recurrence engine groups by machine + loss code + part + operation over 7/30/90-day windows.
- Shows occurrence count, total loss duration, first/last occurrence, prior actions.

## Reports
- Filter by date range, plant, area, machine, shift, part, operation, loss category/code.
- 12 reports including Pareto, shift comparison, OEE summary, planned vs actual.

## Excel Export
- Export current report, filtered records, or all records to genuine XLSX (offline).
- Worksheets include production log, loss detail, Pareto, action tracker, OEE summary, etc.

## Offline / Sync
- All recording works offline. Records sync when connectivity returns.
- Statuses: Online / Offline / Pending Sync / Syncing / Sync Failed / Synced.
- Never delete local data; sync is idempotent and duplicate-safe.
