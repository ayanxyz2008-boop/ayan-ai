# AYAN AI — iPad-friendly upgrade (starter mode)

This is a front-end upgrade for your existing GitHub Pages app.

## Included
- Apple-inspired responsive interface
- Dark/light theme
- Local conversation history (stored in this browser)
- Voice input where browser support exists; iPad keyboard dictation is a fallback
- Text-to-speech for the latest assistant message
- Photo upload and preview
- Writing prompt templates
- PWA manifest and service worker

## Important limitations
This version does **not** connect to a live AI model. The chat clearly explains this rather than pretending local demo replies are AI. Image generation and AI photo editing are also not connected. A future live-AI upgrade needs a secure backend and an adult-managed API account. Never put an API key in `app.js`, `index.html`, or a public GitHub repository.

## Publish using iPad Safari
1. Open your `ayan-ai` GitHub repository.
2. Choose **Add file → Upload files**.
3. Unzip this project first in the iPad Files app.
4. Upload the five files from this folder to the repository root. If GitHub asks whether to replace existing files, choose replace/overwrite.
5. Commit changes to `main`.
6. Wait for the GitHub Pages build to finish.
7. Refresh your Pages website in Safari. If an old version remains, close its tab and reopen the site.

Your Pages URL is normally `https://YOUR-GITHUB-USERNAME.github.io/ayan-ai/`.
