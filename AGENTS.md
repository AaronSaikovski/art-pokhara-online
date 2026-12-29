# Repository Guidelines

## Project Overview

Art Pokhara Online is a browser-only English/Nepali art marketplace prototype. Checkout clears the bag and shows confirmation without taking payment, sending orders or saving customer details. Keep `src/Contact.jsx` preview-only: fields are transient and Send stays disabled.

## Architecture & Data Flow

- `index.html` loads `src/main.jsx`, which mounts `App`. In `src/App.jsx`, `App` provides language context and syncs `<html lang>`. `Gallery` owns filters, bag, favourites, dialogs and toasts. Pass actions to children as callback props.
- `src/Catalog.jsx` derives results from artwork data and filters. Keep sort local so clearing filters preserves it. Artist selection resets other filters and navigates to `#shop`.
- `src/storage.js` persists JSON in local storage. Preserve `amrit-lang` (0 English, 1 Nepali), `amrit-cart` and `amrit-favs` (unique numeric ID arrays). Normalize saved selections against the catalog. Invalid JSON or blocked storage must leave the gallery usable in memory. Keep filters, sort, dialogs and form data transient.

## Key Directories

- `src/` contains React components, hooks, catalog data, translations and global CSS.
- `public/assets/art-<id>.jpg` holds watermarked previews up to 288 px per side. Keep IDs unique and stable because saved selections reference them. Reserve `banner.jpg` for the larger hero and keep originals offline.
- `dist/` is generated static output. Edit source and rebuild.

## Development Commands

- Install and run: `npm ci` then `npm run dev`. Open http://localhost:8080 or the URL Vite prints.
- Build and preview: `npm run build` then `npm run preview`.
- Docker: `docker build -t art-pokhara-online .` then `docker run --rm -p 8080:80 art-pokhara-online`.

## Code Conventions & Common Patterns

- Use two-space indentation, PascalCase function components, camelCase handlers and kebab-case CSS classes. Prefer native controls for keyboard support.
- Use `useLanguage()` from `src/language.js`: `t(key)` for UI strings and price bands, `local(pair)` for `[English, Nepali]` values. Keep exact prices out of the catalog. Search both languages regardless of the active locale.
- Derive values synchronously during render. Use effects for browser APIs and clean up timers, observers and dialogs on unmount.

## Important Files

- `src/art.js`: array order determines featured sorting and the first three artist tiles. Artist matching uses `artist[0]`. `src/Page.jsx` uses ID 1 for the hero. Add categories to both `categories` and `src/translations.js`.
- `src/Artwork.jsx` shares the add button between cards and details. `src/Dialog.jsx` handles native dialogs, item lists and checkout. Dialog view names double as translation keys.
- `src/style.css`: reuse `:root` variables and preserve `html[lang=ne]` typography and visible keyboard focus.

## Runtime/Tooling Preferences

Use Node.js 24 LTS and npm with the committed lockfile. React 19 needs a modern browser with native `<dialog>` support. Preserve `base: './'` in `vite.config.js` and relative artwork URLs for subdirectory hosting. Update the `Dockerfile` copy list when adding build inputs outside `src/` or `public/`.

## Testing & QA

No automated test runner, lint script or coverage threshold is configured. Run `npm run build`, then check affected flows in a browser:

- Try both languages on either side of 1000px, 900px and 630px. Reload to verify language, bag and favourites persist.
- Search in both languages, combine filters, reach zero results and clear filters. Verify sort stays selected.
- Open details with Enter or Space and dismiss with Escape. Check enquiry links, price bands, one item per artwork and removal. Never send test emails or photos.
- Verify required fields and invalid email block checkout. Submit sample data and confirm the bag clears while favourites remain.
