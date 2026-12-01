# JOS Fit v1.24 — Release notes

- Fixed the HTML nesting error that placed Training, Nutrition, Progress and Profile outside the main app container.
- Replaced repeated viewport-reset work with active-tab rendering and one scroll reset.
- Removed the demo-mode `Storage.prototype` monkey patch.
- Made failed local saves restore the last persisted state.
- Added import confirmation, automatic pre-import backup and deeper JSON validation.
- Changed `index.html` caching to network-first with offline fallback and added an update notice.
- Made OneSignal worker registration relative to the deployed app path.
- Added training input bounds, focus mode, compact session/rest UI, secondary-action menu and repeat-previous support.
- Improved mobile text sizes, touch targets, focus indicators, toast placement and bottom spacing.
- Added 14-day backup reminders and corrected nutrition number formatting.
- Preserved the existing local data key and OneSignal identifiers.
