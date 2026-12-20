# Test Report — Shop Floor Master

## Test environment
This sandbox has no Java JDK, Gradle, or Android SDK, so `./gradlew testDebugUnitTest` and APK compilation cannot be executed here. Tests must be run in a standard Android/Gradle environment.

## Unit tests (pure Kotlin, JUnit 4)
File: `app/src/test/java/com/example/shopfloormaster/AppLogicTest.kt`
Only `org.junit.Test` and `org.junit.Assert.*` are used.

| # | Test | Verifies |
|---|------|----------|
| 1 | testHhmmToMinutes | Time conversion "HH:mm" → minutes |
| 2 | testShiftCodeForReturnsShiftA | Shift A window detection |
| 3 | testShiftCodeForReturnsShiftB | Shift B window detection |
| 4 | testTodayIsNonEmpty | TimeFmt.today() returns YYYY-MM-DD |
| 5 | testActionStatusOverdueWhenOpenAndTargetPassed | Open action past target → OVERDUE |
| 6 | testActionStatusStaysClosedWhenTargetPassed | Closed action stays CLOSED |
| 7 | testActionStatusOpenWhenTargetInFuture | Future target → stays OPEN |
| 8 | testRoleLabelsAreNonEmpty | All Role labels populated |

## Required functional tests (to execute in Android environment)
The following 26 scenarios from the spec must be exercised on a device/emulator:
1 Valid hourly production entry
2 Duplicate hourly entry → blocked
3 Invalid rejection quantity → rejected
4 Missing machine → error
5 Missing shift → error
6 Valid downtime loss → saved
7 Negative loss duration → rejected
8 End time before start → rejected
9 Overlapping loss intervals → rejected
10 Multiple losses in one hour → allowed
11 Speed loss entry → saved
12 Startup loss entry → saved
13 Quality rejection entry → saved
14 Setup audit completion → counts generated
15 RFID manual fallback → works
16 Adherence compliance calculation → (Yes/Applicable)×100
17 Action assignment → created
18 Action closure verification → supervisor only
19 Repeat issue after closure → detected
20 Unauthorized access → blocked
21 Offline record creation → saved locally
22 Synchronization retry → resends
23 Duplicate synchronization → idempotent
24 Excel export → genuine XLSX
25 Empty report export → handled safely
26 Large report export → handled safely

## Data integrity checks to verify
- Unique ID, created/updated timestamps, created_by/updated_by on every record
- Sync status transitions: offline → pending_sync → syncing → synced / sync_failed
- Duplicate production prevention (unique constraint)
- Audit history rows written on every mutation
- Master data deactivation does not alter historical records

## Pass criteria
- All 8 unit tests green
- All 26 functional scenarios behave per spec
- No critical crashes on Infinix X6815B (Android 12 / API 31)
