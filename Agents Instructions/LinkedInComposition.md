# LinkedIn (peers & policymakers) composition

Peers & policymakers videos use LinkedIn extras in `app/src/render/composition.ts`: byline, method panel, shows/doesn't verdict, finding paper-page screenshot popups, map intro (same as Social / Student), and a closing card.

## Map intro

Same add-on as Social / Student (`addons.map`). On LinkedIn the method panel would cover the zoom if they shared a window, so:

- `planMap` skips the verdict panel (and other busy windows).
- The method panel is allowed to overlap the map's preferred slot; `linkedinData` starts the method card **after** the map ends when they share a beat.

## Paper screenshot popups

On finding beats (`stat` / `claim` / `quote`) that are not already a panel, the paper evidence shows as a **first-page screenshot** popup (not italic quote text).

Rules:

- **PDF only** — pasted-text jobs have no page image; those findings skip the popup.
- **Brief on screen** — about 3.2s at the start of the beat, not the full segment. `linkedinBusy` uses the same short window so image pop-ups / the early paper-page card can use the rest of the beat.
- **Label** — “From the paper” on the screenshot.
- **Same crop for now** — page 1 via `renderPaperPage` (shared file `assets/paper-shot.jpg`). Later: specific pages for specific points.

Constants: `PAPER_SHOT_S` in `composition.ts`. Segment list: `LinkedinExtras.paperShots` from `linkedinPlan` in `render-video.ts`.

## Percentage-point bars

When a finding says “N percentage points”, the callout is a **bars** chart with the diff fill in yellow (`ppDiff`), not the big yellow number pill. Multi-item charts with unit `percentage points` use the same yellow-on-diff styling (last / only bar).
