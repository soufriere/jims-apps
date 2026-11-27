# jims-apps

Personal web apps, one folder per app, served with GitHub Pages.

| App | Folder | Notes |
|---|---|---|
| Budget Ledger | `budget-ledger/` | Offline PWA. No personal data in the repo: entries live in each browser's local storage (Settings → Backup to export/import). |

Each app folder is self-contained (its own `manifest.webmanifest` and `sw.js`). When you change an app, bump `VERSION` in its `sw.js`.
