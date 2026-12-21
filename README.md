# Bucharest Weekend Picker

A lightweight, data-driven swipe web app ready for **GitHub Pages** — zero build step, zero frameworks, and all places/photos/theme settings live completely separate from the app code.

## Folder Structure

```text
bucharest-weekend-picker/
├── index.html                 # Minimal HTML shell (no hardcoded places)
├── styles.css                 # Layout, card stack, swipe stamps & responsive styles
├── app.js                     # Swipe engine, Undo, Summary, Sharing & Match mode
├── .nojekyll                  # Serves all files cleanly on GitHub Pages
├── data/
│   ├── config.json            # Title, UI labels, theme palette, categories & feature flags
│   └── places.json            # All 73 spots (photos, fallbacks, credits, meta, links)
├── assets/
│   └── images/                # Drop local photos here to override remote URLs
└── scripts/
    └── download_images.py     # Optional script to mirror all photos locally
```

## Quick Start (GitHub Pages)

1. Create a new GitHub repository (e.g. `bucharest-picker`).
2. Upload everything inside this folder to the repo root.
3. Go to **Settings → Pages → Build and deployment → Deploy from a branch**, pick `main` and `/ (root)`, then **Save**.
4. Open `https://<your-username>.github.io/bucharest-picker/`.

## Run Locally

Because `app.js` loads `data/config.json` and `data/places.json` via `fetch()`, run a tiny local server instead of double-clicking `index.html`:

```bash
python3 -m http.server 8000
# open http://localhost:8000
```

## Customizing Places & Photos

All 73 cards are configured in `data/places.json`. Every entry uses this schema:

```json
{
  "id": "arto-steakhouse",
  "name": "ARTO Steakhouse",
  "category": "steak",
  "address": "Intrarea Spătarului 4",
  "hours": "Weekdays from 5 PM · Open until 2 AM daily",
  "price": "$$$",
  "tags": ["Wagyu A5+", "1930s Villa", "Late-Night"],
  "summary": "Short 1–2 sentence description shown on the card.",
  "caveat": "Optional amber callout (closures, booking notes, parking).",
  "image": "https://... OR arto.jpg",
  "imageFallback": "https://... (optional backup URL)",
  "imageCredit": "Source name",
  "imageSourceUrl": "https://...",
  "mapsUrl": "https://www.google.com/maps/search/...",
  "websiteUrl": "https://..."
}
```

### Swapping Photos
- **Remote URL:** Replace `"image"` with any `https://` photo URL.
- **Local file:** Drop `my-spot.jpg` into `assets/images/` and set `"image": "my-spot.jpg"` (automatically resolved via `imagesBasePath` in `data/config.json`).
- **Automatic fallback chain:** `image` → `imageFallback` (thumbnail mirror) → category gradient + icon, so cards never render broken image icons.
- **Self-host everything (optional):** Run `python3 scripts/download_images.py` to download the photos into `assets/images/` and rewrite `data/places.json` to local filenames automatically.

## Customizing Categories, Copy & Colors

Edit `data/config.json` — no JS edits needed:
- Change `appTitle`, `appSubtitle`, `ui.*` labels, or `theme.*` hex colors.
- Add/rename/reorder `categories` (`id`, `label`, `shortLabel`, `color`, `gradient`, `icon`).
- Toggle `features.showCategoryFilter`, `features.showPhotoCredit`, or `features.enableUrlSharing`.
- Bump `storageKey` if you want everyone's saved `localStorage` decisions to start fresh.

## Controls & Sharing
- **Mouse / Touch:** Drag card right (`LIKE`) or left (`PASS`).
- **Keyboard:** `→` Like, `←` Pass, `Z` / `Backspace` Undo, `I` Details modal, `S` Summary view.
- **Mutual Match Link:** In **Summary**, enter your name and click **Copy share link**. Anyone opening that `#picks=...&n=Name` URL sees a **Mutual Matches** tab highlighting spots you both liked.
