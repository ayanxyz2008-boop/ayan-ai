# AYAN AI — iPad web app starter

This is a Progressive Web App (PWA) starter designed to run in Safari on iPad and be added to the Home Screen.

## What works now
- Apple-inspired responsive dark interface
- Quick prompt cards for study, writing, ideas and translation
- Local preview chat with sample responses
- Settings panel and clear-chat action
- PWA manifest and service worker for install-like launch and basic offline shell

## Publish it from an iPad
One browser-only route is GitHub Pages:
1. Sign in to GitHub in Safari and create a new **public** repository named `ayan-ai`.
2. Upload the files and folders from this ZIP to the repository root (keep `assets/` as a folder).
3. In repository Settings → Pages, choose **Deploy from a branch**, select `main` and `/ (root)`, then Save.
4. Wait for GitHub Pages to publish the site. Open the Pages URL in Safari.

GitHub Pages publishes static files. Never put API keys or secrets in this repository.

## Add it to iPad Home Screen
1. Open the published URL in Safari.
2. Tap Share.
3. Choose Add to Home Screen.
4. Enable Open as Web App if shown, then tap Add.

## Important
- This is a PWA, not an iPad App Store app and not an Android APK.
- The chat currently uses local sample replies. It does not connect to a live AI model.
- To add live AI safely, use a server-side API proxy that stores the provider key privately. Do not put secret API keys in `app.js`, HTML, or a public GitHub repository.
- The included icons are generated simple app marks.
