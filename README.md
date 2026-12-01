# JOS Fit PWA v1.24

Release candidate prepared from the user-provided `JOS_Fit_PWA_v1_23_fix_navegacion_v2(1).zip` after applying the findings in the UX/UI and technical audit dated 1 December 2026.

## Data and compatibility safeguards

- Preserves the existing `localStorage` key: `josfit_v01_data`.
- Does not clear or migrate user data.
- Does not change the OneSignal App ID or existing OneSignal configuration values.
- Example mode no longer patches `Storage.prototype`; demo data remains in memory.
- If local storage writes fail, the app restores the last successfully persisted state and reports the failure.
- JSON import now asks for confirmation, downloads a backup first, and validates additional nested structures and numeric profile values.
- Full data reset now offers a backup download before deletion.

## Fixes and improvements

### Navigation and updates
- Fixed the extra closing `</div>` that moved four tabs outside `main.main`.
- Simplified tab switching and renders the active page instead of rebuilding every page on every tab change.
- Resets scroll once after tab changes.
- Service worker uses a network-first strategy for navigations and `index.html`, with cached fallback for offline use.
- Added a user-facing update notice when a new service worker takes control.
- OneSignal worker URL and scope are derived from the current app path instead of a hard-coded `/jos-fit/`.
- Updated app/cache/manifest/footer version to v1.24.

### Session and training
- Added weight and repetition bounds: 0–1,000 kg and 1–100 reps, with validation before changing a set or completing it.
- Added a visible start-session action at the top of the routine picker.
- Compact session/rest bar while training; hides the duplicate elapsed timer in the workout header.
- Moved secondary exercise actions into the exercise menu and removed the duplicate progression actions from the card.
- Added focus mode: the first incomplete exercise remains expanded; other exercises can be expanded manually.
- Added a one-tap option to copy the previous exercise's loads and reps.
- Increased the set-completion control to 44×44 px.

### Accessibility and visual polish
- Added accessible-name fallbacks to dynamically rendered form fields.
- Increased small text to a 12 px minimum and improved touch targets.
- Added visible keyboard focus and reduced-motion support.
- Moved toast notifications to the top of the viewport.
- Reduced excess bottom spacing and use `100dvh`.
- Improved nutrition KPI card alignment and number formatting.
- Moved the example-mode action into the Plan de hoy card.
- Reworded the first-use guide so its third step remains meaningful after dismissing the guide.
- Removed duplicate IDs from the obsolete food-detail template.
- Backup reminder now uses a 14-day interval and reports the last export age.

## Verification performed

- JavaScript syntax check (`node --check`) for `index.html` inline script.
- JavaScript syntax check (`node --check`) for `sw.js`.
- Static HTML parse: all five tabs (`home`, `training`, `nutrition`, `progress`, `profile`) are children of `main.main`.
- Static duplicate-ID check: no duplicate IDs in the parsed static HTML.
- Confirmed the old `Storage.prototype` patch and hard-coded `/jos-fit/OneSignalSDKWorker.js` registration are absent.

## Not completed / requires external verification

- A real iPhone Safari and installed-PWA test is still required for safe-area behavior, keyboard overlap, push notifications, camera scanning, vibration, and the rest timer with the screen locked.
- Chromium runtime smoke testing could not be executed in this environment because browser navigation was blocked by the sandbox. The audit's original Chromium measurements are not represented as a new test.
- The proposed AI food-entry feature is not included: it requires a server-side API proxy, privacy notice and explicit consent. No API key is placed in the client.
- The app was not deployed. Upload this candidate to a staging path and verify backup/restore before replacing the live PWA.
