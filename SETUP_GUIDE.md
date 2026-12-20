# Setup Guide — Shop Floor Master

## Prerequisites (to build the APK)
- Java JDK 17+
- Android SDK with compileSdk 34 / platform tools
- Gradle (7.6+ or 8.2+)

## Build steps
1. Open the project folder containing `settings.gradle.kts`, `build.gradle.kts`, and `app/`.
2. Generate the Gradle wrapper (the sandbox does not include `gradle-wrapper.jar`):
   `gradle wrapper --gradle-version 8.2`
3. Build the debug APK:
   `./gradlew assembleDebug`
4. Install on device:
   `adb install app/build/outputs/apk/debug/app-debug.apk`

## Configuration
- `app/build.gradle.kts`: minSdk 26, targetSdk 34, compileSdk 34 (do not raise compileSdk above 34).
- `AndroidManifest.xml`: permissions for internet, network state, notifications, camera, vibrate.
- `app/src/main/res/values/strings.xml`: company name, owner, department are configurable.
- Loss code master is seeded from `data/Seed.kt` — do not modify codes.

## First launch
1. Install and open the app.
2. Sign in as the initial Administrator (created in the admin setup flow).
3. In Administration, configure: machines, parts, operations, shifts, employees, targets, checklists.
4. Operators/sign supervisors then sign in with their own credentials.

## Notes
- No Firebase credentials are required for core local operation.
- Cloud sync is behind a replaceable interface; enable only when credentials are configured.
- No production passwords are hardcoded.
