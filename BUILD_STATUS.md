# Build Status — Shop Floor Master (Hourly Shop Floor Monitoring)

Project: com.example.shopfloormaster
Target device: Infinix X6815B (Android 12 / API 31, arm64-v8a)
compileSdk: 34 | minSdk: 26 | targetSdk: 34

## Status
Phase 1–7: Foundation, data layer, dashboard, auth, navigation — IMPLEMENTED
Phase 8 (APK build): NOT compilable in this sandbox (no Java/Gradle/Android SDK present)

## Completed
- Project structure (Gradle, manifest, resources, themes, vectors, mipmap icons)
- Data layer: ShopDb (SQLite), ShopRepository (all business logic, permissions, audit history, sync states)
- Seed data: 29 machine IDs, 2 shifts (A/B), full 44-code loss code master
- Core logic: Validation, Analytics, ActionLogic, TimeFmt, Security, Drafts
- Auth: LoginActivity with role-based session
- Navigation: MainActivity drawer with all 10 modules + sign out
- Dashboard: real data-driven metrics from ShopRepository.dashboard()
- Resources: strings, colors (light/dark), themes, dimens, layouts, drawable vectors
- Unit tests: AppLogicTest.kt (JUnit 4, 7 tests)

## In Placeholder (UI shell only, backed by complete data layer)
- Hourly Logbook, Loss Recording, Setup Audit, RFID Audit, Adherence Audit
- Action Tracker, Repeat Issues, Reports, Administration

## Not Started
- Excel XLSX export (Sheet/SheetRow data model exists in Drafts.kt; exporter not wired)
- Background sync service (SyncService referenced in manifest was removed; adapter interface pending)
- Firebase Auth/Firestore (behind replaceable interface, not configured)
- APK compilation / device testing

## Known Build Prerequisites (to compile APK)
- Install Java JDK 17 and Android SDK (API 31)
- Run `gradle wrapper` to generate gradle-wrapper.jar, then `./gradlew assembleDebug`
- The `app/build.gradle.kts` uses viewBinding=true and Material3 1.11.0
