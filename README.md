# FitCheck Studio

A personal wardrobe and outfit planner built as a lightweight browser app.

## Features

- Organise clothing, footwear and accessories with front/back photos.
- Search and filter your wardrobe; mark favourites and edit saved pieces.
- Generate outfit suggestions using garment roles, colour harmony, patterns, style preferences and wear history.
- Track laundry and outfit history.
- Export and import a JSON backup of your wardrobe and photos.
- Install as a Progressive Web App (PWA) on supported browsers.

## Run locally

Open `index.html` in a browser, or serve this folder from a local HTTP server. PWA installation and service workers require a secure context (HTTPS, or localhost).

## Privacy and cost

- The app uses browser-local storage (`localStorage`) for wardrobe data.
- Photos are resized and compressed in the browser when the image can be decoded; unsupported image files may be kept in their original data format.
- There is no account, cloud sync, paid API, subscription, or usage-based service in this version.
- Clearing browser/site data can erase the saved wardrobe. Export a backup before changing devices or clearing storage.

## Backup

Use **Laundry & Care → Export backup** to download a JSON file. Use **Import backup** to restore it. Import replaces the current wardrobe after confirmation, so export the current data first.

## Project files

- `index.html` — app interface and wardrobe/fashion logic
- `manifest.webmanifest` — PWA metadata
- `sv.js` — service worker and versioned app-shell cache
- `icon.svg` — personalised app icon

## Optional source validation

If Node.js is installed, run the dependency-free checks from the repository root:

```bash
FITCHECK_EDITION=personal node tests/validate.mjs
```

This checks JavaScript syntax, PWA metadata, service-worker versioning, the existing storage key and basic accessibility safeguards. It does not replace real browser/device testing.

The app is actively developed; source-level checks do not replace testing on the target browser/device.
